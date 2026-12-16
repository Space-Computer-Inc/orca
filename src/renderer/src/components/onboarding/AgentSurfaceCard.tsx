import { Check, type LucideIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { RadioGroupItemSlot } from '@/components/ui/radio-group'
import { cn } from '@/lib/class-names'
import type { AgentSurface } from './use-onboarding-flow-types'

type AgentSurfaceCardProps = {
  value: AgentSurface
  label: string
  description: string
  preview: React.ReactNode
  selected: boolean
  icon?: LucideIcon
  badge?: string
  note?: string
  warning?: string
  onReselect?: (value: AgentSurface) => void
}

export function AgentSurfaceCard(props: AgentSurfaceCardProps): React.JSX.Element {
  const Icon = props.icon
  return (
    <RadioGroupItemSlot value={props.value}>
      <button
        type="button"
        data-agent-surface-card
        onClick={() => {
          if (props.selected) {
            props.onReselect?.(props.value)
          }
        }}
        className="flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card text-left text-card-foreground outline-none transition-colors hover:border-foreground/35 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-checked:border-foreground/75"
      >
        <div
          data-agent-surface-preview
          aria-hidden
          className="h-52 w-full overflow-hidden border-b border-border bg-shell-frame px-4 pt-4 [@media(max-height:519px)]:hidden"
        >
          <div className="size-full overflow-hidden rounded-t-md border border-b-0 border-border">
            {props.preview}
          </div>
        </div>
        <div className="w-full space-y-1 px-4 py-3.5 wrap-anywhere">
          <div className="flex items-center gap-2">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-sm font-medium">
              {Icon && <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />}
              {props.label}
              {props.badge && <Badge variant="secondary">{props.badge}</Badge>}
            </div>
            <span
              aria-hidden
              className={cn(
                'grid size-4 shrink-0 place-items-center rounded-full border',
                props.selected
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-muted-foreground/60'
              )}
            >
              {props.selected && <Check className="size-3" />}
            </span>
          </div>
          <p className="text-settings-detail text-muted-foreground">{props.description}</p>
          {props.note && <p className="text-xs text-muted-foreground">{props.note}</p>}
          {props.warning && <p className="text-xs text-status-warning-text">{props.warning}</p>}
        </div>
      </button>
    </RadioGroupItemSlot>
  )
}
