import type { ReactElement } from 'react'

// Render sections by their own keys, not filtered index, so query edits cannot remount surviving sections and lose drafts or repeat loads.
export function SettingsSectionStack(props: {
  sections: readonly (ReactElement | null)[]
}): ReactElement {
  return <div className="space-y-7">{props.sections.filter((section) => section !== null)}</div>
}
