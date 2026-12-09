import { useEffect } from 'react'
import { useGame } from './game/useGame'
import { STRINGS } from './i18n/strings'
import { Discuss } from './screens/Discuss'
import { Guess } from './screens/Guess'
import { Results } from './screens/Results'
import { Reveal } from './screens/Reveal'
import { Setup } from './screens/Setup'
import { Vote } from './screens/Vote'

export default function App() {
  const [state, dispatch, syncStatus] = useGame()
  const { phase, round } = state
  const { lang } = state.settings
  const t = STRINGS[lang]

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
    screen = <Vote state={state} dispatch={dispatch} />
  } else if (phase === 'guess') {
    screen = <Guess state={state} round={round} dispatch={dispatch} />
  } else {
    screen = <Results state={state} round={round} dispatch={dispatch} />
  }

  return (
    <main className="app">
      {phase !== 'setup' && phase !== 'results' && round && (
        <button className="quit" onClick={quit} aria-label={t.endRound}>
          ✕
        </button>
      )}
      {screen}
    </main>
  )
}
