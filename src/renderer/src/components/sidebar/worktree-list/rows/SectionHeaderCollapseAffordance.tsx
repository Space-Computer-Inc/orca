import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/class-names'
import { handleRepoHeaderCollapseAffordancePointerDown } from './header-event-guards'

/** Collapse chevron for sidebar section headers; inline beside Pinned or inside trailing actions. */
export function SectionHeaderCollapseAffordance({
  collapsed,
  highlightOnRowHover = false,
  onToggle
}: {
  collapsed: boolean
  highlightOnRowHover?: boolean
  onToggle: (event: React.MouseEvent<HTMLDivElement>) => void
}): React.JSX.Element {
  return (
    <div
      className={cn(
        'flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors duration-100 hover:bg-worktree-sidebar-foreground/10 hover:text-worktree-sidebar-foreground group-focus-visible:text-worktree-sidebar-foreground',
        highlightOnRowHover && 'group-hover:bg-accent/50 group-hover:text-foreground',
        // Why: inline chevrons (Pinned) hide while expanded until the row is hovered/focused; a collapsed
        // section keeps it visible so users can still tell content is folded away.
        highlightOnRowHover &&
          !collapsed &&
          'can-hover:opacity-0 can-hover:group-hover:opacity-100 can-hover:group-focus-within:opacity-100'
      )}
      data-repo-header-collapse-affordance=""
      aria-hidden
      onPointerDown={handleRepoHeaderCollapseAffordancePointerDown}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onToggle(event)
      }}
    >
      <ChevronDown
        className={cn(
          'size-3.5 transition-transform duration-100 motion-reduce:transition-none',
          collapsed && '-rotate-90'
        )}
      />
    </div>
  )
}
