import type { Award } from '../game/awards'
import type { Strings } from '../i18n/strings'
import { Avatar } from './Avatar'

/** Fun awards for the round (results screen). */
export function AwardsCard({ awards, name, t }: { awards: Award[]; name: (id: string) => string; t: Strings }) {
  if (awards.length === 0) return null
  const label = {
    detective: [t.awardDetective, t.awardDetectiveWhy],
    firstShot: [t.awardFirstShot, () => t.awardFirstShotWhy],
    wronged: [t.awardWronged, t.awardWrongedWhy],
    hidden: [t.awardHidden, t.awardHiddenWhy],
  } as const
  return (
    <section className="card awards">
      <h2>{t.awardsTitle}</h2>
      <ul>
        {awards.map((a) => {
          const [title, why] = label[a.id]
          return (
            <li key={a.id}>
              <strong className="award-title">{title}</strong>
              <span className="award-who">
                {a.players.map((id) => (
                  <span key={id} className="award-player">
                    <Avatar name={name(id)} size="sm" /> {name(id)}
                  </span>
                ))}
              </span>
              <span className="muted small">{why(a.count)}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
