import { useEffect, useState, type Dispatch } from 'react'
import { remainingMs } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

function format(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function Discuss({ state, round, dispatch }: Props) {
  const [now, setNow] = useState(() => Date.now())
  const running = round.endsAt !== null
  const { lang, minutes } = state.settings
  const t = STRINGS[lang]

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [running])

  const untimed = round.untimed === true
  const left = remainingMs(round, running ? now : 0)
  const timeUp = !untimed && left === 0

  useEffect(() => {
    if (timeUp && running) navigator.vibrate?.([300, 100, 300])
  }, [timeUp, running])

  const firstAsker = state.players.find((p) => p.id === round.firstAskerId)

  let timerClass = ''
  if (timeUp) timerClass = 'done'
  else if (left < 60_000) timerClass = 'low'

  let timerLabel = t.resume
  if (running) timerLabel = t.pause
  else if (left === minutes * 60_000) timerLabel = t.startTimer

  return (
    <div className="screen">
      <section className="card center">
        {untimed ? (
          <>
            <p className="timer" aria-hidden>∞</p>
            <p className="muted">{t.noTimeLimit}</p>
          </>
        ) : (
          <p className={`timer ${timerClass}`} aria-live="polite">
            {timeUp ? t.timeUp : format(left)}
          </p>
        )}
        {!untimed && !timeUp && (
          <button
            className={running ? '' : 'primary'}
            onClick={() => dispatch({ type: running ? 'pauseTimer' : 'startTimer', now: Date.now() })}
          >
            {timerLabel}
          </button>
        )}
        {firstAsker && (
          <p className="muted">
            <strong>{firstAsker.name}</strong> {t.asksFirst}
          </p>
        )}
      </section>

      <section className="card">
        <p className="muted">{t.discussTip}</p>
      </section>

      <button
        className="primary big danger"
        onClick={() => dispatch({ type: 'goToVote', now: Date.now() })}
      >
        {timeUp ? t.voteNow : t.voteEarly}
      </button>
    </div>
  )
}
