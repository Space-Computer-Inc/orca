import { Pin, X } from 'lucide-react'
import { cn } from '@/lib/class-names'

// Why the close button's own focus, not the tab's: focusing a pinned tab must not hide its pin.
const SHOW_CLOSE = 'group-hover:block group-has-[[data-tab-close-button]:focus-visible]:block'
const HIDE_PIN = 'group-hover:hidden group-has-[[data-tab-close-button]:focus-visible]:hidden'

/** A pinned tab's close button shows a pin at rest and × on tab hover or its own keyboard focus. */
export function TabCloseGlyph(props: { isPinned: boolean }): React.JSX.Element {
  if (!props.isPinned) {
    return <X className="size-3.5" aria-hidden />
  }
  return (
    <>
      <Pin className={cn('size-3', HIDE_PIN)} aria-hidden />
      <X className={cn('hidden size-3.5', SHOW_CLOSE)} aria-hidden />
    </>
  )
}
