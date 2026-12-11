import { useEffect, useState, type Dispatch } from 'react'
import { Avatar } from '../components/Avatar'
import { alivePlayers, isSpy, remainingMs } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'
import { NewWordsButton } from './NewWordsButton'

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
  /** Players who already described their word in this discussion. */
  const [spoken, setSpoken] = useState<ReadonlySet<string>>(new Set())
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

  // Players voted out (or removed) are skipped.
  const alive = alivePlayers(state.players, round)
  const order = round.speakOrder
    .map((id) => alive.find((p) => p.id === id))
    .filter((p) => p !== undefined)
  const speaker = order.find((p) => !spoken.has(p.id))
  const allSpoken = order.length > 0 && !speaker
  const out = round.eliminations.map((e) => state.players.find((p) => p.id === e.id)).filter((p) => p !== undefined)

  function toggleSpoken(id: string) {
    setSpoken((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  let timerClass = ''
  if (timeUp) timerClass = 'done'
  else if (left < 60_000) timerClass = 'low'

  let timerLabel = t.resume
  if (running) timerLabel = t.pause
  else if (left === minutes * 60_000) timerLabel = t.startTimer

  return (
    <div className="screen">
      {!untimed && (
        <section className="card center">
          <p className={`timer ${timerClass}`} aria-live="polite">
            {timeUp ? t.timeUp : format(left)}
          </p>
          {!timeUp && (
            <button
              className={running ? '' : 'primary'}
              onClick={() => dispatch({ type: running ? 'pauseTimer' : 'startTimer', now: Date.now() })}
            >
              {timerLabel}
            </button>
          )}
        </section>
      )}

      <section className="card">
        <div className="row spread">
          <h2>{t.speakOrder}</h2>
          <button
            className="small-btn"
            onClick={() => {
              setSpoken(new Set())
              dispatch({ type: 'shuffleOrder' })
            }}
          >
            {t.reshuffle}
          </button>
        </div>
        <p className="hint top">
          {out.length > 0 && <strong>{t.discussRound(out.length + 1, order.length)} · </strong>}
          {t.discussTip}
        </p>
        <ol className="speak-order">
          {order.map((p, i) => {
            const done = spoken.has(p.id)
            const current = p.id === speaker?.id
            return (
              <li key={p.id}>
                <button
                  className={`speaker ${done ? 'done' : ''} ${current ? 'now' : ''}`}
                  onClick={() => toggleSpoken(p.id)}
                  aria-pressed={done}
                >
                  <span className="speaker-num">{done ? '✓' : i + 1}</span>
                  <Avatar name={p.name} size="sm" />
                  <span className="player-name">{p.name}</span>
                  {current && <span className="badge">{t.speaking}</span>}
                </button>
              </li>
            )
          })}
        </ol>
        {allSpoken && <p className="hint ready">{t.allSpoken}</p>}
      </section>

      {out.length > 0 && (
        <p className="out-line muted">
          {t.outSoFar}{' '}
          {out.map((p, i) => (
            <span key={p.id}>
              {i > 0 && ', '}
              <s>{p.name}</s> {isSpy(round, p.id) ? '🕶️' : '🙂'}
            </span>
          ))}
        </p>
      )}

      <div className="actions">
        <button
          className={`primary big danger ${allSpoken || timeUp ? 'glow' : ''}`}
          onClick={() => dispatch({ type: 'goToVote', now: Date.now() })}
        >
          {timeUp ? t.voteNow : t.voteEarly}
        </button>
        <NewWordsButton state={state} dispatch={dispatch} />
      </div>
    </div>
  )
}
