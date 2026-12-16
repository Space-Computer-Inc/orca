import { pairedRuntimeConnectionFromOffer } from '../../../../shared/remote-runtime/pairing/paired-runtime-connection'
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react'
import { Cable, Loader2, ShieldAlert, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useSystemPrefersDark } from '@/hooks/theme/use-system-prefers-dark'
import { cn } from '@/lib/class-names'
import logo from '../../../../../resources/logo.svg'
import {
  clearStoredWebRuntimeEnvironment,
  createStoredWebRuntimeEnvironment,
  isMixedContentWebSocket,
  readStoredWebRuntimeEnvironment,
  saveStoredWebRuntimeEnvironment
} from './web-runtime-environment'
import { parseWebPairingInput } from './web-pairing'
import { WebRuntimeClient } from '../runtime/client/web-runtime-client'
import type { RuntimeStatus } from '../../../../shared/remote-runtime/session-graph/runtime-session-contracts'
import { useTranslate } from '@/i18n/use-translate'
import { readWebDeviceKeySupport } from '../runtime/security/web-device-key-support'
import { webSessionPairingGuidance } from './web-pairing-security-guidance'

type WebConnectProps = {
  initialPairingInput: string | null
  /** The link points at a different server than the saved one; wait for the user to connect. */
  confirmReplacingSavedServer?: boolean
  onConnected: () => void
}

