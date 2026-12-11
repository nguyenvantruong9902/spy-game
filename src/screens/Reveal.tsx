import { useState, type Dispatch } from 'react'
import { Avatar } from '../components/Avatar'
import { wordName } from '../data/packs'
import { isSpy } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { NewWordsButton } from './NewWordsButton'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

export function Reveal({ state, round, dispatch }: Props) {
  const player = state.players[round.revealIndex]
  // Remount per player (and when new words are dealt) so the card always starts hidden.
  return <RevealCard key={`${round.packId}/${round.word}/${player.id}`} state={state} round={round} dispatch={dispatch} />
}

function RevealCard({ state, round, dispatch }: Props) {
  const [shown, setShown] = useState(false)
  const { lang } = state.settings
  const t = STRINGS[lang]
  const { players } = state
  const player = players[round.revealIndex]
  const last = round.revealIndex === players.length - 1
  const next = players[round.revealIndex + 1]
  // Spies get a near-meaning word and a card that looks exactly like everyone else's.
  const word = isSpy(round, player.id) ? round.spyWord : round.word

  return (
    <div className="screen">
      <div className="progress-dots" aria-label={t.playerOf(round.revealIndex + 1, players.length)}>
        {players.map((p, i) => (
          <span key={p.id} className={i < round.revealIndex ? 'done' : i === round.revealIndex ? 'now' : ''} />
        ))}
      </div>

      <div className="stage">
        {!shown ? (
          <>
            <Avatar name={player.name} size="lg" />
            <p className="pass-to">{t.passTo}</p>
            <h1 className="pass-name">{player.name}</h1>
            <p className="muted">{t.noPeeking}</p>
          </>
        ) : (
          <div className="role-card">
            <p className="small">{t.yourWordIs}</p>
            <h2>{wordName(round.packId, word, lang)}</h2>
            <p className="small muted">{t.wordTip}</p>
          </div>
        )}
      </div>

      <div className="actions">
        {!shown ? (
          <button className="primary big" onClick={() => setShown(true)}>
            {t.reveal(player.name)}
          </button>
        ) : (
          <button className="primary big" onClick={() => dispatch({ type: 'nextReveal' })}>
            {last ? t.hideLast : t.hidePass(next.name)}
          </button>
        )}
        <NewWordsButton state={state} dispatch={dispatch} />
      </div>
    </div>
  )
}
