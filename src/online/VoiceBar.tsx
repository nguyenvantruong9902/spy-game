import { Avatar } from '../components/Avatar'
import type { Strings } from '../i18n/strings'
import type { View } from './protocol'
import type { VoiceChat, VoiceUi } from './voiceChat'

interface Props {
  view: View
  t: Strings
  chat: VoiceChat
  ui: VoiceUi
}

/** Top bar mic button: join voice, then mute / unmute. */
export function VoiceButton({ view, t, chat, ui }: Props) {
  const others = view.voice.filter((v) => v.id !== view.you).length
  if (!ui.on) {
    return (
      <button
        className="voice-btn"
        onClick={() => void chat.join()}
        disabled={ui.joining}
        aria-label={t.voiceJoin}
        title={t.voiceJoin}
      >
        {ui.joining ? '⏳' : '🎙️'}
        {others > 0 && <span className="voice-count">{others}</span>}
      </button>
    )
  }
  if (ui.listenOnly) {
    return (
      <button className="voice-btn on listen" disabled aria-label={t.voiceListenOnly} title={t.voiceListenOnly}>
        🎧
      </button>
    )
  }
  return (
    <button
      className={`voice-btn on ${ui.muted ? 'muted' : ''}`}
      onClick={() => chat.setMuted(!ui.muted)}
      aria-pressed={!ui.muted}
      aria-label={ui.muted ? t.unmute : t.mute}
      title={ui.muted ? t.unmute : t.mute}
    >
      {ui.muted ? '🔇' : '🎤'}
    </button>
  )
}

/** Under the top bar while in voice: who is in, who is talking; tap someone to mute them here. */
export function VoiceBar({ view, t, chat, ui }: Props) {
  const error = ui.error && { insecure: t.micNeedsHttps, denied: t.micDenied, failed: t.micFailed }[ui.error]
  if (!ui.on) return error ? <p className="voice-error">{error}</p> : null
  const name = (id: string) => view.players.find((p) => p.id === id)?.name ?? '?'
  const others = view.voice.filter((v) => v.id !== view.you)
  const failed = others.filter((v) => ui.peerStates[v.id] === 'failed').map((v) => name(v.id))
  const connecting = others.some((v) => ui.peerStates[v.id] === 'connecting')

  return (
    <section className="voice-bar" aria-label={t.voiceTitle}>
      {ui.needsTap && (
        <button className="voice-unlock" onClick={() => chat.unlockAudio()}>
          {t.tapForSound}
        </button>
      )}
      {ui.listenOnly && <p className="voice-note">{t.voiceListenOnly}</p>}
      <ul>
        {view.voice.map((v) => {
          const me = v.id === view.you
          const off = ui.mutedPeers.includes(v.id)
          const state = me ? 'connected' : (ui.peerStates[v.id] ?? 'connecting')
          const status = state === 'failed' ? ` · ${t.voiceFailedShort}` : state === 'connecting' ? ` · ${t.voiceConnecting}` : ''
          const label = (me ? t.you : off ? t.unmutePerson(name(v.id)) : t.mutePerson(name(v.id))) + status
          return (
            <li key={v.id}>
              <button
                className={`voice-member ${ui.speaking.includes(v.id) ? 'talking' : ''} ${off ? 'off' : ''} ${state}`}
                onClick={() => !me && chat.togglePeer(v.id)}
                disabled={me}
                aria-label={label}
                title={label}
              >
                <Avatar name={name(v.id)} size="sm" />
                <span className="voice-name">{me ? t.you : name(v.id)}</span>
                {v.muted && <span aria-hidden>🔇</span>}
                {off && <span aria-hidden>🔕</span>}
                {state === 'connecting' && <span className="voice-wait" aria-hidden>⏳</span>}
                {state === 'failed' && <span aria-hidden>⚠️</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {failed.length > 0 ? (
        <p className="voice-problem">{t.voiceFailed(failed.join(', '))}</p>
      ) : (
        connecting && <p className="voice-note muted">{t.voiceConnectingNote}</p>
      )}
      <button className="link voice-leave" onClick={() => chat.leave()}>
        {t.voiceLeave}
      </button>
    </section>
  )
}
