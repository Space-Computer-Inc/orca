import React from 'react'
import { cn } from '@/lib/class-names'

// Hover actions overlay titles; touch keeps them in flow. Pointer/self-stretch prevent action gutters becoming drag handles.
export const PROJECT_HEADER_ACTIONS_CLASS_NAME = cn(
  'flex shrink-0 cursor-pointer items-center gap-0.5 self-stretch',
  'can-hover:absolute can-hover:right-1 can-hover:top-1/2 can-hover:z-10 can-hover:-translate-y-1/2',
  'can-hover:rounded-md can-hover:bg-worktree-sidebar can-hover:group-hover:bg-inherit can-hover:pl-1',
  'can-hover:pointer-events-none can-hover:opacity-0',
  'group-hover:pointer-events-auto group-hover:opacity-100',
  'has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:opacity-100',
  'has-[button[aria-expanded=true]]:pointer-events-auto has-[button[aria-expanded=true]]:opacity-100'
)

export function ProjectHeaderActions(props: {
  collapseAffordance: React.JSX.Element | null
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <div
      data-repo-header-actions=""
      className="flex shrink-0 items-center gap-0.5 self-stretch bg-inherit"
    >
      <div
        className={cn(
          PROJECT_HEADER_ACTIONS_CLASS_NAME,
          'empty:hidden',
          props.collapseAffordance && 'can-hover:right-8'
        )}
      >
        {props.children}
      </div>
      {props.collapseAffordance}
    </div>
  )
}
