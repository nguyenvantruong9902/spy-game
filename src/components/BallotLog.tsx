import type { Ballot } from '../game/types'
import type { Strings } from '../i18n/strings'

interface Props {
  /** One list per count, in order (ties included). */
  ballots: readonly (readonly Ballot[])[]
  spyIds: readonly string[]
  name: (id: string) => string
  t: Strings
}

/** "Who voted for whom", shown once the round is over. */
export function BallotLog({ ballots, spyIds, name, t }: Props) {
  if (ballots.length === 0) return null
  return (
    <section className="card ballot-log">
      <h2>{t.ballotLogTitle}</h2>
      {ballots.map((count, i) => (
        <div key={i}>
          <p className="small muted">{t.ballotRound(i + 1)}</p>
          <ul>
            {count.map((b) => (
              <li key={b.voter}>
                {name(b.voter)} <span aria-hidden>→</span> <strong>{name(b.target)}</strong>
                {spyIds.includes(b.target) && ' 🕶️'}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
