import React from 'react'
import { cn } from '@/lib/class-names'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export const APP_RAIL_ITEM_ATTRIBUTE = 'data-app-rail-item'

export const APP_RAIL_ICON_SIZE = 16
export const APP_RAIL_ICON_STROKE_WIDTH = 2

const APP_RAIL_ITEM_IDS = [
  'workspaces',
  'activity',
  'tasks',
  'automations',
  'artifacts',
  'skills',
  'plugins',
  'mobile',
  'customize',
  'more',
  'workspaceBoard',
  'revealCurrent',
  'account'
] as const
export type AppRailItemId = (typeof APP_RAIL_ITEM_IDS)[number]

export function isAppRailItemId(value: unknown): value is AppRailItemId {
  return APP_RAIL_ITEM_IDS.some((id) => id === value)
}

type AppRailButtonProps = Omit<React.ComponentProps<'button'>, 'id'> & {
  itemId: AppRailItemId
  icon: React.ReactNode
  label: string
  active?: boolean
  /** Set for toggle buttons (e.g. Workspace board): styles like active but reads as pressed, not the current page. */
  pressed?: boolean
  /** False drops the tile's fill so the icon carries its own hover/active feedback (the account avatar). */
  tile?: boolean
  tabStop: boolean
}

export function AppRailButton({
  itemId,
  icon,
  label,
  active: activePage = false,
  pressed,
  tile = true,
  tabStop,
  className,
  ...props
}: AppRailButtonProps): React.JSX.Element {
  const active = activePage || pressed === true
  return (
    <button
      type="button"
      {...props}
      {...{ [APP_RAIL_ITEM_ATTRIBUTE]: itemId }}
      tabIndex={tabStop ? 0 : -1}
      aria-label={label}
      aria-current={activePage ? 'page' : undefined}
      data-current={activePage || undefined}
      aria-pressed={pressed}
      className={cn(
        'relative flex size-7 shrink-0 items-center justify-center rounded-md transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-worktree-sidebar-ring',
        active
          ? 'text-worktree-sidebar-foreground forced-colors:outline-1 forced-colors:outline-[Highlight]'
          : 'text-muted-foreground not-aria-disabled:hover:text-worktree-sidebar-foreground not-aria-disabled:focus-visible:text-worktree-sidebar-foreground data-[state=open]:text-worktree-sidebar-foreground',
        activePage &&
          'before:pointer-events-none before:absolute before:inset-y-1.5 before:-left-1.5 before:w-0.5 before:rounded-full before:bg-worktree-sidebar-foreground',
        tile &&
          (active
            ? 'bg-worktree-sidebar-accent text-worktree-sidebar-accent-foreground'
            : 'hover:bg-worktree-sidebar-foreground/6 data-[state=open]:bg-worktree-sidebar-accent data-[state=open]:text-worktree-sidebar-accent-foreground'),
        className
      )}
    >
      {icon}
    </button>
  )
}

/** Tooltip to the right of a rail button; it also shows on keyboard focus. */
export function RailItem({
  tooltip,
  children
}: {
  tooltip: React.ReactNode
  children: React.ReactElement
}): React.JSX.Element {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={6}>
        <span className="flex items-center gap-1.5">{tooltip}</span>
      </TooltipContent>
    </Tooltip>
  )
}
