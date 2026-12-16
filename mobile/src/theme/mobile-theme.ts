import type { TextStyle } from 'react-native'
import { codeFontFamily } from './mobile-code-font'

// Desktop's main.css tokens per scheme; keep mobile on these instead of introducing inline colors.

export type MobileColorScheme = 'light' | 'dark'

function sharedColors(palette: {
  canvas: string
  chrome: string
  panel: string
  menu: string
  grouped: string
  card: string
  border: string
  foreground: string
  muted: string
  focus: string
}) {
  return {
    bgBase: palette.canvas,
    chrome: palette.chrome,
    bgPanel: palette.panel,
    menuSurface: palette.menu,
    editorSurface: palette.canvas,
    borderSubtle: palette.border,
    separator: palette.border,
    groupedPage: palette.grouped,
    sheetSurface: palette.grouped,
    sheetGroup: palette.card,
    composerSurface: palette.card,
    composerBorder: palette.border,
    skillToken: palette.focus,
    chatCanvas: palette.canvas,
    chatPanel: palette.panel,
    chatUserBorder: palette.border,
    chatForegroundStrong: palette.foreground,
    textPrimary: palette.foreground,
    textMuted: palette.muted,
    surfaceBright: palette.foreground,
    createActionFill: palette.foreground,
    onCreateActionFill: palette.canvas,
    accentBlue: palette.focus,
    onAccent: palette.canvas,
    onMedia: '#ffffff'
  }
}

const darkColors = {
  ...sharedColors({
    canvas: '#181818',
    chrome: '#141414',
    panel: '#202020',
    menu: '#252525',
    grouped: '#181818',
    card: '#202020',
    border: '#2d2d2d',
    foreground: '#dedede',
    muted: '#a1a1a1',
    focus: '#88b8f8'
  }),
  bgRaised: '#252525',
  translucentFill: 'rgba(255, 255, 255, 0.1)',
  composerControl: '#2d2d2d',
  // A floating card's hairline edge (the answer card), a step stronger than the composer's.
  floatingCardBorder: 'rgba(250, 250, 250, 0.16)',
  // The approval card: a surface clearly off the chat, an inset for the command, filled answer rows,
  // its quieter text, and a Deny label that keeps 4.5:1 on the row fill.
  answerCardSurface: '#252525',
  answerCardBorder: '#414141',
  answerCardInset: '#181818',
  answerCardRow: '#343434',
  answerCardTextSecondary: '#cdcdcd',
  answerCardDestructiveText: '#ff8080',
  // An unfilled choice's edge on a card, 3:1 against it (WCAG 1.4.11), and the faint fill of the picked one.
  choiceBorder: 'rgba(255, 255, 255, 0.34)',
  choiceSelectedFill: 'rgba(255, 255, 255, 0.08)',
  // A small filled pill on a card (a queued row's Steer): light needs more than bgRaised to read on white.
  cardPillFill: '#2d2d2d',
  // A text field's edge, 3:1 on the screen, a sheet and a sheet group (WCAG 1.4.11): desktop's dark --ring.
  inputBorder: '#737373',
  skillTokenSurface: 'rgba(136, 184, 248, 0.12)',
  chatUserSurface: '#252525',
  textSecondary: '#b8b8b8',

  // --status-success, --status-warning, --destructive
  statusGreen: '#86efac',
  statusAmber: '#eab308',
  // Amber as words: the fill colour is under 4.5:1 on white.
  statusAmberText: '#eab308',
  // Desktop's --agent-working and its emerald done dot; light steps each down to 3:1 or better on white.
  agentWorking: '#eab308',
  agentWorkingTrack: 'rgba(234, 179, 8, 0.25)',
  agentDone: '#10b981',
  // Desktop's --agent-question: something waits on the owner (an item that needs you).
  agentQuestion: '#f97316',
  // Desktop's --agent-question-text and bg-agent-question/12: the Needs you tag's words and fill.
  agentQuestionText: '#fdba74',
  agentQuestionTint: 'rgba(249, 115, 22, 0.12)',
  // Text on an agentQuestion fill (a count badge): 4.5:1 in both schemes, which white is not.
  onAgentQuestion: '#0a0a0a',
  statusRed: '#ff6568',
  // Desktop's --destructive-foreground: dark ink on the light-red dark fill.
  onStatusRed: '#450a0a',
  // Match desktop’s merge CTA fill and text.
  mergeGreen: '#16a34a',
  onMergeGreen: '#ffffff',
  // Desktop's merged-PR purple (`dark:text-purple-300`).
  statusPurple: '#d8b4fe',
  gitDecorationAdded: '#81b88b',
  gitDecorationDeleted: '#c74e39',
  gitDecorationModified: '#e2c08d',
  // GitHub's (Primer) diff colours, Kelvin's choice for every phone diff: row ground, line-number cell over it,
  // the +/− sign, unchanged line numbers, and the blue "unchanged lines" fold band.
  diffAddedBg: 'rgba(46, 160, 67, 0.15)',
  diffDeletedBg: 'rgba(248, 81, 73, 0.13)',
  diffAddedGutter: 'rgba(63, 185, 80, 0.3)',
  diffDeletedGutter: 'rgba(248, 81, 73, 0.3)',
  diffAddedSign: '#3fb950',
  diffDeletedSign: '#f85149',
  diffLineNumber: '#6e7681',
  diffFoldBg: 'rgba(56, 139, 253, 0.1)',
  diffFoldGutter: 'rgba(56, 139, 253, 0.22)',
  diffFoldText: '#4493f8',
  // Desktop's `--chat-diff-*`: decoration mixed toward foreground for tinted rows.
  chatDiffAdded: '#a5ccac',
  chatDiffRemoved: '#d68273',

  // GitHub's Primer dark syntax palette (prettylights); type is its built-in orange, tag covers keys and tag names.
  syntaxComment: '#8b949e',
  syntaxKeyword: '#ff7b72',
  syntaxString: '#a5d6ff',
  syntaxNumber: '#79c0ff',
  syntaxType: '#ffa657',
  syntaxFunction: '#d2a8ff',
  syntaxVariable: '#ffa657',
  syntaxMeta: '#79c0ff',
  syntaxTag: '#7ee787',

  // Terminal WebView background (Tokyonight) — separate from app chrome
  terminalBg: '#1a1b26'
}

