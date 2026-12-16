import { createContext, useContext } from 'react'
import { Text, View } from 'react-native'
import { NAV_BAR_ICON_SIZE, NavBarButton } from '../../components/nav-bar/NavBarButton'
import { useMobileTranslation } from '../../i18n/use-mobile-translation'
import { radii, type } from '../../theme/mobile-theme'
import { themedStyleSheet, useThemedStyles } from '../../theme/themed-styles'
import { useMobileColors } from '../../theme/use-mobile-color-scheme'
import {
  countMobileSessionDesktopTabs,
  type MobileSessionTabSummary
} from './mobile-session-tab-rows'
import { mobileTabCountLabel } from './mobile-tab-count-label'

const CountContext = createContext(0)

// NavBarButton draws an icon; this one is the tab count in a box, in the colour the button gives it.
function TabCountGlyph({ color }: { color?: string }) {
  const colors = useMobileColors()
  const styles = useThemedStyles(stylesSheet)
  const count = useContext(CountContext)
  const resolvedColor = color ?? colors.textPrimary
  return (
    <View style={[styles.box, { borderColor: resolvedColor }]}>
      <Text
        allowFontScaling={false}
        numberOfLines={1}
        style={[styles.count, count > 99 && styles.countCompact, { color: resolvedColor }]}
      >
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  )
}

/** The boxed tab count that opens the sidebar, and tells screen readers how many other tabs need you. */
export function MobileSessionTabsButton({
  tabs,
  activeTabId,
  active,
  onPress
}: {
  tabs: readonly MobileSessionTabSummary[]
  activeTabId: string | null
  /** The docked sidebar is showing. */
  active: boolean
  onPress: () => void
}) {
  const t = useMobileTranslation()
  const count = countMobileSessionDesktopTabs(tabs)
  const needYou = countMobileSessionDesktopTabs(
    tabs.filter((row) => row.tab.id !== activeTabId && row.group === 'needs-you')
  )
  const countLabel = mobileTabCountLabel(t, count)
  const needYouLabel =
    needYou === 1
      ? t('session.tabBar.needYou_one', '{{count}} needs you', { count: needYou })
      : t('session.tabBar.needYou_other', '{{count}} need you', { count: needYou })
  return (
    <CountContext.Provider value={count}>
      <NavBarButton
        icon={TabCountGlyph}
        active={active}
        accessibilityLabel={needYou > 0 ? `${countLabel}, ${needYouLabel}` : countLabel}
        onPress={onPress}
      />
    </CountContext.Provider>
  )
}

const stylesSheet = themedStyleSheet(() => ({
  box: {
    minWidth: NAV_BAR_ICON_SIZE,
    height: NAV_BAR_ICON_SIZE,
    paddingHorizontal: 3,
    borderRadius: radii.mark,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center'
  },
  count: { ...type.badge, fontVariant: ['tabular-nums'] },
  countCompact: { fontSize: 10, letterSpacing: -0.3 }
}))
