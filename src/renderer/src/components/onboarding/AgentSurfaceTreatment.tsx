import { RadioGroup } from '@/components/ui/radio-group'
import { useTranslate } from '@/i18n/use-translate'
import { AgentSurfaceCard } from './AgentSurfaceCard'
import chatPreview from './assets/agent-surface-chat-dark.webp'
import terminalPreview from './assets/agent-surface-term-dark.webp'
import type { AgentSurface } from './use-onboarding-flow-types'

type AgentSurfaceTreatmentProps = {
  agentSurface: AgentSurface
  onSelect: (surface: AgentSurface) => void
  noChatAgentDetected: boolean
}

export function AgentSurfaceTreatment(props: AgentSurfaceTreatmentProps): React.JSX.Element {
  const t = useTranslate()
  const options = [
    {
      value: 'chat',
      preview: chatPreview,
      label: t('components.onboarding.agentSurface.chat.shortLabel', 'Chat'),
      description: t(
        'components.onboarding.agentSurface.chat.shortDescription',
        'Rendered messages and diffs'
      )
    },
    {
      value: 'terminal',
      preview: terminalPreview,
      label: t('components.onboarding.agentSurface.terminal.label', 'Terminal'),
      description: t(
        'components.onboarding.agentSurface.terminal.shortDescription',
        'Each agent’s own CLI'
      )
    }
  ] as const

  return (
    <div className="space-y-3">
      <RadioGroup
        layout="cards"
        value={props.agentSurface}
        onValueChange={(value) => {
          if (value === 'chat' || value === 'terminal') {
            props.onSelect(value)
          }
        }}
        aria-label={t('components.onboarding.flow.stepTooltip.agentSurface', 'Chat or Terminal')}
      >
        {options.map((option) => (
          <AgentSurfaceCard
            key={option.value}
            value={option.value}
            label={option.label}
            description={option.description}
            selected={option.value === props.agentSurface}
            onReselect={props.onSelect}
            badge={
              option.value === 'chat'
                ? t('components.onboarding.agentSurface.chat.recommended', 'Recommended')
                : undefined
            }
            preview={
              <img
                data-agent-surface-shot={option.value}
                src={option.preview}
                alt=""
                draggable={false}
                className="size-full object-cover object-top"
              />
            }
          />
        ))}
      </RadioGroup>
      {props.noChatAgentDetected && (
        <p className="text-xs text-status-warning-text">
          {t(
            'components.onboarding.agentSurface.chat.noneDetected',
            'None of your detected agents work in Chat UI.'
          )}
        </p>
      )}
    </div>
  )
}
