import { useState, type Dispatch } from 'react'
import { wordName } from '../data/packs'
import { isSpy } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

export function Reveal({ state, round, dispatch }: Props) {
  const player = state.players[round.revealIndex]
  // Remount per player so the card always starts hidden.
  return <RevealCard key={player.id} state={state} round={round} dispatch={dispatch} />
}

function RevealCard({ state, round, dispatch }: Props) {
  const [shown, setShown] = useState(false)
  const { lang } = state.settings
  const t = STRINGS[lang]
  const player = state.players[round.revealIndex]
  const last = round.revealIndex === state.players.length - 1
  const next = state.players[round.revealIndex + 1]
  // Spies get a near-meaning word and a card that looks exactly like everyone else's.
  const word = isSpy(round, player.id) ? round.spyWord : round.word

  return (
    <div className="screen center">
      <p className="muted">{t.playerOf(round.revealIndex + 1, state.players.length)}</p>

      {!shown ? (
        <>
          <h1 className="pass-to">
            {t.passTo}
            <strong>{player.name}</strong>
          </h1>
          <p className="muted">{t.noPeeking}</p>
          <button className="primary big" onClick={() => setShown(true)}>
            {t.reveal(player.name)}
          </button>
        </>
      ) : (
        <>
          <div className="role-card">
            <span className="role-emoji" aria-hidden>🔑</span>
            <p className="small">{t.yourWordIs}</p>
            <h2>{wordName(round.packId, word, lang)}</h2>
            <p className="small">{t.wordTip}</p>
          </div>
          <button className="primary big" onClick={() => dispatch({ type: 'nextReveal' })}>
            {last ? t.hideLast : t.hidePass(next.name)}
          </button>
        </>
      )}
    </div>
  )
}
