import { OnboardingLanguageSwitcher } from './OnboardingLanguageSwitcher'
import { useOnboardingLanguageOffer } from './use-onboarding-language-offer'
import { useCallback, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/class-names'
import { isEditableTarget } from '@/lib/text-input/focus/editable-target'
import {
  getScreenSubmitModifierLabel,
  isScreenSubmitShortcut
} from '@/lib/keyboard/screen-submit-shortcut'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { OnboardingState } from '../../../../shared/onboarding/onboarding-state-types'
import { AgentStep } from './AgentStep'
import { ThemeStep } from './ThemeStep'
import { NotificationStep } from './NotificationStep'
import { IntegrationsStep } from './IntegrationsStep'
import { WindowsTerminalStep } from './WindowsTerminalStep'
import { useOnboardingFlow } from './use-onboarding-flow'
import { OnboardingSkipConfirmationDialog } from './OnboardingSkipConfirmationDialog'
import { OnboardingFooter } from './OnboardingFooter'
import { shouldRequestOnboardingSkipConfirmation } from './onboarding-dismiss-target'
import logo from '../../../../../resources/logo.svg'
import { useTranslate } from '@/i18n/use-translate'
import { addAppKeyListener, removeAppKeyListener } from '@/lib/keyboard/app-keyboard-router'
import { isImeOwnedKeyboardEvent } from '@/lib/text-input/ime/ime-composition-keyboard-event'
import { useScrollEdgeFades } from '@/lib/list-interaction/use-scroll-edge-fades'
import { AgentSurfaceStep } from './AgentSurfaceStep'
import { AgentSurfaceTreatment } from './AgentSurfaceTreatment'
import { OnboardingLanguageLoading } from './OnboardingLanguageLoading'
import { stepCopy } from './onboarding-step-copy'
import { OnboardingStepper } from './OnboardingStepper'

type OnboardingFlowProps = {
  onboarding: OnboardingState
  onOnboardingChange: (state: OnboardingState) => void
}

export default function OnboardingFlow(props: OnboardingFlowProps): React.JSX.Element {
  const t = useTranslate()
  const flow = useOnboardingFlow(props.onboarding, props.onOnboardingChange)
  const stepFades = useScrollEdgeFades<HTMLDivElement>()
  const continueShortcutModifierLabel = getScreenSubmitModifierLabel()
  const { currentStep, stepIndex, busyLabel } = flow
  const { canNavigate, waitingForSettings } = flow
  const showTreatment = flow.isTreatment && currentStep.id === 'agent_surface'
  const noChatAgentDetected =
    !flow.isDetectingAgents && flow.chatDetected !== null && flow.chatDetected.length === 0
  const copy =
    currentStep.id === 'agent' && flow.agentSurface === 'chat'
      ? stepCopy.agent_chat
      : stepCopy[currentStep.id]
  const shouldShowSetUpLater = currentStep.id !== 'notifications'
  const shouldShowFooterBusy = Boolean(busyLabel)
  const footerPrimaryLabel =
    busyLabel ??
    (currentStep.id === 'notifications' && !flow.hasSelectedWorkspace
      ? t('components.onboarding.flow.actions.addFirstProject', 'Add your first project')
      : t('components.onboarding.flow.actions.continue', 'Continue'))
  const languageOffer = useOnboardingLanguageOffer(props.onboarding.lastCompletedStep)
  const [languagePickerOpen, setLanguagePickerOpen] = useState(false)
  const [skipConfirmOpen, setSkipConfirmOpen] = useState(false)
  if (waitingForSettings && (skipConfirmOpen || languagePickerOpen)) {
    setSkipConfirmOpen(false)
    setLanguagePickerOpen(false)
  }
  const skipConfirmAdvancedViaRef = useRef<'button' | 'keyboard'>('button')
  const { next: flowNext, dismissOnboarding: flowDismissOnboarding } = flow

  const requestSkipConfirmation = useCallback(
    (advancedVia: 'button' | 'keyboard') => {
      if (!canNavigate() || busyLabel || skipConfirmOpen || languagePickerOpen) {
        return
      }
      skipConfirmAdvancedViaRef.current = advancedVia
      setSkipConfirmOpen(true)
    },
    [busyLabel, canNavigate, skipConfirmOpen, languagePickerOpen]
  )

  const confirmSkipOnboarding = useCallback(() => {
    const advancedVia = skipConfirmAdvancedViaRef.current
    setSkipConfirmOpen(false)
    void flowDismissOnboarding(advancedVia)
  }, [flowDismissOnboarding])

  // Depend on stable callbacks/step ID so the changing flow object cannot churn the key listener.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (!canNavigate() || languagePickerOpen || skipConfirmOpen) {
        return
      }
      // Do not submit while typing in clone URL or another editable field.
      if (isEditableTarget(event.target)) {
        return
      }
      // Continue uses the screen submit shortcut rather than configurable app-command bindings.
      if (!isScreenSubmitShortcut(event)) {
        return
      }
      event.preventDefault()
      void flowNext('keyboard')
    }
    addAppKeyListener('keydown', onKeyDown)
    return () => removeAppKeyListener('keydown', onKeyDown)
  }, [canNavigate, flowNext, languagePickerOpen, skipConfirmOpen])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (
        event.key !== 'Escape' ||
        isImeOwnedKeyboardEvent(event) ||
        skipConfirmOpen ||
        languagePickerOpen
      ) {
        return
      }
      event.preventDefault()
      requestSkipConfirmation('keyboard')
    }
    addAppKeyListener('keydown', onKeyDown)
    return () => removeAppKeyListener('keydown', onKeyDown)
  }, [requestSkipConfirmation, skipConfirmOpen, languagePickerOpen])

  if (waitingForSettings) {
    return <OnboardingLanguageLoading />
  }

  return (
    <TooltipProvider skipDelayDuration={0}>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-shell-frame/90 p-4 text-foreground"
        data-onboarding-overlay
        onPointerDown={(event) => {
          if (!shouldRequestOnboardingSkipConfirmation(event)) {
            return
          }
          requestSkipConfirmation('button')
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-8"
          style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
        />

        <section
          ref={flow.setLifecycleRootRef}
          role="dialog"
          aria-label={t('auto.components.onboarding.OnboardingFlow.277ba45540', 'Orca onboarding')}
          aria-modal="true"
          data-onboarding-modal
          data-agent-surface-treatment={showTreatment || undefined}
          className="@container/wizard relative flex h-full max-h-[42rem] min-h-0 w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-border bg-background shadow-floating"
        >
          <div className="scrollbar-sleek flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-5 @2xl/wizard:px-8 @2xl/wizard:py-6 [@media(max-height:560px)]:py-3">
            <header className="grid shrink-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 @2xl/wizard:grid-cols-[1fr_auto_1fr]">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <img
                  src={logo}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-auto shrink-0 invert dark:invert-0"
                />
                <span>{t('auto.components.onboarding.OnboardingFlow.a249f81538', 'Orca')}</span>
              </div>
              <div className="col-end-[-1] row-start-1 flex min-w-0 justify-end">
                <OnboardingLanguageSwitcher
                  offer={languageOffer}
                  open={languagePickerOpen}
                  onOpenChange={setLanguagePickerOpen}
                  muted
                />
              </div>
              <div className="col-span-full flex items-center gap-1.5 @2xl/wizard:col-span-1 @2xl/wizard:col-start-2 @2xl/wizard:row-start-1">
                <OnboardingStepper
                  progressSteps={flow.progressSteps}
                  stepIndex={stepIndex}
                  progressStepIndex={flow.progressStepIndex}
                  bare={showTreatment}
                  onJump={flow.jumpToStep}
                />
              </div>
            </header>

            <div className="mt-7 shrink-0 space-y-1.5 wrap-anywhere [@media(max-height:560px)]:mt-3">
              {stepIndex === 0 && !showTreatment && (
                <div className="text-xs font-medium text-muted-foreground">
                  {t('auto.components.onboarding.OnboardingFlow.1b5e182e9f', 'Welcome to Orca')}
                </div>
              )}
              <h1 className="text-xl leading-tight font-semibold text-balance @2xl/wizard:text-2xl">
                {copy.title}
              </h1>
              {showTreatment ? (
                <p className="text-sm text-muted-foreground">
                  {t('components.onboarding.theme.changeAnyTime', 'Change any time in Settings.')}
                </p>
              ) : copy.subtitle ? (
                <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
              ) : null}
            </div>

            <div
              ref={stepFades.ref}
              data-agent-surface-scroll={showTreatment || undefined}
              className={cn(
                'mt-5 -mx-1 min-h-32 flex-1 p-1 [@media(max-height:560px)]:mt-2',
                // Agent permissions stay outside the capped grid scroll; other steps use the outer scroller.
                currentStep.id === 'agent'
                  ? 'flex flex-col overflow-hidden'
                  : cn('scrollbar-sleek scroll-py-2 overflow-y-auto', stepFades.className)
              )}
            >
              {showTreatment ? (
                <AgentSurfaceTreatment
                  agentSurface={flow.agentSurface}
                  onSelect={flow.setAgentSurface}
                  noChatAgentDetected={noChatAgentDetected}
                />
              ) : currentStep.id === 'agent_surface' ? (
                <AgentSurfaceStep
                  agentSurface={flow.agentSurface}
                  onSelect={flow.setAgentSurface}
                  noChatAgentDetected={noChatAgentDetected}
                />
              ) : null}
              {currentStep.id === 'agent' && (
                <AgentStep
                  wizard
                  agentSurface={flow.agentSurface}
                  onAgentSurfaceChange={flow.setAgentSurface}
                  chatAgents={flow.chatAgents}
                  chatDetected={flow.chatDetected}
                  nativeChatProviders={flow.settings?.nativeChatProviders}
                  selectedAgent={flow.selectedAgent}
                  onSelect={flow.setSelectedAgent}
                  detectedSet={flow.detectedSet}
                  isDetecting={flow.isDetectingAgents}
                  yoloPermissions={flow.yoloPermissions}
                  onYoloPermissionsChange={flow.setYoloPermissions}
                />
              )}
              {currentStep.id === 'theme' && (
                <ThemeStep
                  theme={flow.theme}
                  onThemeChange={flow.setTheme}
                  settings={flow.settings}
                  updateSettings={flow.updateSettings}
                  lookBaseline={flow.themeLookBaseline}
                  onLookBaselineChange={flow.setThemeLookBaseline}
                />
              )}
              {currentStep.id === 'notifications' && (
                <NotificationStep
                  wizard
                  settings={flow.settings}
                  updateSettings={flow.updateSettings}
                />
              )}
              {currentStep.id === 'integrations' && <IntegrationsStep />}
              {currentStep.id === 'windows_terminal' && (
                <WindowsTerminalStep
                  settings={flow.settings}
                  updateSettings={flow.updateSettings}
                />
              )}
            </div>

            <OnboardingFooter
              shouldShowSetUpLater={shouldShowSetUpLater}
              busyLabel={busyLabel}
              onSetUpLater={() => void flow.setUpLater()}
              stepIndex={stepIndex}
              onBack={flow.back}
              showPrimary
              primaryBusy={shouldShowFooterBusy}
              primaryLabel={footerPrimaryLabel}
              shortcutModifierLabel={continueShortcutModifierLabel}
              onPrimary={() => void flow.next()}
            />
          </div>
        </section>
        <OnboardingSkipConfirmationDialog
          open={skipConfirmOpen}
          onOpenChange={setSkipConfirmOpen}
          onSkip={confirmSkipOnboarding}
        />
      </div>
    </TooltipProvider>
  )
}
