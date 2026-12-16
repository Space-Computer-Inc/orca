import React from 'react'
import { AlertTriangle, ChevronDown, Loader2, Server, ServerOff } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/class-names'
import { useTranslate } from '@/i18n/use-translate'
import { translateHostDisplayLabel } from '../../../../runtime/hosts/display/execution-host-label'
import type { HostHeaderRow } from '../../../../../../shared/sidebar-list/hosts/host-section-rows'
import { HostSectionHeaderMenu } from './HostSectionHeaderMenu'
import { stopRepoHeaderMenuEvent } from './header-event-guards'
import { getHostHeaderDetail } from './host-header-detail'
import { getVmStateLabel, VmStateIcon } from '../../workspace-card/surface/WorktreeCardVmStateBadge'

function SectionMetricsBadge({ count }: { count: number }): React.JSX.Element {
  const t = useTranslate()
  const totalLabel = t(
    'auto.components.sidebar.HostSectionHeader.workspaceCount',
    '{{count}} workspaces',
    { count, defaultValue_one: '{{count}} workspace' }
  )

  return (
    <span
      className="inline-flex h-4 shrink-0 items-center rounded-full bg-worktree-sidebar-foreground/8 text-3xs font-medium leading-none text-worktree-sidebar-foreground/75 tabular-nums"
      aria-label={totalLabel}
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex h-full min-w-4 items-center justify-center px-1.5">
            {count}
          </span>
        </TooltipTrigger>
        <TooltipContent side="bottom" sideOffset={6}>
          {totalLabel}
        </TooltipContent>
      </Tooltip>
    </span>
  )
}

function HostHeaderHealthIcon({
  health
}: {
  health: HostHeaderRow['health']
}): React.JSX.Element | null {
  // Why: only surface states needing attention; healthy is the silent default.
  if (health === 'connecting') {
    return <Loader2 className="size-3 shrink-0 animate-spin text-muted-foreground" />
  }
  if (health === 'blocked' || health === 'error') {
    return <AlertTriangle className="size-3 shrink-0 text-destructive" />
  }
  return null
}

/** A VM host's server glyph with its lifecycle as a corner badge, like an avatar's status dot. */
function VmHostIcon({
  state,
  muted
}: {
  state: NonNullable<HostHeaderRow['vmState']>
  muted: boolean
}): React.JSX.Element {
  const t = useTranslate()
  const label = getVmStateLabel(state, t)
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className="relative inline-flex size-3.5 shrink-0"
          data-host-header-vm-state={state}
          aria-label={label}
          role="img"
        >
          <Server
            className={cn('size-3.5', muted ? 'text-muted-foreground/80' : 'text-muted-foreground')}
          />
          {/* The ring in the sidebar color cuts the badge out of the glyph so it reads at 8px. */}
          <span className="absolute -right-1 -bottom-1 inline-flex size-2.5 items-center justify-center rounded-full bg-worktree-sidebar ring-1 ring-worktree-sidebar">
            <VmStateIcon state={state} sizeClassName="size-2" />
          </span>
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={6}>
        {label}
      </TooltipContent>
    </Tooltip>
  )
}

export function HostSectionHeader({
  row,
  onToggle,
  onDragPointerDown,
  dragging
}: {
  row: HostHeaderRow
  onToggle: () => void
  onDragPointerDown?: (event: React.PointerEvent<HTMLElement>) => void
  dragging?: boolean
}): React.JSX.Element {
  const t = useTranslate()
  const isBlocked = row.health === 'blocked'
  const isDisconnected = row.health === 'disconnected'
  // A suspended VM is asleep on purpose: muted like disconnected, but never an error.
  const isSuspended = row.health === 'suspended'
  const detail = getHostHeaderDetail(row, t)
  return (
    <div className="px-2 pt-1">
      <div
        role="button"
        tabIndex={0}
        data-host-header-drag-id={row.hostId}
        aria-expanded={!row.collapsed}
        className={cn(
          'group/host-header flex h-8 w-full cursor-pointer items-center gap-1.5 rounded-md border px-1.5 text-left transition-colors duration-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-worktree-sidebar-ring',
          onDragPointerDown && 'cursor-grab active:cursor-grabbing select-none',
          isBlocked
            ? 'border-destructive/40 bg-destructive/10'
            : isDisconnected || isSuspended
              ? 'border-transparent text-muted-foreground hover:bg-worktree-sidebar-foreground/5'
              : 'border-transparent bg-worktree-sidebar-foreground/4 hover:bg-worktree-sidebar-foreground/8',
          dragging && 'pointer-events-none opacity-0'
        )}
        onPointerDown={onDragPointerDown}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle()
          }
        }}
      >
        <ChevronDown
          aria-hidden
          className={cn(
            'size-3.5 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none',
            row.collapsed && '-rotate-90'
          )}
        />
        {row.vmState ? (
          <VmHostIcon state={row.vmState} muted={isSuspended} />
        ) : isDisconnected ? (
          <ServerOff className="size-3.5 shrink-0 text-muted-foreground/80" />
        ) : (
          <Server className="size-3.5 shrink-0 text-muted-foreground" />
        )}
        {row.vmState ? null : <HostHeaderHealthIcon health={row.health} />}
        {/* Why: badge hugs the label (like repo headers) instead of floating by the hover controls. */}
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <span
            className={cn(
              'min-w-0 truncate text-xs font-semibold leading-4',
              isDisconnected || isSuspended
                ? 'text-muted-foreground'
                : 'text-worktree-sidebar-foreground'
            )}
          >
            {translateHostDisplayLabel(row)}
          </span>
          {detail ? (
            <span
              className={cn(
                'min-w-0 truncate text-3xs leading-3.5',
                detail.isWarning ? 'text-destructive' : 'text-muted-foreground'
              )}
            >
              {detail.text}
            </span>
          ) : null}
          <SectionMetricsBadge count={row.count} />
        </div>
        {/* Why: menu and dialog portals still bubble React events here; keep them from toggling or dragging the row. */}
        <span
          data-host-header-action=""
          className="flex shrink-0 items-center"
          onPointerDown={stopRepoHeaderMenuEvent}
          onMouseDown={stopRepoHeaderMenuEvent}
          onPointerUp={stopRepoHeaderMenuEvent}
          onMouseUp={stopRepoHeaderMenuEvent}
          onClick={stopRepoHeaderMenuEvent}
          onKeyDown={stopRepoHeaderMenuEvent}
        >
          <HostSectionHeaderMenu row={row} />
        </span>
      </div>
    </div>
  )
}
