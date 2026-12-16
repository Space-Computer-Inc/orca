import { cn } from '@/lib/class-names'
import type React from 'react'
import { ChevronRight } from 'lucide-react'

export function SettingsNavigationRow({
  icon,
  title,
  description,
  path,
  wrapPath,
  value,
  onClick
}: {
  icon?: React.ReactNode
  title: string
  description?: string
  path?: string
  wrapPath?: boolean
  value?: string
  onClick: () => void
}): React.JSX.Element {
  return (
    <button
      type="button"
      data-settings-row=""
      data-settings-row-hover=""
      onClick={onClick}
      // The ::after bleeds over the card's px-5 inset as the hit area, fill and focus ring, so the
      // edges stay clickable, the card's rounded clip shapes them, and the divider stays inset.
      className="@container/nav-row group relative isolate flex w-full items-center gap-3 py-3 text-left outline-none after:absolute after:-inset-x-5 after:-top-px after:bottom-0 after:-z-10 hover:after:bg-accent focus-visible:after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"
    >
      {icon ? (
        <span
          aria-hidden
          className="flex size-4 shrink-0 items-center justify-center text-muted-foreground group-hover:text-accent-foreground"
        >
          {icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col gap-1 @xs/nav-row:flex-row @xs/nav-row:items-center @xs/nav-row:gap-4">
        <span className="min-w-0 flex-1">
          <span className="block wrap-anywhere text-sm font-medium text-foreground">{title}</span>
          {path ? (
            <span
              className={cn(
                'mt-0.5 block font-mono text-xs text-muted-foreground',
                wrapPath ? 'wrap-anywhere' : 'truncate'
              )}
              title={path}
            >
              {path}
            </span>
          ) : null}
          {description ? (
            <span className="mt-0.5 block wrap-anywhere text-settings-detail text-muted-foreground">
              {description}
            </span>
          ) : null}
        </span>
        {value ? (
          <span
            className="wrap-anywhere text-settings-detail text-muted-foreground @xs/nav-row:max-w-[45%] @xs/nav-row:truncate"
            title={value}
          >
            {value}
          </span>
        ) : null}
      </span>
      <ChevronRight
        aria-hidden
        className="size-3.5 shrink-0 text-muted-foreground group-hover:text-accent-foreground"
      />
    </button>
  )
}
