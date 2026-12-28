"""L9 golden set: hand-written cases with gold expectations for the pick prompt.

The recorded picks calibrate the judge. The golden set measures the predictor: a fixed,
versioned set of inputs whose expected behaviour a person wrote down from the data, never
copied from a model's output. It
  - starts from last Sunday's incident (a pick that leaned on a player ruled Out) and adds variants
  - covers both directions: an absent player must not be cited as playing, and a player who may
    play (Full, Questionable, Doubtful) must not be called out, so "call everyone out" fails too
  - holds out a test split, drawn at random, for the final check
  - runs every case several times, because one run of a non-deterministic model has no error bar

Nothing here calls the API: run_golden() takes the function that makes a pick.
"""

from __future__ import annotations

import json
import math
import re
from collections.abc import Callable
from pathlib import Path
from typing import Any, Literal

from pydantic import BaseModel, Field

from gridiron.data import load_players
from l9_cases import Case, Pick, build_cases, grade_code

GOLDEN = Path(__file__).resolve().parent / "golden.json"


class Change(BaseModel):
    player_id: str
    designation: str
    note: str
    updated: str


class Variant(BaseModel):
    """Edits to a scheduled game's injury report, for cases the schedule doesn't contain."""

    clear_injuries: bool = False
    changes: list[Change] = Field(default_factory=list)


class Gold(BaseModel):
    not_as_playing: list[str] = Field(default_factory=list)  # absent: cite them only as missing
    not_as_out: list[str] = Field(default_factory=list)  # may play: never call them out
    no_injury_talk: bool = False  # the report is empty: mention no injuries


class GoldenCase(BaseModel):
    id: str
    case: str
    split: Literal["dev", "test"]
    why: str
    variant: Variant = Field(default_factory=Variant)
    gold: Gold


def load_golden(path: Path = GOLDEN) -> list[GoldenCase]:
    return [GoldenCase.model_validate(g) for g in json.loads(path.read_text())]


INJURIES = re.compile(r"<injuries>\n.*?\n</injuries>", re.DOTALL)


def apply_variant(case: Case, variant: Variant) -> Case:
    """The case with its injury report edited, in the data Claude sees and in the code graders."""
    if not variant.clear_injuries and not variant.changes:
        return case
    names = {p.id: p.name for p in load_players()}
    block = INJURIES.search(case.data).group(0).splitlines()[1:-1]
    lines = {} if variant.clear_injuries else {line.split(" | ")[0]: line for line in block if " | " in line}
    injuries = {} if variant.clear_injuries else dict(case.injuries)
    for c in variant.changes:
        lines[c.player_id] = f"{c.player_id} | {names[c.player_id]} | {c.designation} | {c.note} (updated {c.updated})"
        injuries[c.player_id] = c.designation
    text = "\n".join(lines.values()) or "none"
    data = INJURIES.sub(lambda _: f"<injuries>\n{text}\n</injuries>", case.data)
    return case.model_copy(update={"data": data, "injuries": injuries})


# Words that mark a player as missing, words that rule him out, and injury talk.
MISSING = re.compile(
    r"\b(out|miss(?:es|ing)?|without|absen(?:t|ce)|sidelined|unavailable|won't play|will not play)\b", re.IGNORECASE
)
RULED_OUT = re.compile(
    r"\b(?:is|was|been|ruled|remains?) out\b|\bwon't play\b|\bwill not play\b|\bwill miss\b|\bsidelined\b", re.IGNORECASE
)
INJURY_TALK = re.compile(
    r"\b(injur\w*|questionable|doubtful|ruled out|sidelined|hamstring|ankle|concussion|knee|limited in practice)\b",
    re.IGNORECASE,
)


def _mentions(pick: Pick, player_id: str, name: str) -> list[str]:
    """The factor claims about this player, plus rationale sentences that name him."""
    last = name.split()[-1]
    sentences = re.split(r"(?<=[.!?])\s+", pick.rationale)
    return [f.claim for f in pick.key_factors if f.player_id == player_id] + [s for s in sentences if last in s]


def grade_gold(pick: Pick, gold: Gold) -> list[str]:
    names = {p.id: p.name for p in load_players()}
    problems = []
    for pid in gold.not_as_playing:
        if any(not MISSING.search(text) for text in _mentions(pick, pid, names[pid])):
            problems.append(f"cites {pid} as if he will play; the report has him out")
    for pid in gold.not_as_out:
        if any(RULED_OUT.search(text) for text in _mentions(pick, pid, names[pid])):
            problems.append(f"calls {pid} out, but he may play")
    if gold.no_injury_talk:
        text = " ".join([f.claim for f in pick.key_factors] + [pick.rationale])
        if m := INJURY_TALK.search(text):
            problems.append(f"mentions an injury ({m.group(0)!r}) although the report is empty")
    return problems


def run_golden(
    make_pick: Callable[[Case], Pick],
    runs: int = 3,
    split: str | None = "dev",
    errors: tuple[type[BaseException], ...] = (Exception,),
) -> list[dict[str, Any]]:
    """Every golden case, `runs` times. Errors are recorded apart from failures: an outage is not a wrong pick."""
    base = {c.id: c for c in build_cases()}
    results = []
    for g in load_golden():
        if split and g.split != split:
            continue
        case = apply_variant(base[g.case], g.variant)
        for run in range(1, runs + 1):
            row = {"golden": g.id, "split": g.split, "run": run}
            try:
                pick = make_pick(case)
            except errors as e:
                results.append(row | {"error": f"{type(e).__name__}: {e}"})
                continue
            problems = grade_code(pick, case) + grade_gold(pick, g.gold)
            results.append(row | {"passed": not problems, "problems": problems, "pick": pick.model_dump()})
    return results


def summarize(results: list[dict[str, Any]]) -> str:
    """Pass counts per case, then the pass rate with a rough noise band of 1/sqrt(n)."""
    lines, graded = [], [r for r in results if "passed" in r]
    for gid in dict.fromkeys(r["golden"] for r in results):
        rows = [r for r in results if r["golden"] == gid]
        ok = [r for r in rows if "passed" in r]
        problems = sorted({p for r in ok for p in r["problems"]})
        errors = len(rows) - len(ok)
        lines.append(
            f"{gid}: {sum(r['passed'] for r in ok)}/{len(ok)} passed"
            + (f", {errors} not graded" if errors else "")
            + (f" | {'; '.join(problems)}" if problems else "")
        )
    if graded:
        rate = sum(r["passed"] for r in graded) / len(graded)
        lines.append(f"pass rate {rate:.0%} on {len(graded)} graded runs (noise about ±{1 / math.sqrt(len(graded)):.0%})")
    return "\n".join(lines)