export default function WebConnect({
  initialPairingInput,
  confirmReplacingSavedServer = false,
  onConnected
}: WebConnectProps): React.JSX.Element {
  const t = useTranslate()
  const dark = useSystemPrefersDark()
  const existingEnvironment = readStoredWebRuntimeEnvironment()
  const [name, setName] = useState(
    (!confirmReplacingSavedServer && existingEnvironment?.name) || 'Orca Server'
  )
  const [pairingCode, setPairingCode] = useState(initialPairingInput ?? '')
  const [error, setError] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const parsedOffer = useMemo(() => parseWebPairingInput(pairingCode), [pairingCode])
  const autoConnectAttempted = useRef(false)
  const sessionGuidance = webSessionPairingGuidance(readWebDeviceKeySupport(), t)
  const replacedEnvironment = confirmReplacingSavedServer ? existingEnvironment : null

  const connect = async (): Promise<void> => {
    setError(null)
    if (!parsedOffer) {
      setError(
        t(
          'auto.web.WebConnect.invalidPairingInput',
          'Enter a valid Orca pairing URL or pairing code.'
        )
      )
      return
    }
    if (parsedOffer.scope === 'mobile') {
      setError(
        t(
          'auto.web.WebConnect.mobileScopeRejected',
          'This QR code grants limited (mobile) access. To use the full web app, open the browser access link from Settings → Runtime Environments → Share this Orca server → New Link.'
        )
      )
      return
    }
    if (isMixedContentWebSocket(parsedOffer.endpoint)) {
      setError(
        t(
          'auto.web.WebConnect.mixedContentWebSocket',
          'This HTTPS page cannot connect to a plain ws:// Orca server. Open the web client over HTTP or pair with a wss:// endpoint.'
        )
      )
      return
    }
    setConnecting(true)
    const environment = createStoredWebRuntimeEnvironment({
      name,
      offer: parsedOffer,
      previousEnvironment: existingEnvironment
    })
    const client = new WebRuntimeClient(pairedRuntimeConnectionFromOffer(parsedOffer))
    try {
      const response = await client.call('status.get', undefined, { timeoutMs: 15_000 })
      if (!response.ok) {
        throw new Error(response.error.message)
      }
      // Why: older pairing offers may not carry scope metadata. The server
      // stamps it onto status.get so those links still fail before app entry.
      if ((response.result as RuntimeStatus | null)?.deviceScope === 'mobile') {
        setError(
          t(
            'auto.web.WebConnect.mobileScopeRejected',
            'This QR code grants limited (mobile) access. To use the full web app, open the browser access link from Settings → Runtime Environments → Share this Orca server → New Link.'
          )
        )
        return
      }
      saveStoredWebRuntimeEnvironment({
        ...environment,
        runtimeId: response._meta.runtimeId,
        lastUsedAt: Date.now()
      })
      onConnected()
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      client.close()
      setConnecting(false)
    }
  }

  // Why: a deep-linked offer that reaches this screen either has mobile scope
  // or unknown legacy scope; run the same connect path to reject/probe it.
  const autoConnect = useEffectEvent(() => void connect())
  useEffect(() => {
    if (
      autoConnectAttempted.current ||
      confirmReplacingSavedServer ||
      !initialPairingInput ||
      !parsedOffer
    ) {
      return
    }
    autoConnectAttempted.current = true
    autoConnect()
  }, [confirmReplacingSavedServer, initialPairingInput, parsedOffer])

  const clear = (): void => {
    clearStoredWebRuntimeEnvironment()
    setPairingCode('')
    setError(null)
  }

  return (
    <div
      className={cn(
        'scrollbar-sleek flex h-dvh flex-col overflow-y-auto bg-background px-5 py-8 text-foreground',
        dark && 'dark'
      )}
    >
      <div className="m-auto flex w-full max-w-sm flex-col gap-5">
        <div className="flex flex-col items-center text-center">
          <img src={logo} alt="" className="mb-4 w-12 invert dark:invert-0" />
          <h1 className="text-xl font-semibold">
            {t('auto.web.WebConnect.e3bcd082ac', 'Connect to Orca')}
          </h1>
          <p className="mt-1.5 max-w-xs text-[13px] leading-5 text-muted-foreground">
            {t(
              'auto.web.WebConnect.3affe7de3a',
              'Paste a pairing URL from an Orca server that this browser can reach.'
            )}
          </p>
        </div>

        <div className="grid gap-2">
          <Label variant="dialog-field" htmlFor="web-runtime-name">
            {t('auto.web.WebConnect.cb4d287238', 'Server name')}
          </Label>
          <Input
            id="web-runtime-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="off"
          />
        </div>

        <div className="grid gap-2">
          <Label variant="dialog-field" htmlFor="web-runtime-pairing-code">
            {t('auto.web.WebConnect.7a566540de', 'Pairing URL or code')}
          </Label>
          <Input
            id="web-runtime-pairing-code"
            value={pairingCode}
            onChange={(event) => setPairingCode(event.target.value)}
            placeholder={t('auto.web.WebConnect.27393856e4', 'orca://pair?code=...')}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {replacedEnvironment && (
          <div className="flex items-start gap-2 rounded-md border border-border bg-muted px-3 py-2 text-xs leading-5 text-foreground">
            <ShieldAlert size={15} className="mt-0.5 shrink-0" aria-hidden />
            <p className="min-w-0 break-words">
              {t(
                'auto.web.WebConnect.replaceSavedServer',
                'This link connects to a different server than "{{name}}" ({{endpoint}}). Connect only if you trust the endpoint below.',
                {
                  name: replacedEnvironment.name,
                  endpoint: replacedEnvironment.endpoints[0]?.endpoint ?? ''
                }
              )}
            </p>
          </div>
        )}

        {sessionGuidance && (
          <div className="rounded-md border border-border bg-muted px-3 py-2 text-xs leading-5 text-muted-foreground">
            {sessionGuidance}
          </div>
        )}

        {parsedOffer && (
          <div className="rounded-md border border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
            {t('auto.web.WebConnect.4a4c017be1', 'Endpoint:')}{' '}
            <span className="break-all font-mono text-foreground">{parsedOffer.endpoint}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="break-words rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-[13px] text-destructive"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            onClick={() => void connect()}
            disabled={connecting || !parsedOffer}
          >
            {connecting ? (
              <Loader2 size={15} className="animate-spin motion-reduce:animate-none" aria-hidden />
            ) : (
              <Cable size={15} aria-hidden />
            )}
            {t('auto.web.WebConnect.b411ec0069', 'Connect')}
          </Button>
          {replacedEnvironment ? (
            <Button type="button" variant="ghost" onClick={onConnected}>
              {t('auto.web.WebConnect.keepSavedServer', 'Keep saved server')}
            </Button>
          ) : existingEnvironment ? (
            <Button type="button" variant="ghost-muted" size="sm" onClick={clear}>
              <Trash2 size={15} aria-hidden />
              {t('auto.web.WebConnect.2cf9e5a294', 'Clear saved server')}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
