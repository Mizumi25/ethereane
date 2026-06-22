// ============================================================
// ARKZEN GENERATED — Route Registry (React+Vite)
// Scoped to: ethereane (exported standalone)
// ============================================================
import React from 'react'
import { lazy, ComponentType } from 'react'

export interface ArkzenRoute {
  path:      string
  name:      string
  tatemono:  string
  component: ComponentType
  auth:      boolean
}

const ArkzenPage_Ethereane_Index = lazy(() => import('@/pages/index'))

export const ARKZEN_ERROR_BOUNDARIES: Record<string, React.ComponentType<{ children: React.ReactNode }>> = {}

export const ARKZEN_ROUTES: ArkzenRoute[] = [
  { path: '/', name: 'index', tatemono: 'ethereane', component: ArkzenPage_Ethereane_Index, auth: false },
]
