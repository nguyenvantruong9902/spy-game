import type { Dispatch } from 'react'
import { AwardsCard } from '../components/AwardsCard'
import { Avatar } from '../components/Avatar'
import { BallotLog } from '../components/BallotLog'
import { useElapsed } from '../components/useElapsed'
import { VoteReveal } from '../components/VoteReveal'
import { roundAwards } from '../game/awards'
import { tallyOf } from '../game/reveal'
import { wordName } from '../data/packs'
import { POINTS } from '../game/engine'
import type { Action } from '../game/reducer'
import { useRevealOf } from './revealOf'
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
  const name = (id: string) => state.players.find((p) => p.id === id)?.name ?? '?'
  const spiesWon = round.winner === 'spies'
  const reason = round.reason === 'spies-caught' ? t.spiesCaught : t.spiesOutnumber
  const ranking = [...state.players].sort((a, b) => b.score - a.score)
  /** Points each player got this round (scores are already added). */
  const gained = (id: string) => {
    const spy = round.spyIds.includes(id)
    if (spiesWon) return spy ? POINTS.spyWin : 0
    return spy ? 0 : POINTS.agentWin
  }
  const show = useRevealOf(round)
  const elapsed = useElapsed(show?.start ?? null, show?.duration ?? 0)
  if (show && elapsed !== null) {
    const outIsSpy = round.spyIds.includes(show.show.outId ?? '')
    return <VoteReveal show={show.show} elapsed={elapsed} name={name} outIsSpy={outIsSpy} t={t} />
  }
  // Secret votes know who voted for whom (ties too); quick votes only the counts.
  const ballots = round.ballots ?? []
  const awards = roundAwards({
    spyIds: round.spyIds,
    dealt: round.speakOrder,
    ballots,
    tallies:
      ballots.length > 0
        ? ballots.map((count) => Object.fromEntries(tallyOf(count.map((b) => b.target))))
        : round.eliminations.flatMap((e) => (e.tally ? [e.tally] : [])),
  })

  return (
    <div className="screen">
      <header className={`banner ${spiesWon ? 'spy' : 'agent'}`}>
        <span className="logo" aria-hidden>{spiesWon ? '😼' : '🎉'}</span>
        <h1>{spiesWon ? t.spiesWin : t.agentsWin}</h1>
        <p>{reason}</p>
      </header>

      <section className="word-tiles">
        <div className="tile agent">
          <span className="small">{t.agentsWord}</span>
          <strong>{wordName(round.packId, round.word, lang)}</strong>
        </div>
        <div className="tile spy">
          <span className="small">{t.spiesWord}</span>
          <strong>{wordName(round.packId, round.spyWord, lang)}</strong>
          <span className="small">
            🕶️ {round.spyIds.map(name).join(', ')}
          </span>
        </div>
      </section>

      {round.eliminations.length > 0 && (
        <section className="card">
          <h2>{t.votedOut}</h2>
          <ol className="rank-list">
            {round.eliminations.map((e, i) => (
              <li key={e.id}>
                <span className="rank">{i + 1}</span>
                <Avatar name={name(e.id)} size="sm" />
                <span className="player-name">
                  {name(e.id)} {round.spyIds.includes(e.id) ? '🕶️' : '🙂'}
                </span>
                <span className="score">{t.votesShort(e.votes)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <AwardsCard awards={awards} name={name} t={t} />

      <BallotLog ballots={ballots} spyIds={round.spyIds} name={name} t={t} />

      <section className="card">
        <h2>{t.scoreboard}</h2>
        <ol className="rank-list">
          {ranking.map((p, i) => {
            const plus = gained(p.id)
            return (
              <li key={p.id}>
                <span className="rank">{i + 1}</span>
                <Avatar name={p.name} size="sm" />
                <span className="player-name">
                  {p.name} {round.spyIds.includes(p.id) && '🕶️'}
                </span>
                {plus > 0 && <span className="plus">+{plus}</span>}
                <span className="score big-score">{p.score}</span>
              </li>
            )
          })}
        </ol>
      </section>

      <div className="actions">
        <button className="primary big" onClick={() => dispatch({ type: 'startRound' })}>
          {t.nextRound}
        </button>
        <button className="link" onClick={() => dispatch({ type: 'backToSetup' })}>
          {t.changeSetup}
        </button>
      </div>
    </div>
  )
}