export type MobilePalette = { readonly [K in keyof typeof darkColors]: string }

const lightColors: MobilePalette = {
  ...sharedColors({
    canvas: '#ffffff',
    chrome: '#f7f7f7',
    panel: '#f7f7f7',
    menu: '#ffffff',
    grouped: '#f7f7f7',
    card: '#ffffff',
    border: '#e5e5e5',
    foreground: '#242424',
    muted: '#666666',
    focus: '#2266b1'
  }),
  bgRaised: '#f0f0f0',
  translucentFill: 'rgba(0, 0, 0, 0.08)',
  composerControl: '#f0f0f0',
  floatingCardBorder: 'rgba(10, 10, 10, 0.14)',
  answerCardSurface: '#ffffff',
  answerCardBorder: 'rgba(10, 10, 10, 0.22)',
  answerCardInset: '#f5f5f5',
  answerCardRow: '#ececec',
  answerCardTextSecondary: '#404040',
  answerCardDestructiveText: '#c10012',
  choiceBorder: 'rgba(0, 0, 0, 0.44)',
  choiceSelectedFill: 'rgba(0, 0, 0, 0.06)',
  cardPillFill: 'rgba(0, 0, 0, 0.08)',
  inputBorder: '#737373',
  skillTokenSurface: 'rgba(34, 102, 177, 0.08)',
  chatUserSurface: '#f7f7f7',
  textSecondary: '#525252',

  statusGreen: '#147638',
  statusAmber: '#ca8a04',
  statusAmberText: '#a16207',
  agentWorking: '#a16207',
  agentWorkingTrack: 'rgba(161, 98, 7, 0.25)',
  agentDone: '#147638',
  agentQuestion: '#ea580c',
  agentQuestionText: '#c2410c',
  agentQuestionTint: 'rgba(234, 88, 12, 0.12)',
  onAgentQuestion: '#0a0a0a',
  statusRed: '#e40014',
  onStatusRed: '#ffffff',
  mergeGreen: '#16a34a',
  onMergeGreen: '#ffffff',
  statusPurple: '#9333ea',
  gitDecorationAdded: '#587c0c',
  gitDecorationDeleted: '#ad0707',
  gitDecorationModified: '#895503',
  diffAddedBg: '#dafbe1',
  diffDeletedBg: '#ffebe9',
  diffAddedGutter: '#aceebb',
  diffDeletedGutter: '#ffcecb',
  diffAddedSign: '#1a7f37',
  diffDeletedSign: '#cf222e',
  diffLineNumber: '#6e7781',
  diffFoldBg: '#ddf4ff',
  diffFoldGutter: 'rgba(84, 174, 255, 0.4)',
  diffFoldText: '#0969da',
  chatDiffAdded: '#415a0b',
  chatDiffRemoved: '#7c0808',

  // GitHub's Primer light syntax palette (prettylights).
  syntaxComment: '#59636e',
  syntaxKeyword: '#cf222e',
  syntaxString: '#0a3069',
  syntaxNumber: '#0550ae',
  syntaxType: '#953800',
  syntaxFunction: '#8250df',
  syntaxVariable: '#953800',
  syntaxMeta: '#0550ae',
  syntaxTag: '#116329',

  terminalBg: '#1a1b26'
}

const palettes: Record<MobileColorScheme, MobilePalette> = { dark: darkColors, light: lightColors }

export function paletteForScheme(scheme: MobileColorScheme): MobilePalette {
  return palettes[scheme]
}

let currentScheme: MobileColorScheme = 'dark'
const schemeListeners = new Set<() => void>()

export function getMobileColorScheme(): MobileColorScheme {
  return currentScheme
}

