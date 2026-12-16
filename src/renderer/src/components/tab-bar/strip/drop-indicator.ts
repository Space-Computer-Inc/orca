import { cn } from '@/lib/class-names'

export type DropIndicator = 'left' | 'right' | null

export function getDropIndicatorClasses(dropIndicator: DropIndicator): string {
  if (dropIndicator === 'left') {
    return 'before:pointer-events-none before:absolute before:inset-y-0 before:left-[calc(-1*(var(--tab-strip-gap)/2_+_2px))] before:z-20 before:w-0.5 before:rounded-full before:bg-tab-active-foreground'
  }
  if (dropIndicator === 'right') {
    return 'after:pointer-events-none after:absolute after:inset-y-0 after:right-[calc(-1*(var(--tab-strip-gap)/2_+_2px))] after:z-20 after:w-0.5 after:rounded-full after:bg-tab-active-foreground'
  }
  return ''
}

// Keep pills no-drag so the gaps above and below them inside the header strip remain window-draggable.
export function getTabRootStateClasses(isActive: boolean): string {
  return cn(
    '[-webkit-app-region:no-drag] rounded-md border focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring forced-colors:focus-visible:outline-2 forced-colors:focus-visible:-outline-offset-2 forced-colors:focus-visible:outline-[Highlight]',
    isActive
      ? 'border-strip-border bg-pill-active-bg text-tab-active-foreground [[data-unfocused-split-group]_&]:border-transparent [[data-unfocused-split-group]_&]:bg-pill-active-bg-unfocused-group [[data-unfocused-split-group]_&]:text-pill-active-fg-unfocused-group forced-colors:border-[Highlight] forced-colors:outline-2 forced-colors:-outline-offset-2 forced-colors:outline-[Highlight]'
      : 'border-transparent bg-pill-bg text-tab-inactive-foreground hover:bg-pill-hover-bg hover:text-tab-active-foreground focus-visible:text-tab-active-foreground'
  )
}

export function getTabItemClasses(isActive: boolean, dropIndicator: DropIndicator = null): string {
  return cn(
    'group relative flex h-pill w-full cursor-pointer items-center px-2 text-xs select-none',
    getTabRootStateClasses(isActive),
    getDropIndicatorClasses(dropIndicator)
  )
}

export function getTabActionClasses(visible: boolean): string {
  return cn(
    'flex size-4 shrink-0 items-center justify-center rounded-sm hover:bg-current/10 focus-visible:bg-current/10 focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-ring [&>svg]:opacity-75 hover:[&>svg]:opacity-100 focus-visible:[&>svg]:opacity-100 forced-colors:[&>svg]:opacity-100',
    !visible &&
      'pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 focus-visible:pointer-events-auto focus-visible:opacity-100'
  )
}
