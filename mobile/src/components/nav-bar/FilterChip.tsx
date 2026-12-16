import type { ComponentType } from 'react'
import { Pressable, Text, View } from 'react-native'
import { ChevronDown } from 'lucide-react-native'
import { feedback, radii, spacing, type } from '../../theme/mobile-theme'
import { themedStyleSheet, useThemedStyles } from '../../theme/themed-styles'
import { useMobileColors } from '../../theme/use-mobile-color-scheme'

type IconProps = { size?: number; color?: string; strokeWidth?: number }

type FilterChipProps = {
  label: string
  onPress: () => void
  /** A filter is applied, or the chip is the picked option. */
  active?: boolean
  icon?: ComponentType<IconProps>
  /** Draws a chevron: the chip opens a menu or sheet. */
  menu?: boolean
  disabled?: boolean
  accessibilityLabel?: string
  /** 'answer': a row's answer at its own width; 'quiet': its quieter one, text alone. */
  variant?: 'filter' | 'answer' | 'quiet'
}

// Chips share a row's spare width when they fit; once the row scrolls they keep their own size.
export function FilterChip({
  label,
  onPress,
  active = false,
  icon: Icon,
  menu = false,
  disabled = false,
  accessibilityLabel,
  variant = 'filter'
}: FilterChipProps) {
  const colors = useMobileColors()
  const styles = useThemedStyles(stylesSheet)
  const color = active || variant === 'answer' ? colors.textPrimary : colors.textSecondary
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled, selected: active }}
      // Keep opacity on Pressable (collapsable={false}) so pressing never reparents children during Android Fabric screen pops.
      style={({ pressed }) => [
        styles.touch,
        variant !== 'filter' && styles.fit,
        pressed && styles.pressed,
        disabled && styles.disabled
      ]}
    >
      <View
        style={[
          styles.chip,
          Icon && styles.withIcon,
          menu && styles.withMenu,
          active && styles.active,
          variant === 'answer' && styles.answer,
          variant === 'quiet' && styles.quiet
        ]}
      >
        {Icon ? <Icon size={15} color={color} /> : null}
        <Text
          style={[styles.label, variant !== 'filter' && styles.wrap, { color }]}
          numberOfLines={variant === 'filter' ? 1 : undefined}
        >
          {label}
        </Text>
        {menu ? <ChevronDown size={14} color={colors.textMuted} /> : null}
      </View>
    </Pressable>
  )
}

const stylesSheet = themedStyleSheet((colors) => ({
  touch: {
    flexGrow: 1,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center'
  },
  // An answer is the decision itself: it wraps inside its row rather than running past it.
  fit: {
    flexGrow: 0,
    flexShrink: 1,
    maxWidth: '100%',
    paddingVertical: spacing.xsm
  },
  disabled: {
    opacity: feedback.disabledOpacity
  },
  chip: {
    minHeight: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radii.control,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  withIcon: {
    paddingLeft: spacing.sm
  },
  withMenu: {
    paddingRight: spacing.sm
  },
  active: {
    backgroundColor: colors.translucentFill
  },
  answer: {
    paddingVertical: spacing.xsm,
    backgroundColor: colors.translucentFill
  },
  quiet: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0
  },
  pressed: {
    opacity: feedback.pressedOpacity
  },
  wrap: {
    flexShrink: 1
  },
  label: type.buttonCompact
}))
