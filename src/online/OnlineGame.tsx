import { useMemo } from 'react'
import { PlayerNames } from '../components/playerNames'
import type { Lang } from '../game/types'
import { STRINGS } from '../i18n/strings'
import { DiscussScreen, LobbyScreen, OutPopup, ResultsScreen, RevealScreen, VoteScreen } from './screens'
import { saveSession, type Session } from './session'
import { useRoom, type FatalError } from './useRoom'

interface Props {
  session: Session
  lang: Lang
  /** Back to the start screen (after leaving, or when the room can't be joined). */
  onExit: () => void
}

/** One online room on this phone: connection, top bar, and the screen for the current phase. */
export function OnlineGame({ session, lang, onExit }: Props) {
  const t = STRINGS[lang]
  const { view, connection, fatal, offset, send } = useRoom(session)
  const names = useMemo(() => view?.players.map((p) => p.name) ?? [], [view?.players])

  function leave() {
    if (!confirm(t.leaveConfirm)) return
    send({ type: 'leave' })
    saveSession(null)
    onExit()
  }

  if (fatal) {
    const messages: Record<FatalError, string> = {
      'not-found': t.errNotFound,
      full: t.errFull,
      'name-taken': t.errNameTaken,
      'bad-name': t.errBadName,
      kicked: t.errKicked,
    }
    return (
      <div className="screen">
        <div className="stage">
          <span className="logo" aria-hidden>🙈</span>
          <h1>{messages[fatal]}</h1>
        </div>
        <div className="actions">
          <button
            className="primary big"
            onClick={() => {
              saveSession(null)
              onExit()
            }}
          >
            {t.back}
          </button>
        </div>
      </div>
    )
  }

  if (!view) {
    return (
      <div className="screen">
        <div className="stage">
          <span className="logo spin" aria-hidden>🕵️</span>
          <p className="muted">{t.connecting}</p>
          <p className="room-code big-code">{session.code}</p>
        </div>
        <div className="actions">
          <button
            className="link"
            onClick={() => {
              saveSession(null)
              onExit()
            }}
          >
            {t.back}
          </button>
        </div>
      </div>
    )
  }

  const props = { view, t, lang, send, offset }
  const { phase } = view
  const steps = [
    { id: 'reveal', label: t.stepReveal },
    { id: 'discuss', label: t.stepDiscuss },
    { id: 'vote', label: t.stepVote },
  ]
  const current = phase === 'out' ? 'vote' : phase
  const inRound = phase !== 'lobby' && phase !== 'results'
  const host = view.players.find((p) => p.id === view.hostId)
  const hostAway = !host || !host.online
  const locked = phase === 'out'

  let screen
  if (phase === 'lobby') screen = <LobbyScreen {...props} />
  else if (phase === 'reveal') screen = <RevealScreen {...props} />
  else if (phase === 'discuss') screen = <DiscussScreen {...props} />
  // Someone was voted out: the vote stays behind a popup until the host continues.
  else if (phase === 'vote' || phase === 'out') screen = <VoteScreen {...props} />
  else screen = <ResultsScreen {...props} />

  return (
    <PlayerNames.Provider value={names}>
      <div className="lockable" inert={locked}>
      <nav className="topbar">
        {inRound ? (
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.id} className={s.id === current ? 'current' : ''} aria-current={s.id === current ? 'step' : undefined}>
                {s.label}
              </li>
            ))}
          </ol>
        ) : (
          <span className="room-pill">
            🔑 <strong className="room-code">{view.code}</strong>
          </span>
        )}
        <button className="quit" onClick={leave} aria-label={t.leaveRoom} title={t.leaveRoom}>
          🚪
        </button>
      </nav>
      {connection !== 'open' && <p className="conn-banner">{t.reconnecting}</p>}
      {hostAway && view.hostId !== view.you && !locked && (
        <button className="claim-host" onClick={() => send({ type: 'claimHost' })}>
          {t.claimHost}
        </button>
      )}
      {screen}
      </div>
      {locked && <OutPopup {...props} hostAway={hostAway && view.hostId !== view.you} />}
    </PlayerNames.Provider>
  )
}
