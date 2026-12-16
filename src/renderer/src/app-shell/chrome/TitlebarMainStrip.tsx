import { Minimize2, Search } from 'lucide-react'
import { useTranslate } from '@/i18n/use-translate'
import { Button } from '@/components/ui/button'
import { ShortcutKeyCombo } from '@/components/ui/ShortcutKeyCombo'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { WorktreeJumpPalette } from '@/components/worktree-jump/worktree-jump-palette-preload'
import { TOGGLE_TERMINAL_PANE_EXPAND_EVENT } from '@/constants/terminal'
import { cn } from '@/lib/class-names'
import { useShortcutKeyDetails } from '@/lib/keyboard/useShortcutLabel'
import { appStoreActions } from '@/store/actions'
import { ActivityTitlebarControls } from '../../components/activity/ActivityTitlebarControls'
import { useAppStore } from '../../store/index'
import { RightSidebarToggle } from './RightSidebarToggle'
import { selectActiveTerminalChromeState } from './active-terminal-chrome-selector'
import { hasCustomTitleBar } from './app-window-chrome'
import type { AppChromeLayout } from './use-app-chrome-layout'

function TitlebarSearch(): React.JSX.Element {
  const t = useTranslate()
  const shortcut = useShortcutKeyDetails('worktree.palette')
  return (
    <div className="@container flex min-w-0 flex-1 justify-center px-4">
      <Button
        type="button"
        variant="titlebar-search"
        size="toolbar"
        className="hidden h-6 w-full max-w-sm justify-start @min-[12rem]:flex"
        onClick={() => appStoreActions.openModal('worktree-palette')}
        onPointerEnter={WorktreeJumpPalette.preload}
        onFocus={WorktreeJumpPalette.preload}
      >
        <Search className="size-3.5" />
        <span className="truncate">
          {t('auto.components.WorktreeJumpPalette.4ee378034d', 'Jump to...')}
        </span>
        {shortcut.keys.length > 0 && (
          <ShortcutKeyCombo
            className="ml-auto"
            keys={shortcut.keys}
            doubleTap={shortcut.doubleTap}
            size="compact"
          />
        )}
      </Button>
    </div>
  )
}

export function TitlebarMainStrip(props: { layout: AppChromeLayout }): React.JSX.Element {
  const t = useTranslate()
  const layout = props.layout
  const showSearch =
    layout.listHiddenByRailPage || layout.activeView === 'settings' || layout.activeView === 'space'
  function handleToggleExpand(): void {
    const { effectiveActiveTabId } = selectActiveTerminalChromeState(useAppStore.getState())
    if (!effectiveActiveTabId) {
      return
    }
    window.dispatchEvent(
      new CustomEvent(TOGGLE_TERMINAL_PANE_EXPAND_EVENT, {
        detail: { tabId: effectiveActiveTabId }
      })
    )
  }

  return (
    <>
      {layout.activeView === 'activity' ? (
        <ActivityTitlebarControls />
      ) : layout.creationLayoutActive ? null : (
        <>
          <div
            id="titlebar-tabs"
            className={cn(
              'flex min-w-0 flex-1 self-stretch',
              !layout.workspaceChromeActive && 'invisible pointer-events-none',
              showSearch && 'hidden'
            )}
          />
          {showSearch && <TitlebarSearch />}
        </>
      )}
      {layout.showTitlebarExpandButton && (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              className="titlebar-icon-button"
              onClick={handleToggleExpand}
              aria-label={t('auto.App.c1cf0b0e4a', 'Collapse pane')}
              disabled={!layout.activeTabCanExpand}
            >
              <Minimize2 size={14} />
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" sideOffset={6}>
            {t('auto.App.c1cf0b0e4a', 'Collapse pane')}
          </TooltipContent>
        </Tooltip>
      )}
      {/* The open sidebar already renders its close button. */}
      {layout.showRightSidebarControls && !layout.rightSidebarOpen ? <RightSidebarToggle /> : null}
      {/* Reserve the custom window-controls overlay’s width. */}
      {hasCustomTitleBar && <div className="window-controls-titlebar-spacer" />}
    </>
  )
}
