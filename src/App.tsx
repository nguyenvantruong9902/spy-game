import { useEffect, useMemo, useState } from 'react'
import { PlayerNames } from './components/playerNames'
import { useGame } from './game/useGame'
import { STRINGS } from './i18n/strings'
import { JoinRoom } from './online/JoinRoom'
import { OnlineGame } from './online/OnlineGame'
import { loadSession, saveSession, takeLinkedRoom, type Session } from './online/session'
import { Discuss } from './screens/Discuss'
import { Out } from './screens/Out'
import { Results } from './screens/Results'
import { Reveal } from './screens/Reveal'
import { Setup } from './screens/Setup'
import { Vote } from './screens/Vote'

/** What this phone is showing: the one-phone game, the create/join form, or an online room. */
type Mode = { kind: 'local' } | { kind: 'entry'; create: boolean; code?: string } | { kind: 'online'; session: Session }

function initialMode(): Mode {
  const linked = takeLinkedRoom()
  const saved = loadSession()
  if (linked && saved?.code !== linked) return { kind: 'entry', create: false, code: linked }
  return saved ? { kind: 'online', session: saved } : { kind: 'local' }
}

export default function App() {
  const [mode, setMode] = useState<Mode>(initialMode)
  const [state, dispatch, syncStatus] = useGame()
  const { phase, round } = state
  const { lang } = state.settings
  const t = STRINGS[lang]
  const names = useMemo(() => state.players.map((p) => p.name), [state.players])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = STRINGS[lang].appTitle
  }, [lang])

  function quit() {
    if (confirm(t.quitConfirm)) {
      dispatch({ type: 'backToSetup' })
    }
  }

  if (mode.kind === 'entry') {
    return (
      <main className="app">
        <JoinRoom
          t={t}
          create={mode.create}
          code={mode.code}
          onBack={() => setMode({ kind: 'local' })}
          onJoin={(joined) => {
            // A new room skips the words this phone has already played (its own list, as offline).
            const session = joined.create ? { ...joined, words: state.settings.roomCode } : joined
            saveSession(session)
            setMode({ kind: 'online', session })
          }}
        />
      </main>
    )
  }
  if (mode.kind === 'online') {
    return (
      <main className="app">
        <OnlineGame key={mode.session.code} session={mode.session} lang={lang} onExit={() => setMode({ kind: 'local' })} />
      </main>
    )
  }

  let screen
  if (phase === 'setup' || !round) {
    screen = (
      <Setup
        state={state}
        dispatch={dispatch}
        syncStatus={syncStatus}
        onOnline={(create) => setMode({ kind: 'entry', create })}
      />
    )
  } else if (phase === 'reveal') {
    screen = <Reveal state={state} round={round} dispatch={dispatch} />
  } else if (phase === 'discuss') {
    screen = <Discuss state={state} round={round} dispatch={dispatch} />
  } else if (phase === 'vote') {
    screen = <Vote state={state} round={round} dispatch={dispatch} />
  } else if (phase === 'out') {
    screen = <Out state={state} round={round} dispatch={dispatch} />
  } else {
    screen = <Results state={state} round={round} dispatch={dispatch} />
  }

  // Where the group is in the round: words → describe → vote (the voted-out screen counts as voting).
  const steps = [
    { id: 'reveal', label: t.stepReveal },
    { id: 'discuss', label: t.stepDiscuss },
    { id: 'vote', label: t.stepVote },
  ]
  const current = phase === 'out' ? 'vote' : phase
  const inRound = phase !== 'setup' && phase !== 'results' && round

  return (
    <PlayerNames.Provider value={names}>
    <main className="app">
      {inRound && (
        <nav className="topbar">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.id} className={s.id === current ? 'current' : ''} aria-current={s.id === current ? 'step' : undefined}>
                {s.label}
              </li>
            ))}
          </ol>
          <button className="quit" onClick={quit} aria-label={t.endRound}>
            ✕
          </button>
        </nav>
      )}
      {screen}
    </main>
    </PlayerNames.Provider>
  )
}
