import { Suspense } from 'react'
import { defineFixture } from '@/component-fixtures/component-fixture'
import { stubBots } from '@/component-fixtures/fixture-bots'
import { ConfirmationDialogProvider } from '@/components/dismiss/confirmation/confirmation-dialog'
import { useFloatingWorkspacePanel } from '@/components/floating-terminal/workspace/use-floating-workspace-panel'
import { NewWorkspaceComposerModal } from '@/components/new-workspace/composer/new-workspace-composer-modal-preload'
import { WorktreeJumpPalette } from '@/components/worktree-jump/worktree-jump-palette-preload'
import { makeWorktree } from '@/store/slices/worktrees/worktree.test-fixture'
import { useAppStore } from '@/store'
import { useAppStoreKey } from '@/store/use-app-store-keys'
import { useAppChromeLayout } from './chrome/use-app-chrome-layout'
import { AppWorkspaceShell } from './AppWorkspaceShell'
import { AddRepoDialog } from './root-surfaces/app-root-lazy-surfaces'

function Home(): React.JSX.Element {
  const layout = useAppChromeLayout()
  const floatingWorkspace = useFloatingWorkspacePanel()
  const modal = useAppStoreKey('activeModal')
  return (
    <ConfirmationDialogProvider>
      <div className="app-layout">
        <Suspense>
          <AppWorkspaceShell layout={layout} floatingWorkspace={floatingWorkspace} />
        </Suspense>
        <Suspense>
          {modal === 'worktree-palette' && <WorktreeJumpPalette />}
          {modal === 'add-repo' && <AddRepoDialog />}
          {modal === 'new-workspace-composer' && <NewWorkspaceComposerModal />}
        </Suspense>
      </div>
    </ConfirmationDialogProvider>
  )
}

function homeFixture(names: string[]) {
  const repo = {
    id: 'preview',
    path: '/projects/orca',
    displayName: 'Orca',
    badgeColor: '',
    addedAt: 1
  }
  const workspaces = names.map((name, index) => {
    const path = index === 0 ? repo.path : `/projects/${name}`
    return makeWorktree({
      id: `${repo.id}::${path}`,
      repoId: repo.id,
      displayName: name,
      path,
      branch: `refs/heads/${name}`,
      isMainWorktree: index === 0,
      lastActivityAt: Date.now() - (index + 1) * 600000
    })
  })
  return defineFixture({
    store: {
      activeView: 'terminal',
      sidebarOpen: true,
      rightSidebarOpen: false,
      startupWorktreeRefreshCompleted: true,
      refreshPreflightStatus: async () => {},
      repos: names.length ? [repo] : [],
      worktreesByRepo: { [repo.id]: workspaces },
      showSleepingWorkspaces: true
    },
    setup: () => {
      stubBots([])
      useAppStore.setState((state) =>
        state.settings ? { settings: { ...state.settings, experimentalAppRail: false } } : {}
      )
    },
    async interact(frame) {
      const deadline = performance.now() + 15000
      while (
        !frame.querySelector('h1') ||
        (names.length && !frame.querySelector('[data-worktree-card-surface]'))
      ) {
        if (performance.now() >= deadline) {
          throw new Error('Workspace home did not finish rendering')
        }
        await new Promise(requestAnimationFrame)
      }
    },
    render: () => (
      <div className="-m-4">
        <Home />
      </div>
    )
  })
}

export const empty = homeFixture([])
export const projects = homeFixture(['main', 'editor-tabs', 'search-index', 'mobile-sync'])
