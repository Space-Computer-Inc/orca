import { ShortcutKeyCombo } from '../../ui/ShortcutKeyCombo'
import type { ShortcutKeyComboDetails } from '@/lib/keyboard/useShortcutLabel'
import logo from '../../../../../../resources/logo.svg'
import { useTranslate } from '@/i18n/use-translate'

export function LandingBrand(): React.JSX.Element {
  const t = useTranslate()
  return (
    <div className="flex items-center justify-center gap-3">
      <img
        src={logo}
        alt={t('auto.components.Landing.520304a067', 'Orca logo')}
        className="w-12 invert dark:invert-0"
      />
      <h1 className="text-2xl font-semibold text-foreground">
        {t('auto.components.Landing.6ca6ff404e', 'ORCA')}
      </h1>
    </div>
  )
}

export function LandingShortcut(props: {
  shortcut: ShortcutKeyComboDetails
  onFill?: boolean
}): React.JSX.Element | null {
  if (props.shortcut.keys.length === 0) {
    return null
  }
  return (
    <ShortcutKeyCombo
      className="ml-auto"
      size="compact"
      onFill={props.onFill}
      keys={props.shortcut.keys}
      doubleTap={props.shortcut.doubleTap}
    />
  )
}
