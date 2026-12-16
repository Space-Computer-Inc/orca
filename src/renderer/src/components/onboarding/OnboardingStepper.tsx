import { useState } from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useTranslate } from '@/i18n/use-translate'
import { cn } from '@/lib/class-names'
import { stepTooltipLabels } from './onboarding-step-copy'
import type { STEPS } from './use-onboarding-flow-types'

type OnboardingStepperProps = {
  /** The reachable steps, with each one's index in STEPS. */
  progressSteps: readonly { step: (typeof STEPS)[number]; index: number }[]
  stepIndex: number
  progressStepIndex: number
  /** The treatment's Chat or Terminal page: bars only, with no tooltips or count. */
  bare: boolean
  onJump: (stepIndex: number) => void
}

/** The onboarding progress bars; each one jumps to its step. */
export function OnboardingStepper(props: OnboardingStepperProps): React.JSX.Element {
  const t = useTranslate()
  // Controlled, so a bare bar's tooltip never opens and never points aria-describedby at missing content.
  const [openStepId, setOpenStepId] = useState<string | null>(null)
  return (
    <>
      {props.progressSteps.map(({ step, index: realStepIndex }, progressIdx) => {
        const isActive = realStepIndex === props.stepIndex
        const isDone = realStepIndex < props.stepIndex
        const stepTooltipLabel = stepTooltipLabels[step.id].value
        // One shape on every page: swapping in a bare button would remount the focused bar.
        return (
          <Tooltip
            key={step.id}
            open={!props.bare && openStepId === step.id}
            onOpenChange={(open) =>
              setOpenStepId((current) => (open ? step.id : current === step.id ? null : current))
            }
          >
            <TooltipTrigger asChild>
              <button
                type="button"
                className="group flex h-6 w-7 min-w-0 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={t(
                  'auto.components.onboarding.OnboardingFlow.adaa0aa627',
                  'Go to onboarding step {{value0}}: {{value1}}',
                  { value0: progressIdx + 1, value1: stepTooltipLabel }
                )}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => props.onJump(realStepIndex)}
              >
                <span
                  className={cn(
                    'h-1 w-full rounded-full transition-colors',
                    isActive
                      ? 'bg-foreground'
                      : isDone
                        ? 'bg-muted-foreground/70 group-hover:bg-foreground/80'
                        : 'bg-muted-foreground/25 group-hover:bg-muted-foreground/50'
                  )}
                />
              </button>
            </TooltipTrigger>
            {props.bare ? null : (
              <TooltipContent side="top" sideOffset={4} style={{ zIndex: 110 }}>
                {stepTooltipLabel}
              </TooltipContent>
            )}
          </Tooltip>
        )
      })}
      {!props.bare && (
        <span className="ml-1.5 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {t('auto.components.onboarding.OnboardingFlow.stepOfTotal', '{{current}} of {{total}}', {
            current: props.progressStepIndex + 1,
            total: props.progressSteps.length
          })}
        </span>
      )}
    </>
  )
}
