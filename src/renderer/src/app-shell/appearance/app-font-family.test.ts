import { describe, expect, it } from 'vitest'
import { buildAppFontFamily } from './app-font-family'

describe('buildAppFontFamily', () => {
  it('leaves a keyword bare and lists each fallback the setting does not name', () => {
    expect(buildAppFontFamily('')).toBe(
      '-apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", sans-serif'
    )
    expect(buildAppFontFamily('segoe ui')).toBe(
      '"segoe ui", -apple-system, BlinkMacSystemFont, system-ui, sans-serif'
    )
    expect(buildAppFontFamily('Geist')).toBe(
      '"Geist", -apple-system, BlinkMacSystemFont, system-ui, "Segoe UI", sans-serif'
    )
  })
})
