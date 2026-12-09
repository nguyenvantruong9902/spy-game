import { useState, type Dispatch } from 'react'
import { Avatar } from '../components/Avatar'
import { useElapsed } from '../components/useElapsed'
import { VoteReveal } from '../components/VoteReveal'
import { alivePlayers, spiesLeft, topVoted, totalVotes } from '../game/engine'
import { nextVoter, type Action } from '../game/reducer'
import { hashSeed, seededShuffle } from '../game/reveal'
import type { GameState, Player, Round } from '../game/types'
import { STRINGS } from '../i18n/strings'
import { useRevealOf } from './revealOf'

interface Props {
  state: GameState
  round: Round
  dispatch: Dispatch<Action>
}

export function Vote(props: Props) {
  return props.state.settings.voteMode === 'quick' ? <QuickVote {...props} /> : <SecretVote {...props} />
}

/** One phone counts everyone's votes: tap a name to add a vote, − to take one back. */
function QuickVote({ state, round, dispatch }: Props) {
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
          onClick={() => dispatch({ type: 'vote', votes, now: Date.now() })}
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

/**
 * The phone goes round in speaking order and each player votes alone. Once everyone has,
 * the count plays as a show; a tie shows a face-off, then everyone votes again.
 */
function SecretVote({ state, round, dispatch }: Props) {
  const t = STRINGS[state.settings.lang]
  const show = useRevealOf(round)
  const elapsed = useElapsed(show?.start ?? null, show?.duration ?? 0)
  const name = (id: string) => state.players.find((p) => p.id === id)?.name ?? '?'
  if (show && elapsed !== null) {
    return <VoteReveal show={show.show} elapsed={elapsed} name={name} outIsSpy={false} t={t} />
  }
  const voter = nextVoter(state.players, round)
  if (!voter) return null
  // Fresh (hidden) for every voter, and again for every new count.
  const key = `${voter.id}:${round.ballots?.length ?? 0}:${round.eliminations.length}`
  return <SecretBallot key={key} state={state} round={round} dispatch={dispatch} voter={voter} />
}

function SecretBallot({ state, round, dispatch, voter }: Props & { voter: Player }) {
  const t = STRINGS[state.settings.lang]
  const [stage, setStage] = useState<'pass' | 'pick' | 'confirm'>('pass')
  const [pick, setPick] = useState<Player | null>(null)
  const [restartArmed, setRestartArmed] = useState(false)
  const votes = round.votes ?? {}
  const alive = alivePlayers(state.players, round)
  const order = round.speakOrder.flatMap((id) => alive.filter((p) => p.id === id))
  const voted = order.filter((p) => p.id in votes)
  const previous = voted.at(-1)
  const last = voted.length === order.length - 1
  // A different order per voter, so where a name sits on screen gives nothing away.
  const seed = hashSeed(`${voter.id}:${round.ballots?.length ?? 0}:${round.eliminations.length}`)
  const candidates = seededShuffle(
    alive.filter((p) => p.id !== voter.id),
    seed,
  )
  const tie = !previous && round.reveal?.tie ? round.reveal.tie : null
  const names = (ids: string[]) => ids.map((id) => alive.find((p) => p.id === id)?.name ?? '?').join(', ')

  const progress = (
    <div className="progress-dots" aria-label={t.votesCast(voted.length, order.length)}>
      {order.map((p) => (
        <span key={p.id} className={p.id in votes ? 'done' : p.id === voter.id ? 'now' : ''} />
      ))}
    </div>
  )

  if (stage === 'pick') {
    return (
      <div className="screen">
        {progress}
        <header className="title compact">
          <h1>{t.ballotPrompt(voter.name)}</h1>
          <p className="muted">{t.ballotNote}</p>
        </header>
        <ul className="tally ballot-pick">
          {candidates.map((p) => (
            <li key={p.id}>
              <button
                className="tally-add"
                onClick={() => {
                  setPick(p)
                  setStage('confirm')
                }}
              >
                <Avatar name={p.name} size="sm" />
                <span className="player-name">{p.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button className="link" onClick={() => setStage('pass')}>
            {t.hideBallot}
          </button>
        </div>
      </div>
    )
  }

  if (stage === 'confirm' && pick) {
    return (
      <div className="screen">
        {progress}
        <div className="stage">
          <Avatar name={pick.name} size="lg" />
          <h1 className="pass-name">{t.voteFor(pick.name)}</h1>
          {last && <p className="muted">{t.lastVote}</p>}
        </div>
        <div className="actions">
          <button
            className="primary big danger"
            onClick={() => dispatch({ type: 'castVote', voter: voter.id, target: pick.id, now: Date.now() })}
          >
            {t.voteSure}
          </button>
          <button onClick={() => setStage('pick')}>{t.votePickAgain}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="screen">
      {progress}
      <div className="stage">
        {previous && <p className="hint ready center">{t.votedPass(previous.name)}</p>}
        {tie && <p className="hint warn center">{t.tieRevote(names(tie))}</p>}
        <Avatar name={voter.name} size="lg" />
        <p className="pass-to">{t.passTo}</p>
        <h1 className="pass-name">{voter.name}</h1>
        <p className="muted">{t.secretNoPeek}</p>
      </div>
      <div className="actions">
        <button className="primary big" onClick={() => setStage('pick')}>
          {t.voteAs(voter.name)}
        </button>
        {voted.length > 0 && (
          <button
            className="link"
            onClick={() => {
              if (restartArmed) dispatch({ type: 'restartVotes' })
              else setRestartArmed(true)
            }}
          >
            {restartArmed ? t.restartVotesSure : t.restartVotes}
          </button>
        )}
        <button className="link" onClick={() => dispatch({ type: 'backToDiscussion' })}>
          {t.backToDiscuss}
        </button>
      </div>
    </div>
  )
}
