import { spacing, type } from '../../theme/mobile-theme'
import { themedStyles } from '../../theme/themed-styles'
import { stylesSheet } from './mobile-markdown-styles'

const chatText = type.chatBody

export const chatStylesSheet = themedStyles((_colors, scheme) => {
  const base = stylesSheet.resolve(scheme)
  return {
    ...base,
    root: { gap: spacing.md },
    paragraph: { ...base.paragraph, ...chatText },
    heading: { ...base.heading, ...type.chatHeading3 },
    headingLarge: type.detailTitle,
    headingTitle: type.chatHeading1,
    headingSpacing: { marginTop: spacing.lg - spacing.md, marginBottom: spacing.sm - spacing.md },
    inlineCode: { ...base.inlineCode, fontSize: type.code.fontSize },
    sup: { ...base.sup, fontSize: type.chatMeta.fontSize },
    sub: { ...base.sub, fontSize: type.chatMeta.fontSize },
    quoteText: { ...base.quoteText, ...chatText },
    codeText: { ...base.codeText, ...type.code },
    tableCell: {
      ...base.tableCell,
      fontSize: type.body.fontSize,
      lineHeight: type.body.lineHeight,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm
    },
    list: { gap: spacing.xsm },
    calloutTitleText: { ...base.calloutTitleText, fontSize: chatText.fontSize },
    markerIcon: { width: chatText.fontSize },
    listMarker: { ...base.listMarker, ...chatText },
    listText: { ...base.listText, ...chatText }
  }
})

export type MarkdownRamp = 'compact' | 'chat'
