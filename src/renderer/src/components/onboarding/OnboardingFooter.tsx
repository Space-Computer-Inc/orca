import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ShortcutKeyCombo } from '@/components/ui/ShortcutKeyCombo'
import { useTranslate } from '@/i18n/use-translate'

type OnboardingFooterProps = {
  shouldShowSetUpLater: boolean
  busyLabel: string | null
  onSetUpLater: () => void
  stepIndex: number
  onBack: () => void
  showPrimary: boolean
  primaryBusy: boolean
  primaryLabel: string
  shortcutModifierLabel: string
  onPrimary: () => void
}

export function OnboardingFooter(props: OnboardingFooterProps): React.JSX.Element {
  const t = useTranslate()
  const disabled = Boolean(props.busyLabel)
  return (
    <footer className="mt-4 flex shrink-0 flex-wrap items-center gap-2 border-t border-border pt-4 [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:pt-2">
      {props.shouldShowSetUpLater && (
        <Button
          type="button"
          variant="ghost-muted"
          size="sm"
          className="-ml-3"
          disabled={disabled}
          onClick={props.onSetUpLater}
        >
          {t('auto.components.onboarding.OnboardingFooter.111d3f8d92', 'Set up later')}
        </Button>
      )}
      <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2">
        {props.stepIndex > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            onClick={props.onBack}
          >
            <ChevronLeft aria-hidden />
            {t('auto.components.onboarding.OnboardingFooter.ba58547306', 'Back')}
          </Button>
        )}
        {props.showPrimary && (
          <Button
            type="button"
            className="h-auto min-h-9 max-w-full"
            aria-busy={props.primaryBusy}
            disabled={disabled}
            onClick={props.onPrimary}
          >
            {props.primaryBusy ? <LoadingSpinner className="size-4" /> : null}
            <span className="whitespace-normal wrap-anywhere">{props.primaryLabel}</span>
            <ShortcutKeyCombo
              keys={[props.shortcutModifierLabel, '↵']}
              onFill
              size="compact"
              separatorClassName="mx-0.5"
            />
          </Button>
        )}
      </div>
    </footer>
  )
}
