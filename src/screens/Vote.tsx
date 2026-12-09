import { useState, type Dispatch } from 'react'
import { Avatar } from '../components/Avatar'
import { alivePlayers, spiesLeft, topVoted, totalVotes } from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

/** One phone counts everyone's votes: tap a name to add a vote, − to take one back. */
export function Vote({ state, round, dispatch }: Props) {
  const [votes, setVotes] = useState<Record<string, number>>({})
  const t = STRINGS[state.settings.lang]
  // Players voted out earlier in the round neither vote nor can be voted for.
  const players = alivePlayers(state.players, round)
  const multipleSpies = round.spyIds.length > 1
  const spies = spiesLeft(state.players, round)

  const cast = totalVotes(votes)
  const allCast = cast >= players.length
  const leaders = topVoted(votes)
  const name = (id: string) => players.find((p) => p.id === id)?.name ?? '?'
  const count = (id: string) => votes[id] ?? 0

  const change = (id: string, delta: number) =>
    setVotes((v) => ({ ...v, [id]: Math.max(0, (v[id] ?? 0) + delta) }))

  const tie = allCast && leaders.length > 1
  // Removing someone needs every vote in and a single leader.
  const canRemove = allCast && leaders.length === 1

  let status = t.noVotesYet
  if (tie) status = t.tieVote(leaders.map(name).join(', '))
  else if (cast > 0) status = t.votesCast(cast, players.length)

  let action = t.votesLeft(players.length - cast)
  if (canRemove) action = t.eliminate(name(leaders[0]), count(leaders[0]))
  else if (tie) action = t.whoIsSpy

  return (
    <div className="screen">
      <header className="title compact">
        <h1>{t.whoIsSpy}</h1>
        <p className="muted">
          {t.voteHint}
          {multipleSpies && t.spiesLeft(spies)}
        </p>
      </header>

      <div className="vote-progress" aria-hidden>
        <span style={{ width: `${(cast / players.length) * 100}%` }} />
      </div>

      <ul className="tally">
        {players.map((p) => {
          const n = count(p.id)
          const leading = leaders.length === 1 && leaders[0] === p.id
          return (
            <li key={p.id} className={leading ? 'leading' : ''}>
              <button
                className="tally-add"
                onClick={() => change(p.id, 1)}
                disabled={allCast}
                aria-label={t.addVote(p.name)}
              >
                <Avatar name={p.name} size="sm" />
                <span className="player-name">{p.name}</span>
                <span className="tally-count">{n}</span>
              </button>
              <button
                className="tally-minus"
                onClick={() => change(p.id, -1)}
                disabled={n === 0}
                aria-label={t.removeVote(p.name)}
              >
                −
              </button>
            </li>
          )
        })}
      </ul>

      <p className={`center ${tie ? 'hint warn' : 'muted'}`} aria-live="polite">
        {status}
        {cast > 0 && (
          <>
            {' · '}
            <button className="link inline" onClick={() => setVotes({})}>
              {t.clearVotes}
            </button>
          </>
        )}
      </p>

      <div className="actions">
        <button
          className="primary big danger"
          disabled={!canRemove}
          onClick={() => dispatch({ type: 'vote', votes })}
        >
          {action}
        </button>
        <button className="link" onClick={() => dispatch({ type: 'backToDiscussion' })}>
          {t.backToDiscuss}
        </button>
      </div>
    </div>
  )
}
