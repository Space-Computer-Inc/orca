import { Check } from 'lucide-react'
import type { AgentCatalogEntry } from '@/lib/agent-catalog/agent-catalog'
import { AgentIcon } from '@/components/agent/icons/AgentIcon'
import { cn } from '@/lib/class-names'

export function AgentSectionHeader({
  label,
  count,
  hint
}: {
  label: string
  count: number
  /** Muted line under the label, e.g. how this group opens. */
  hint?: React.ReactNode
}) {
  return (
    <div className="shrink-0 space-y-0.5">
      <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <span>{label}</span>
        <span className="tabular-nums text-muted-foreground/70">{count}</span>
      </div>
      {hint ? <p className="text-[11px] text-muted-foreground/80">{hint}</p> : null}
    </div>
  )
}

export function AgentPickerButton(props: {
  wizard?: boolean
  agent: AgentCatalogEntry
  selected: boolean
  /** Muted second line, e.g. where the agent opens. */
  detail?: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={props.selected}
      title={props.agent.label}
      className={cn(
        'flex min-w-0 items-center gap-2.5 rounded-lg border px-3 text-left transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        props.wizard ? 'min-h-12 bg-card py-2 focus-visible:ring-inset' : 'min-h-[54px] py-2.5',
        props.selected ? 'border-foreground/60 bg-accent' : 'border-border hover:bg-accent/60'
      )}
      onClick={props.onClick}
    >
      <span
        className={cn(
          'grid shrink-0 place-items-center text-foreground',
          props.wizard ? 'size-5' : 'size-7 rounded-md bg-muted'
        )}
      >
        <AgentIcon agent={props.agent.id} size={props.wizard ? 18 : 16} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block wrap-anywhere text-sm font-medium text-foreground">
          {props.agent.label}
        </span>
        {props.detail ? (
          <span
            className={cn(
              'mt-0.5 flex min-w-0 items-center gap-1 text-muted-foreground [&_svg]:size-3 [&_svg]:shrink-0',
              props.wizard ? 'text-2xs wrap-anywhere' : 'truncate text-[11px]'
            )}
          >
            {props.detail}
          </span>
        ) : null}
      </span>
      {props.selected || props.wizard ? (
        <span
          aria-hidden
          className={cn(
            'grid size-4 shrink-0 place-items-center rounded-full bg-foreground text-background',
            !props.selected && 'invisible'
          )}
        >
          {props.wizard ? (
            <Check className="size-3" />
          ) : (
            <Check className="size-2.5" strokeWidth={3} />
          )}
        </span>
      ) : null}
    </button>
  )
}
