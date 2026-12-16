import { useTranslate } from '@/i18n/use-translate'
import { cn } from '@/lib/class-names'
import { keepFocusPressProps } from '@/lib/overlay-interaction/focus-keeping-press'
import { getTabActionClasses } from '../strip/drop-indicator'
import { TabCloseGlyph } from '../strip/TabCloseGlyph'

export function SortableTabCloseButton({
  tabTitle,
  isActive,
  isPinned,
  onClose
}: {
  tabTitle: string
  isActive: boolean
  isPinned: boolean
  onClose: () => void
}): React.JSX.Element {
  const t = useTranslate()
  return (
    <button
      className={cn(getTabActionClasses(isActive || isPinned), 'relative z-10')}
      // Why: stable accessible name lets E2E drive the real close path instead of calling the store.
      aria-label={t('auto.components.tab.bar.SortableTab.6df69d9388', 'Close tab {{value0}}', {
        value0: tabTitle
      })}
      type="button"
      data-tab-close-button="true"
      {...keepFocusPressProps}
      onPointerDown={(e) => {
        if (e.button === 0) {
          e.stopPropagation()
        }
      }}
      onMouseDown={(e) => {
        keepFocusPressProps.onMouseDown(e)
        if (e.button === 0) {
          e.stopPropagation()
        }
      }}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }}
    >
      <TabCloseGlyph isPinned={isPinned} />
    </button>
  )
}
