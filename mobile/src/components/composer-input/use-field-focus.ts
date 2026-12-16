import { useState } from 'react'
import type { TextInputProps } from 'react-native'

type FocusHandlers = Pick<TextInputProps, 'onFocus' | 'onBlur'>

export function useFieldFocus(props: FocusHandlers) {
  const [focused, setFocused] = useState(false)
  const handlers: FocusHandlers = {
    onFocus(event) {
      setFocused(true)
      props.onFocus?.(event)
    },
    onBlur(event) {
      setFocused(false)
      props.onBlur?.(event)
    }
  }
  return { focused, handlers }
}
