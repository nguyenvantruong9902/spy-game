import { useEffect, useState } from 'react'
import { revealStage, tallyOf, type RevealShow } from '../game/reveal'
import type { Strings } from '../i18n/strings'
import { Avatar } from './Avatar'
import { Confetti } from './Confetti'
import { setSoundEnabled, sfx, soundEnabled } from './sfx'

interface Props {
  show: RevealShow
  /** Milliseconds into the show. */
  elapsed: number
  name: (id: string) => string
  /** Whether the player voted out is a spy. */
  outIsSpy: boolean
  /** This phone's player (online), for a personal line when they're the one out. */
  you?: string
  t: Strings
}

/**
 * The vote result as a little show: counting → ballots flip one by one → spotlight →
 * "X is… 3 2 1" → spy or agent (or a tie face-off). Covers the screen until it ends.
 */
export function VoteReveal({ show, elapsed, name, outIsSpy, you, t }: Props) {
  const s = revealStage(show, elapsed)
  const { stage, flipped } = s
  const n = s.stage === 'countdown' ? s.n : 0
  const [sound, setSound] = useState(soundEnabled)

  // A sound for each moment (only if this phone turned sound on).
  useEffect(() => {
    if (!sound) return
    if (stage === 'counting') sfx.drumroll(1400)
    else if (stage === 'ballots' && flipped > 0) sfx.flip()
    else if (stage === 'countdown') sfx.beep()
    else if (stage === 'role') (outIsSpy ? sfx.tada : sfx.sad)()
    else if (stage === 'tie') sfx.clash()
  }, [sound, stage, flipped, n, outIsSpy])

  if (stage === 'done') return null
  const tally = tallyOf(show.ballots, flipped)
  const max = Math.max(0, ...tally.values())
  const leaders = [...tally].filter(([, v]) => v === max && max > 0).map(([id]) => id)
  const out = show.outId

  let body
  if (stage === 'counting' || stage === 'ballots') {
    body = (
      <>
        <h1 className="reveal-title">
          {stage === 'counting' ? (
            <span className="drum">{t.revealCounting}</span>
          ) : leaders.length > 1 ? (
            <span className="level">{t.revealLevel}</span>
          ) : (
            t.revealFlipping
          )}
        </h1>
        <ul className="ballots">
          {show.ballots.map((target, i) => (
            <li key={i} className={i < flipped ? 'open' : ''}>
              {i < flipped ? <Avatar name={name(target)} size="sm" /> : <span aria-hidden>🗳️</span>}
            </li>
          ))}
        </ul>
        <ul className="tally-bars">
          {[...tally].map(([id, v]) => (
            <li key={id} className={leaders.includes(id) ? 'lead' : ''}>
              <Avatar name={name(id)} size="sm" />
              <span className="bar-name">{name(id)}</span>
              <span className="bar">
                <span style={{ width: `${(v / Math.max(1, show.ballots.length)) * 100}%` }} />
              </span>
              <strong>{v}</strong>
            </li>
          ))}
        </ul>
      </>
    )
  } else if (stage === 'tie') {
    const tied = show.tie ?? []
    body = (
      <>
        <div className="face-off">
          {tied.map((id, i) => (
            <span key={id} className="fighter">
              {i > 0 && <span className="vs">⚔️</span>}
              <Avatar name={name(id)} size="lg" />
              <strong>{name(id)}</strong>
            </span>
          ))}
        </div>
        <h1 className="reveal-title">{t.revealTie}</h1>
      </>
    )
  } else if (out) {
    const who = name(out)
    body = (
      <div className={`spotlight ${stage === 'role' ? (outIsSpy ? 'spy' : 'agent') : ''}`}>
        <Avatar name={who} size="lg" />
        {stage === 'spotlight' && (
          <>
            <h1>{t.isOut(who)}</h1>
            <p className="muted">{t.votesShort(tally.get(out) ?? 0)}</p>
          </>
        )}
        {stage === 'countdown' && (
          <>
            <h1>{t.revealIs(who)}</h1>
            <p key={n} className="countdown">
              {n}
            </p>
          </>
        )}
        {stage === 'role' && (
          <>
            <p className="muted role-intro">{t.revealIs(who)}</p>
            <p className="role-big">{outIsSpy ? t.revealSpy : t.revealAgent}</p>
            {out === you && <p className="out-you">{t.outYou}</p>}
            {outIsSpy && <Confetti />}
          </>
        )}
      </div>
    )
  }

  return (
    <div className="modal-backdrop reveal-backdrop">
      <div className="modal reveal" role="alertdialog" aria-modal="true" aria-live="polite">
        <button
          className="sound-toggle"
          onClick={() => {
            setSoundEnabled(!sound)
            setSound(!sound)
          }}
          aria-pressed={sound}
          aria-label={sound ? t.soundOff : t.soundOn}
          title={sound ? t.soundOff : t.soundOn}
        >
          {sound ? '🔊' : '🔇'}
        </button>
        {body}
      </div>
    </div>
  )
}
