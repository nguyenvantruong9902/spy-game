import type { Dispatch } from 'react'
import { Avatar } from '../components/Avatar'
import { alivePlayers, isSpy, spiesLeft } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

/** Someone was voted out and nobody has won yet: show their role, then discuss again. */
export function Out({ state, round, dispatch }: Props) {
  const t = STRINGS[state.settings.lang]
  const last = round.eliminations.at(-1)
  const name = state.players.find((p) => p.id === last?.id)?.name ?? '?'
  const spy = last !== undefined && isSpy(round, last.id)
  const alive = alivePlayers(state.players, round)

  return (
    <div className="screen">
      <header className={`banner ${spy ? 'spy' : 'agent'}`}>
        <Avatar name={name} size="lg" />
        <h1>{t.isOut(name)}</h1>
        {last && <p className="muted">{t.votesShort(last.votes)}</p>}
        <p className="role-line">{spy ? t.wasSpy(name) : t.wasAgent(name)}</p>
      </header>

      <section className="card">
        <p className="center">{t.playersLeft(alive.length, spiesLeft(state.players, round))}</p>
        <ul className="chips">
          {alive.map((p) => (
            <li key={p.id}>
              <Avatar name={p.name} size="sm" />
              {p.name}
            </li>
          ))}
        </ul>
      </section>

      <div className="actions">
        <button className="primary big" onClick={() => dispatch({ type: 'continueRound' })}>
          {t.keepPlaying}
        </button>
      </div>
    </div>
  )
}
