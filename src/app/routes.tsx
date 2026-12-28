import { lazy } from 'react'
import type { RouteObject } from 'react-router'
import { Layout } from './Layout'

// Every page is code-split: lessons and the question bank are the bulk of the
// bundle, so the shell loads fast and each page loads on first use. Keep content
// imports out of this file and Layout.
const HomePage = lazy(() => import('../pages/HomePage'))
const LearnPage = lazy(() => import('../pages/LearnPage'))
const PracticePage = lazy(() => import('../pages/PracticePage'))
const QuestionsPage = lazy(() => import('../pages/QuestionsPage'))
const MockExamPage = lazy(() => import('../pages/MockExamPage'))
const LabsPage = lazy(() => import('../pages/LabsPage'))
const GuidePage = lazy(() => import('../pages/GuidePage'))
const ProgressPage = lazy(() => import('../pages/ProgressPage'))
const ArchivePage = lazy(() => import('../pages/ArchivePage'))

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'learn', element: <LearnPage /> },
      { path: 'learn/:skillId', element: <LearnPage /> },
      { path: 'practice', element: <PracticePage /> },
      { path: 'questions', element: <QuestionsPage /> },
      { path: 'questions/:questionId', element: <QuestionsPage /> },
      { path: 'mock', element: <MockExamPage /> },
      { path: 'labs', element: <LabsPage /> },
      { path: 'labs/:labId', element: <LabsPage /> },
      { path: 'guides/:slug', element: <GuidePage /> },
      { path: 'progress', element: <ProgressPage /> },
      { path: 'archive', element: <ArchivePage /> },
      { path: 'archive/:version/:skillId', element: <ArchivePage /> },
      { path: 'archive/:version/guides/:slug', element: <ArchivePage /> },
      { path: '*', element: <h1 className="text-2xl font-semibold">Page not found</h1> },
    ],
  },
]
