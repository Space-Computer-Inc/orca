import { DarkTheme, DefaultTheme, type Theme } from 'expo-router'
import { paletteForScheme, type MobileColorScheme } from './mobile-theme'

function themeFor(scheme: MobileColorScheme): Theme {
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme
  const colors = paletteForScheme(scheme)
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.textPrimary,
      background: colors.bgBase,
      card: colors.chrome,
      text: colors.textPrimary,
      border: colors.borderSubtle,
      notification: colors.statusRed
    }
  }
}

const themes: Record<MobileColorScheme, Theme> = {
  dark: themeFor('dark'),
  light: themeFor('light')
}

export function navigationThemeForScheme(scheme: MobileColorScheme): Theme {
  return themes[scheme]
}
