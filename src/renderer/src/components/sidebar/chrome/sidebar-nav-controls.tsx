import React from 'react'
import { EyeOff, type LucideIcon } from 'lucide-react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger
} from '@/components/ui/context-menu'
import { useTranslate } from '@/i18n/use-translate'
import { cn } from '@/lib/class-names'

// Why opacity, not an alpha color: per-stroke alpha brightens where strokes overlap; forced colors keep opacity.
export const SIDEBAR_NAV_DIMMED_ICON_CLASS_NAME =
  'text-worktree-sidebar-foreground opacity-70 forced-colors:opacity-100'

export const SIDEBAR_NAV_BUTTON_CLASS_NAME =
  'flex min-w-0 w-full items-center gap-2 rounded-md px-2 py-1 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-worktree-sidebar-ring'

export function sidebarNavRowClassName(active: boolean): string {
  return cn(
    'group flex w-full items-center rounded-md text-[13px] leading-5 transition-colors duration-100',
    active
      ? 'bg-worktree-sidebar-accent font-medium text-worktree-sidebar-accent-foreground forced-colors:outline-1 forced-colors:outline-[Highlight]'
      : 'text-worktree-sidebar-foreground/80 hover:bg-worktree-sidebar-foreground/6 hover:text-worktree-sidebar-foreground focus-within:text-worktree-sidebar-foreground'
  )
}

export function SidebarNavDestination(props: {
  active: boolean
  icon: LucideIcon
  label: string
  onClick: () => void
  onHide: () => void
}): React.JSX.Element {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <button
          type="button"
          onClick={props.onClick}
          aria-current={props.active ? 'page' : undefined}
          data-current={props.active || undefined}
          className={cn(sidebarNavRowClassName(props.active), SIDEBAR_NAV_BUTTON_CLASS_NAME)}
        >
          <props.icon className="size-4 shrink-0" aria-hidden />
          <span className="truncate">{props.label}</span>
        </button>
      </ContextMenuTrigger>
      <HideSidebarMenu onHide={props.onHide} />
    </ContextMenu>
  )
}

export function HideSidebarMenu({ onHide }: { onHide: () => void }): React.JSX.Element {
  const t = useTranslate()
  return (
    <ContextMenuContent>
      <ContextMenuItem onSelect={onHide}>
        <EyeOff className="size-3.5" />
        {t('auto.components.sidebar.SidebarNav.d599269755', 'Hide from sidebar')}
      </ContextMenuItem>
    </ContextMenuContent>
  )
}
