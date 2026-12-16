import type React from 'react'
import {
  FLUSH_CARD_MIN_CONTENT_INSET,
  LANE_LESS_CARD_TITLE_SHIFT,
  NEW_CARD_MIN_CONTENT_INSET,
  getFlushWorktreeCardPaddingLeft,
  getNewCardStyleParentContentMarginLeft
} from '../../worktree-list/rows/indentation'

/** Card inset for nesting depth; a leading new-style status lane pulls the content back further. */
export function getWorktreeCardFrameGeometry({
  flushSurface,
  contentIndent,
  statusLane,
  newCardStyle = false
}: {
  flushSurface: boolean
  contentIndent: number
  statusLane: boolean
  newCardStyle?: boolean
}): { cardStyle: React.CSSProperties | undefined; parentContentMarginLeft: number } {
  const laneLess = newCardStyle && !statusLane
  const minInset = laneLess ? NEW_CARD_MIN_CONTENT_INSET : FLUSH_CARD_MIN_CONTENT_INSET
  const titleIndent =
    laneLess && contentIndent > 0 ? contentIndent + LANE_LESS_CARD_TITLE_SHIFT : contentIndent
  const cardPaddingLeft = flushSurface
    ? getFlushWorktreeCardPaddingLeft(titleIndent, statusLane, minInset)
    : contentIndent > 0
      ? `calc(0.125rem + ${contentIndent}px)`
      : null
  return {
    cardStyle: cardPaddingLeft ? { paddingLeft: cardPaddingLeft } : undefined,
    parentContentMarginLeft:
      flushSurface && statusLane ? getNewCardStyleParentContentMarginLeft(contentIndent) : 0
  }
}
