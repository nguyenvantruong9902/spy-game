import { useState, type Dispatch } from 'react'
import type { Action } from '../game/reducer'
import type { GameState } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  dispatch: Dispatch<Action>
}

export function Vote({ state, dispatch }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const t = STRINGS[state.settings.lang]
  const spyCount = state.round?.spyIds.length ?? 1

  return (
    <div className="screen">
      <header className="title">
        <h1>{t.whoIsSpy}</h1>
        <p className="muted">
          {t.voteHint}
          {spyCount > 1 && t.multiSpy(spyCount)}
        </p>
      </header>

      <ul className="vote-list">
        {state.players.map((p) => (
          <li key={p.id}>
            <button
              className={`vote ${selected === p.id ? 'active' : ''}`}
              onClick={() => setSelected(p.id)}
              aria-pressed={selected === p.id}
            >
              {p.name}
            </button>
          </li>
        ))}
      </ul>

      <button
        className="primary big danger"
        disabled={!selected}
        onClick={() => selected && dispatch({ type: 'accuse', playerId: selected })}
      >
        {t.accuse(state.players.find((p) => p.id === selected)?.name ?? '…')}
      </button>
      <button className="link" onClick={() => dispatch({ type: 'backToDiscussion' })}>
        {t.backToDiscuss}
      </button>
    </div>
  )
}
