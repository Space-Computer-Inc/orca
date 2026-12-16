import { Laptop, Loader2 } from 'lucide-react'
import { cn } from '@/lib/class-names'
import { TabCloseGlyph } from '../strip/TabCloseGlyph'
import { TabHoverCard } from '../strip/TabHoverCard'
import { useTranslate } from '@/i18n/use-translate'
import type { ClientHostedBrowserRow } from '../../../../../shared/browser/client-hosting/client-hosted-browser-rows'
import { getTabActionClasses, getTabItemClasses } from '../strip/drop-indicator'
import {
  describeClientHostedBrowserRowHost,
  getClientHostedBrowserRowLabel
} from './client-hosted-browser-row-label'
import { preventMiddleButtonDefault } from '../strip/middle-button-default-guard'
import { TAB_LABEL_WIDTH_CLASSES } from '../strip/tab-width-rules'
import { useTabStripSlotProps } from '../strip/use-tab-strip-slot-props'

/** Paired-client pages have no unified tab: expose presence and close without persisted ordering, pinning or drag actions. */
export default function ClientHostedBrowserTab({
  row,
  isActive,
  onActivate,
  onClose
}: {
  row: ClientHostedBrowserRow
  isActive: boolean
  onActivate: () => void
  onClose: () => void
}): React.JSX.Element {
  const t = useTranslate()
  const slotProps = useTabStripSlotProps(row.browserPageId, isActive)
  const loading = row.loading && !row.hostAbsent
  const PageIcon = loading ? Loader2 : Laptop
  const label = getClientHostedBrowserRowLabel(row, t)
  const hostDescription = describeClientHostedBrowserRowHost(row, t)

  return (
    <div {...slotProps}>
      <TabHoverCard
        title={label}
        programName={t('tabHoverCard.browser', 'Browser')}
        icon={<Laptop className="size-4" />}
        description={hostDescription}
      >
        <div
          data-client-hosted-browser-row-id={row.browserPageId}
          className={getTabItemClasses(isActive)}
          onPointerDown={onActivate}
          onMouseDown={(event) => {
            if (event.button === 1) {
              event.preventDefault()
            }
          }}
          onMouseUp={preventMiddleButtonDefault}
          onAuxClick={(event) => {
            if (event.button === 1) {
              event.preventDefault()
              event.stopPropagation()
              onClose()
            }
          }}
        >
          <PageIcon
            className={cn(
              'mr-1 size-3 shrink-0',
              loading && 'motion-safe:animate-spin',
              row.hostAbsent && 'opacity-60'
            )}
            aria-hidden
          />
          <span className={`${TAB_LABEL_WIDTH_CLASSES} mr-1`}>{label}</span>
          <button
            type="button"
            aria-label={t('browser.clientHosted.hostRowClose', 'Close hosted page')}
            className={getTabActionClasses(isActive)}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation()
              onClose()
            }}
          >
            <TabCloseGlyph isPinned={false} />
          </button>
        </div>
      </TabHoverCard>
    </div>
  )
}
