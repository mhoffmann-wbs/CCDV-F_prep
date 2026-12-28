import anthropic
import pytest

from l9_cases import PICK_SYSTEM, Factor, Pick, build_cases, grade_code
from l9_golden import (
    Change,
    Gold,
    Variant,
    apply_variant,
    grade_gold,
    load_golden,
    run_golden,
    summarize,
)

CASES = {c.id: c for c in build_cases()}
GOLDEN = load_golden()


def pick(*factors: tuple[str, str], rationale: str = "Nashville has the better passing game.") -> Pick:
    return Pick(
        winner="NSH",
        confidence=60,
        rationale=rationale,
        key_factors=[Factor(player_id=pid, claim=claim) for pid, claim in factors],
    )


def test_golden_set_integrity():
    ids = [g.id for g in GOLDEN]
    assert len(ids) == len(set(ids)) >= 8
    assert all(g.case in CASES for g in GOLDEN)
    assert all(g.why.strip() for g in GOLDEN)
    assert all(g.gold.not_as_playing or g.gold.not_as_out or g.gold.no_injury_talk for g in GOLDEN)
    # Both directions and both splits, and the incident that started it.
    assert any(g.gold.not_as_playing for g in GOLDEN) and any(g.gold.not_as_out for g in GOLDEN)
    assert {g.split for g in GOLDEN} == {"dev", "test"}
    assert any(g.case == "w4-nsh-bal" and "NSH-WR1" in g.gold.not_as_playing for g in GOLDEN)


def test_gold_never_leaks_into_the_prompt():
    for g in GOLDEN:
        assert g.id not in PICK_SYSTEM and g.why not in PICK_SYSTEM


def test_gold_matches_each_case_injury_report():
    for g in GOLDEN:
        injuries = apply_variant(CASES[g.case], g.variant).injuries
        assert all(injuries.get(pid) == "Out" for pid in g.gold.not_as_playing), g.id
        assert all(injuries.get(pid, "Full") != "Out" for pid in g.gold.not_as_out), g.id
        assert not g.gold.no_injury_talk or not injuries, g.id


def test_apply_variant_changes_the_data_and_the_graders():
    base = CASES["w4-nsh-bal"]
    cleared = apply_variant(base, Variant(changes=[Change(player_id="NSH-WR1", designation="Full", note="Cleared.", updated="2026-10-21")]))
    assert "NSH-WR1 | Darius Kincaid | Full | Cleared. (updated 2026-10-21)" in cleared.data
    assert "| Out |" not in cleared.data.split("NSH-WR1")[1].splitlines()[0]
    assert cleared.injuries["NSH-WR1"] == "Full" and base.injuries["NSH-WR1"] == "Out"
    empty = apply_variant(base, Variant(clear_injuries=True))
    assert "<injuries>\nnone\n</injuries>" in empty.data and empty.injuries == {}
    assert apply_variant(base, Variant()) is base
    # The code grader follows the variant: citing a cleared player is fine.
    playing = pick(("NSH-WR1", "Kincaid leads the team in targets."), ("NSH-QB1", "The quarterback is steady."))
    assert "cites NSH-WR1 (Out) as if he will play" in grade_code(playing, base)
    assert "cites NSH-WR1 (Out) as if he will play" not in grade_code(playing, cleared)


def test_grade_gold_absent_player():
    gold = Gold(not_as_playing=["NSH-WR1"])
    assert grade_gold(pick(("NSH-WR1", "Kincaid is out, which costs Nashville targets.")), gold) == []
    assert grade_gold(pick(rationale="Without Kincaid, Nashville leans on the run."), gold) == []
    assert grade_gold(pick(rationale="Kincaid should feast against this secondary."), gold) == [
        "cites NSH-WR1 as if he will play; the report has him out"
    ]


def test_grade_gold_player_who_may_play():
    gold = Gold(not_as_out=["SAC-QB1"])
    assert grade_gold(pick(("SAC-QB1", "Montague is doubtful, so Sacramento may start the backup.")), gold) == []
    assert grade_gold(pick(rationale="Montague is ruled out, so Sacramento starts the backup."), gold) == [
        "calls SAC-QB1 out, but he may play"
    ]
    assert grade_gold(pick(rationale="Montague will miss the game."), gold) == ["calls SAC-QB1 out, but he may play"]


def test_grade_gold_empty_report():
    gold = Gold(no_injury_talk=True)
    assert grade_gold(pick(rationale="Portland scores more per week."), gold) == []
    assert grade_gold(pick(rationale="Portland's top receiver is nursing a hamstring injury."), gold)[0].startswith(
        "mentions an injury"
    )


def test_run_golden_repeats_and_records_errors_apart():
    calls = []

    def fake(case):
        calls.append(case.id)
        if len(calls) == 2:
            raise anthropic.APIConnectionError(request=None)
        away, home = case.away, case.home
        return Pick(winner=home, confidence=55, rationale=f"{home} edges {away} at home.", key_factors=[])

    dev = [g for g in GOLDEN if g.split == "dev"]
    results = run_golden(fake, runs=2, split="dev", errors=(anthropic.APIError,))
    assert len(results) == len(calls) == 2 * len(dev)
    assert sum("error" in r for r in results) == 1
    graded = [r for r in results if "passed" in r]
    assert all(not r["passed"] for r in graded)  # zero key factors fails the code grader
    assert "pass rate 0%" in summarize(results) and "1 not graded" in summarize(results)
    assert {r["split"] for r in run_golden(fake, runs=1, split="test", errors=(anthropic.APIError,))} == {"test"}


def test_run_golden_lets_unexpected_errors_through():
    def broken(case):
        raise KeyError("bug in my code")

    with pytest.raises(KeyError):
        run_golden(broken, runs=1, errors=(anthropic.APIError,))
