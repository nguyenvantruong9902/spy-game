import type { Dispatch } from 'react'
import { canDealNewWords } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  dispatch: Dispatch<Action>
}

/** Before any vote: someone already knows the words, so cancel the round and deal new ones. */
export function NewWordsButton({ state, dispatch }: Props) {
  if (!canDealNewWords(state.phase, state.round)) return null
  const t = STRINGS[state.settings.lang]
  return (
    <button className="link" onClick={() => confirm(t.newWordsConfirm) && dispatch({ type: 'newWords' })}>
      {t.newWords}
    </button>
  )
}
