import { useEffect, useMemo } from 'react'
import { PlayerNames } from './components/playerNames'
import { useGame } from './game/useGame'
import { STRINGS } from './i18n/strings'
import { Discuss } from './screens/Discuss'
import { Out } from './screens/Out'
import { Results } from './screens/Results'
import { Reveal } from './screens/Reveal'
import { Setup } from './screens/Setup'
import { Vote } from './screens/Vote'

export default function App() {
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

  let screen
  if (phase === 'setup' || !round) {
    screen = <Setup state={state} dispatch={dispatch} syncStatus={syncStatus} />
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
