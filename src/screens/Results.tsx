import type { Dispatch } from 'react'
import { wordName } from '../data/packs'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

export function Results({ state, round, dispatch }: Props) {
  const { lang } = state.settings
  const t = STRINGS[lang]
  const name = (id: string | null) => state.players.find((p) => p.id === id)?.name ?? '?'
  const spyNames = round.spyIds.map(name).join(' & ')
  const spiesWon = round.winner === 'spies'
  const accused = name(round.accusedId)

  let reason = t.spyMissed(accused, wordName(round.packId, round.spyGuess ?? '', lang))
  if (round.reason === 'wrong-accusation') reason = t.wrongAccusation(accused)
  else if (round.reason === 'spy-guessed') reason = t.spyGuessed(accused)

  const ranking = [...state.players].sort((a, b) => b.score - a.score)

  return (
    <div className="screen">
      <header className={`banner ${spiesWon ? 'spy' : 'agent'}`}>
        <span className="logo" aria-hidden>{spiesWon ? '🕶️' : '🛡️'}</span>
        <h1>{spiesWon ? t.spiesWin : t.agentsWin}</h1>
        <p>{reason}</p>
      </header>

      <section className="card">
        <p>
          {t.agentsWord} <strong>{wordName(round.packId, round.word, lang)}</strong>
        </p>
        <p>
          {t.spiesWord} <strong>{wordName(round.packId, round.spyWord, lang)}</strong>
        </p>
        <p>
          {round.spyIds.length > 1 ? t.spiesLabel : t.spy} <strong>{spyNames}</strong>
        </p>
      </section>

      <section className="card">
        <h2>{t.scoreboard}</h2>
        <ol className="scoreboard">
          {ranking.map((p) => (
            <li key={p.id} className={round.spyIds.includes(p.id) ? 'was-spy' : ''}>
              <span>{p.name}</span>
              <span className="score">{p.score}</span>
            </li>
          ))}
        </ol>
      </section>

      <button className="primary big" onClick={() => dispatch({ type: 'startRound' })}>
        {t.nextRound}
      </button>
      <button className="link" onClick={() => dispatch({ type: 'backToSetup' })}>
        {t.changeSetup}
      </button>
    </div>
  )
}
