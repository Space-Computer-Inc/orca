import type React from 'react'
import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/class-names'
import { Collapse } from '@/components/ui/collapse'
import { useSettingsTargetReveal } from '../section-layout/settings-target-highlight'
import { useTranslate } from '@/i18n/use-translate'
import { SETTINGS_GROUP_NESTED_INSET_CLASS } from './SettingsGroup'

type SettingsGroupDisclosureProps = {
  label?: string
  /** A muted hint after the label naming what the disclosure holds. */
  description?: string
  /** A muted line under the label, for a disclosure that stands as a card row of its own. */
  summary?: React.ReactNode
  forceOpen?: boolean
  /** Owns the open state when set; a click or a settings jump reports through onOpenChange. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Lines its rows up with the card's other rows instead of one step in. */
  flush?: boolean
  children: React.ReactNode
}

/** Collapsible rows inside a SettingsGroup card, one fixed step in from the card's rows. Search force-opens it so matches remain reachable. */
export function SettingsGroupDisclosure({
  label,
  description,
  summary,
  forceOpen = false,
  open: controlledOpen,
  onOpenChange,
  flush = false,
  children
}: SettingsGroupDisclosureProps): React.JSX.Element {
  const t = useTranslate()
  const [ownOpen, setOwnOpen] = useState(false)
  const open = controlledOpen ?? ownOpen
  const setOpen = (next: boolean): void => {
    if (controlledOpen === undefined) {
      setOwnOpen(next)
    }
    onOpenChange?.(next)
  }
  const expanded = open || forceOpen
  const revealRef = useSettingsTargetReveal<HTMLDivElement>(() => setOpen(true))

  return (
    <div ref={revealRef} data-settings-group-disclosure="" className="border-t border-border">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setOpen(!open)}
        // Unsaved edits must remain reachable.
        disabled={forceOpen}
        className={cn(
          'group flex min-h-11 w-full items-start gap-1.5 rounded-md text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-default',
          summary ? 'py-[9px]' : 'py-3'
        )}
      >
        <ChevronRight
          aria-hidden
          className={cn(
            'mt-0.75 size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground motion-safe:transition-transform',
            expanded && 'rotate-90'
          )}
        />
        <span
          className={cn(
            'flex min-w-0 flex-1 gap-x-2 gap-y-0.5 wrap-anywhere',
            summary ? 'flex-col' : 'flex-wrap items-baseline'
          )}
        >
          <span className="font-medium">
            {label ??
              t('auto.components.settings.AppearanceAdvancedDisclosure.advanced', 'Advanced')}
          </span>
          {summary || description ? (
            <span className="text-settings-detail text-muted-foreground">
              {summary || description}
            </span>
          ) : null}
        </span>
      </button>
      {/* Stays mounted while collapsed so a settings jump can find and reveal its rows. */}
      <Collapse open={expanded} keepMounted>
        <div className={cn(!flush && SETTINGS_GROUP_NESTED_INSET_CLASS)}>{children}</div>
      </Collapse>
    </div>
  )
}
