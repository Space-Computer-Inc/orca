import { ChevronDown } from 'lucide-react-native'
import { useState, type ReactNode } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { NavBarSubtitleText } from '../../components/nav-bar/NavBar'
import { StatusDot } from '../../components/feedback/StatusDot'
import { PickerModal, type PickerOption } from '../../components/sheets/PickerModal'
import { pressedStyle, spacing, type } from '../../theme/mobile-theme'
import { useMobileColors } from '../../theme/use-mobile-color-scheme'
import type { ConnectionState } from '../../transport/connection/connection-state'

/** The computer a Home tab shows, named under its title; `choose` is absent with nothing to choose from. */
export type HomeTabComputer = {
  label: string
  /** The shown computer's connection, as its dot; none for every computer at once. */
  state: ConnectionState | null
  choose: (() => void) | null
  accessibilityLabel: string
}

/** The tab's computer and the sheet that picks another; one option leaves it a plain label. */
export function useHomeTabComputer(props: {
  label: string
  state: ConnectionState | null
  pickerTitle: string
  options: PickerOption[]
  selected: string
  onPick: (value: string) => void
  /** "{{desktop}}, choose another computer" */
  chooseLabel: string
}): { computer: HomeTabComputer; picker: ReactNode } {
  const [open, setOpen] = useState(false)
  const choosable = props.options.length > 1
  return {
    computer: {
      label: props.label,
      state: props.state,
      choose: choosable ? () => setOpen(true) : null,
      accessibilityLabel: choosable ? props.chooseLabel : props.label
    },
    picker: choosable ? (
      <PickerModal
        visible={open}
        title={props.pickerTitle}
        options={props.options}
        selected={props.selected}
        onSelect={props.onPick}
        onClose={() => setOpen(false)}
      />
    ) : null
  }
}

const TITLE_HEIGHT = type.homeTabTitle.lineHeight + spacing.xxs

/** The page title's line under a tab's name, as a computer page's status line: dot, name, and a chevron to choose. */
export function MobileHomeTabComputerLine(props: { computer: HomeTabComputer }) {
  const colors = useMobileColors()
  const content = (
    <>
      {props.computer.state ? <StatusDot state={props.computer.state} /> : null}
      <NavBarSubtitleText>{props.computer.label}</NavBarSubtitleText>
      {props.computer.choose ? <ChevronDown size={12} color={colors.textMuted} /> : null}
    </>
  )
  if (!props.computer.choose) {
    return <View style={styles.line}>{content}</View>
  }
  return (
    <Pressable
      onPress={props.computer.choose}
      accessibilityRole="button"
      accessibilityLabel={props.computer.accessibilityLabel}
      style={({ pressed }) => [styles.line, styles.target, pressed && pressedStyle]}
    >
      {content}
    </Pressable>
  )
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: spacing.xsm, minWidth: 0 },
  target: { minHeight: 44, paddingTop: TITLE_HEIGHT, marginTop: -TITLE_HEIGHT }
})
