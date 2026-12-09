import { useState, type Dispatch } from 'react'
import { wordName } from '../data/packs'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

export function Guess({ state, round, dispatch }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const { lang } = state.settings
  const t = STRINGS[lang]
  const spyName = state.players.find((p) => p.id === round.accusedId)?.name ?? '?'
  const name = (id: string) => wordName(round.packId, id, lang)

  return (
    <div className="screen">
      <header className="title">
        <span className="logo" aria-hidden>🎯</span>
        <h1>{t.wasSpy(spyName)}</h1>
        <p className="muted">{t.lastChance(spyName, name(round.spyWord))}</p>
      </header>

      <ul className="word-grid pick">
        {round.candidates.map((id) => (
          <li key={id}>
            <button
              className={`vote ${selected === id ? 'active' : ''}`}
              onClick={() => setSelected(id)}
              aria-pressed={selected === id}
            >
              {name(id)}
            </button>
          </li>
        ))}
      </ul>

      <button
        className="primary big"
        disabled={!selected}
        onClick={() => selected && dispatch({ type: 'guess', word: selected })}
      >
        {t.finalAnswer(selected ? name(selected) : '…')}
      </button>
    </div>
  )
}