// For event handlers and effects; render code reads useMobileColors() so React Compiler sees the dependency.
export function getMobilePalette(): MobilePalette {
  return palettes[currentScheme]
}

export function applyMobileColorScheme(scheme: MobileColorScheme): void {
  if (scheme === currentScheme) {
    return
  }
  currentScheme = scheme
  for (const listener of schemeListeners) {
    listener()
  }
}

export function subscribeMobileColorScheme(listener: () => void): () => void {
  schemeListeners.add(listener)
  return () => {
    schemeListeners.delete(listener)
  }
}

export const spacing = {
  /** Between quiet lines that read as one list (item lines in a chat). */
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  xsm: 6,
  lg: 16,
  lgx: 20,
  xl: 24,
  xxl: 32
} as const

// Pages and grouped lists share one left edge: text in a group sits at groupInset + the row's padding.
export const layout = {
  screenInset: spacing.lg,
  groupInset: spacing.lg
} as const

// Three shape types: one radius for what you tap, one for what holds content, and concentric nesting.
export const radii = {
  /** Everything you tap: buttons, icon buttons, text fields, pickers, segmented controls, key caps. */
  control: 6,
  /** Labels and round buttons: badges, chips, status pills, dots, avatars, and the composer's own buttons. */
  pill: 999,
  /** Everything that holds content: cards, groups, sheets, banners, code boxes, multi-line boxes, menus. */
  surface: 10,
  /** Layers floating over content: the composer box and dialogs. */
  floating: 14,
  /** Square icon tiles. */
  tile: 6,
  /** Inline code, check squares and tiny icons. */
  mark: 4
} as const

/** A shape inside another keeps its curve parallel to the parent's: the parent radius minus the gap between them. */
export function concentricRadius(parentRadius: number, inset: number): number {
  return Math.max(radii.mark, parentRadius - inset)
}

// One size, leading and weight per text role; colour stays at the call site. rowTitle's weight comes from the row.
export const type = {
  pageTitle: { fontSize: 22, lineHeight: 28, fontWeight: '600', letterSpacing: -0.3 },
  homeTabTitle: { fontSize: 20, lineHeight: 25, fontWeight: '600', letterSpacing: -0.3 },
  detailTitle: { fontSize: 18, lineHeight: 24, fontWeight: '600', letterSpacing: -0.2 },
  navTitle: { fontSize: 16, lineHeight: 20, fontWeight: '600' },
  navSubtitle: { fontSize: 12, lineHeight: 16, fontWeight: '400' },
  /** Done takes fontWeight 600. */
  navAction: { fontSize: 15, lineHeight: 20, fontWeight: '400' },
  sectionHeader: { fontSize: 14, lineHeight: 19, fontWeight: '500' },
  sectionHeaderProminent: { fontSize: 17, lineHeight: 23, fontWeight: '600' },
  rowTitle: { fontSize: 15, lineHeight: 20 },
  rowSubtitle: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  rowValue: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  meta: { fontSize: 12, lineHeight: 16, fontWeight: '400', fontVariant: ['tabular-nums'] },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  chatBody: { fontSize: 16, lineHeight: 23, fontWeight: '400' },
  /** Update, mail, tool and working rows in a chat. */
  chatRow: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  chatMeta: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  /** Chat Markdown headings; `##` is detailTitle. */
  chatHeading1: { fontSize: 20, lineHeight: 26, fontWeight: '600', letterSpacing: -0.2 },
  chatHeading3: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  /** Who spoke, on a turn's header line; the status beside it is chatMeta. */
  chatAuthor: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
  badge: { fontSize: 11, lineHeight: 13, fontWeight: '600', letterSpacing: 0.1 },
  tabLabel: { fontSize: 11, lineHeight: 13, fontWeight: '500' },
  button: { fontSize: 15, lineHeight: 20, fontWeight: '600' },
  buttonCompact: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
  /** Placeholders take the same role. */
  field: { fontSize: 16, lineHeight: 22, fontWeight: '400' },
  code: { fontSize: 14, lineHeight: 20, fontFamily: codeFontFamily },
  codeDense: { fontSize: 13, lineHeight: 19, fontFamily: codeFontFamily },
  emptyTitle: { fontSize: 17, lineHeight: 22, fontWeight: '600', letterSpacing: -0.2 },
  emptyBody: { fontSize: 15, lineHeight: 21, fontWeight: '400' }
} as const satisfies Record<string, TextStyle>

/** @deprecated use type.* */
export const typography = {
  titleSize: type.detailTitle.fontSize,
  bodySize: type.body.fontSize,
  metaSize: type.footnote.fontSize,
  monoFamily: codeFontFamily
} as const

// One press and one disabled look for every control; fills on press use colors.translucentFill.
export const feedback = {
  pressedOpacity: 0.7,
  disabledOpacity: 0.4
} as const

/** The pressed look for a button: `style={({ pressed }) => [styles.button, pressed && pressedStyle]}`. */
export const pressedStyle = { opacity: feedback.pressedOpacity } as const
