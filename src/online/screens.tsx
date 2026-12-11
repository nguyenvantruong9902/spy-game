import { useEffect, useState } from 'react'
import { AwardsCard } from '../components/AwardsCard'
import { Avatar } from '../components/Avatar'
import { BallotLog } from '../components/BallotLog'
import { roundAwards } from '../game/awards'
import { Stepper } from '../components/Stepper'
import { wordName } from '../data/packs'
import { MAX_MINUTES, MAX_PLAYERS, maxSpies, MIN_PLAYERS, POINTS, UNLIMITED_MINUTES } from '../game/engine'
import { roomLink } from '../game/rooms'
import type { Lang } from '../game/types'
import type { Strings } from '../i18n/strings'
import { isBot, type ClientMsg, type View, type ViewPlayer } from './protocol'

export interface ScreenProps {
  view: View
  t: Strings
  lang: Lang
  send: (msg: ClientMsg) => void
  /** Server clock minus this phone's clock. */
  offset: number
}

/** Things every screen asks about the room. */
function useRoomInfo(view: View) {
  const me = view.players.find((p) => p.id === view.you)!
  const isHost = view.hostId === view.you
  const round = view.round
  const byId = (id: string) => view.players.find((p) => p.id === id)
  const name = (id: string) => byId(id)?.name ?? '?'
  /** Players still in the round, in speaking order. */
  const alive = (round?.speakOrder ?? []).map(byId).filter((p): p is ViewPlayer => !!p && !p.out)
  const playing = me.inRound && !me.out
  return { me, isHost, round, name, alive, playing }
}

function PlayerChip({ p, view, t }: { p: ViewPlayer; view: View; t: Strings }) {
  return (
    <>
      <Avatar name={p.name} size="sm" />
      <span className={`player-name ${p.online ? '' : 'offline'}`}>
        {p.name}
        {p.id === view.you && <span className="muted"> ({t.you})</span>}
      </span>
      {p.id === view.hostId && <span title={t.host}>👑</span>}
      {!p.online && <span className="dot-offline" title={t.offline} />}
    </>
  )
}

/** Tap to show or hide this phone's word, at any point in the round. */
function PeekWord({ view, t, lang }: ScreenProps) {
  const [shown, setShown] = useState(false)
  const round = view.round
  if (!round?.myWord) return null
  return (
    <button className="peek" onClick={() => setShown((s) => !s)} aria-pressed={shown}>
      {shown ? (
        <>
          <strong>{wordName(round.packId, round.myWord, lang)}</strong> · {t.hideWord}
        </>
      ) : (
        t.peekWord
      )}
    </button>
  )
}

async function share(t: Strings, code: string, setNotice: (s: string) => void) {
  const url = roomLink(code)
  try {
    if (navigator.share) {
      await navigator.share({ title: t.appTitle, text: t.shareText(code), url })
      return
    }
    await navigator.clipboard.writeText(url)
    setNotice(t.linkCopied)
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') return
    window.prompt(t.copyThisLink, url)
  }
}

// ---------------------------------------------------------------- lobby

export function LobbyScreen({ view, t, send }: ScreenProps) {
  const { isHost } = useRoomInfo(view)
  const [notice, setNotice] = useState<string | null>(null)
  const count = view.players.length
  const spyLimit = maxSpies(Math.max(count, MIN_PLAYERS))
  const { spyCount, minutes } = view.settings

  return (
    <div className="screen">
      <header className="title compact">
        <p className="muted">{t.lobbyHint}</p>
        <p className="room-code big-code">{view.code}</p>
        <button className="small-btn" onClick={() => share(t, view.code, setNotice)}>
          📤 {t.share}
        </button>
        {notice && <p className="hint">{notice}</p>}
      </header>

      <section className="card">
        <h2>
          {t.players} <span className="muted">({count}/{MAX_PLAYERS})</span>
        </h2>
        <ul className="players">
          {view.players.map((p) => (
            <li key={p.id}>
              <PlayerChip p={p} view={view} t={t} />
              {isHost && p.id !== view.you && (
                <button className="icon-btn" onClick={() => send({ type: 'kick', id: p.id })} aria-label={t.remove(p.name)}>
                  ✕
                </button>
              )}
            </li>
          ))}
        </ul>
        {view.testMode && isHost && count < MAX_PLAYERS && (
          <button className="small-btn" onClick={() => send({ type: 'addBot' })}>
            {t.addBot}
          </button>
        )}
      </section>

      <section className="card settings">
        <Stepper
          label={t.spies}
          decreaseLabel={t.fewer(t.spies)}
          increaseLabel={t.more(t.spies)}
          value={Math.min(spyCount, spyLimit)}
          min={1}
          max={isHost ? spyLimit : 1}
          disabled={!isHost}
          onChange={(n) => send({ type: 'settings', spyCount: n })}
        />
        <Stepper
          label={t.minutes}
          decreaseLabel={t.fewer(t.minutes)}
          increaseLabel={t.more(t.minutes)}
          value={minutes}
          min={UNLIMITED_MINUTES}
          max={MAX_MINUTES}
          disabled={!isHost}
          format={(m) => (m === UNLIMITED_MINUTES ? '∞' : String(m))}
          onChange={(n) => send({ type: 'settings', minutes: n })}
        />
      </section>

      <div className="actions">
        {isHost ? (
          <button className="primary big" disabled={count < MIN_PLAYERS} onClick={() => send({ type: 'start' })}>
            {count < MIN_PLAYERS ? t.needMore(MIN_PLAYERS - count) : t.startWith(count, Math.min(spyCount, spyLimit))}
          </button>
        ) : (
          <p className="waiting">{t.waitingHost}</p>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- reveal

export function RevealScreen(props: ScreenProps) {
  const { view, t, lang, send } = props
  const { me, isHost, round } = useRoomInfo(view)
  const [shown, setShown] = useState(false)
  if (!round) return null
  const dealt = round.speakOrder.length
  const seen = round.seen.includes(me.id)

  return (
    <div className="screen">
      <div className="progress-dots" aria-label={t.seenCount(round.seen.length, dealt)}>
        {round.speakOrder.map((id) => (
          <span key={id} className={round.seen.includes(id) ? 'done' : ''} />
        ))}
      </div>

      <div className="stage">
        {!me.inRound ? (
          <>
            <span className="logo" aria-hidden>🍿</span>
            <p>{t.sitOut}</p>
          </>
        ) : seen ? (
          <>
            <Avatar name={me.name} size="lg" />
            <h1>{t.waitOthersSeen}</h1>
            <p className="muted">{t.seenCount(round.seen.length, dealt)}</p>
          </>
        ) : shown ? (
          <div className="role-card">
            <p className="small">{t.yourWordIs}</p>
            <h2>{wordName(round.packId, round.myWord!, lang)}</h2>
            <p className="small muted">{t.wordTip}</p>
          </div>
        ) : (
          <>
            <Avatar name={me.name} size="lg" />
            <h1 className="pass-name">{me.name}</h1>
            <p className="muted">{t.noPeeking}</p>
          </>
        )}
      </div>

      <div className="actions">
        {me.inRound && !seen && !shown && (
          <button className="primary big" onClick={() => setShown(true)}>
            {t.showMyWord}
          </button>
        )}
        {me.inRound && !seen && shown && (
          <button className="primary big" onClick={() => send({ type: 'seen' })}>
            {t.gotIt}
          </button>
        )}
        {isHost && (seen || !me.inRound) && (
          <button className="link" onClick={() => send({ type: 'startDiscuss' })}>
            {t.startDiscussNow}
          </button>
        )}
        <NewWordsButton {...props} />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- discuss

function useNow(running: boolean) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [running])
  return now
}

function format(ms: number): string {
  const total = Math.ceil(ms / 1000)
  return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, '0')}`
}

export function DiscussScreen(props: ScreenProps) {
  const { view, t, send, offset } = props
  const { isHost, round, alive, name, playing } = useRoomInfo(view)
  const timer = round?.timer
  const running = !!timer && timer.endsAt !== null
  const now = useNow(running)
  if (!round || !timer) return null

  const left = running ? Math.max(0, timer.endsAt! - (now + offset)) : timer.remainingMs
  const timeUp = !timer.untimed && left === 0
  const speaker = alive.find((p) => !round.spoken.includes(p.id))
  const allSpoken = alive.length > 0 && !speaker
  let timerClass = ''
  if (timeUp) timerClass = 'done'
  else if (left < 60_000) timerClass = 'low'

  return (
    <div className="screen">
      {!timer.untimed && (
        <section className="card center">
          <p className={`timer ${timerClass}`} aria-live="polite">
            {timeUp ? t.timeUp : format(left)}
          </p>
          {isHost && !timeUp && (
            <button className={running ? '' : 'primary'} onClick={() => send({ type: 'timer', run: !running })}>
              {running ? t.pause : left === view.settings.minutes * 60_000 ? t.startTimer : t.resume}
            </button>
          )}
        </section>
      )}

      <OutNote {...props} />
      <PeekWord {...props} />

      <section className="card">
        <div className="row spread">
          <h2>{t.speakOrder}</h2>
          {isHost && (
            <button className="small-btn" onClick={() => send({ type: 'shuffle' })}>
              {t.reshuffle}
            </button>
          )}
        </div>
        <p className="hint top">{t.discussTip}</p>
        <ol className="speak-order">
          {alive.map((p, i) => {
            const done = round.spoken.includes(p.id)
            const current = p.id === speaker?.id
            return (
              <li key={p.id}>
                <button
                  className={`speaker ${done ? 'done' : ''} ${current ? 'now' : ''}`}
                  onClick={() => send({ type: 'spoke', id: p.id })}
                  disabled={!playing && !isHost}
                  aria-pressed={done}
                >
                  <span className="speaker-num">{done ? '✓' : i + 1}</span>
                  <Avatar name={p.name} size="sm" />
                  <span className="player-name">
                    {p.name}
                    {p.id === view.you && <span className="muted"> ({t.you})</span>}
                  </span>
                  {current && <span className="badge">{t.speaking}</span>}
                </button>
              </li>
            )
          })}
        </ol>
        {allSpoken && <p className="hint ready">{t.allSpoken}</p>}
      </section>

      {round.eliminations.length > 0 && (
        <p className="out-line muted">
          {t.outSoFar}{' '}
          {round.eliminations.map((e, i) => (
            <span key={e.id}>
              {i > 0 && ', '}
              <s>{name(e.id)}</s> {e.spy ? '🕶️' : '🙂'}
            </span>
          ))}
        </p>
      )}

      <div className="actions">
        {isHost ? (
          <button
            className={`primary big danger ${allSpoken || timeUp ? 'glow' : ''}`}
            onClick={() => send({ type: 'toVote' })}
          >
            {timeUp ? t.voteNow : t.voteEarly}
          </button>
        ) : (
          <p className="waiting">{t.hostOpensVote}</p>
        )}
        <NewWordsButton {...props} />
      </div>
    </div>
  )
}

/** Host, before any vote: someone already knows the words, so cancel the round and deal new ones. */
function NewWordsButton({ view, t, send }: ScreenProps) {
  const { isHost, round } = useRoomInfo(view)
  if (!isHost || !round || round.eliminations.length > 0) return null
  return (
    <button className="link" onClick={() => confirm(t.newWordsConfirm) && send({ type: 'newWords' })}>
      {t.newWords}
    </button>
  )
}

// ---------------------------------------------------------------- vote

export function VoteScreen(props: ScreenProps) {
  const { view, t, send } = props
  const { me, isHost, round, alive, name, playing } = useRoomInfo(view)
  if (!round) return null
  const choices = alive.filter((p) => p.id !== me.id)

  return (
    <div className="screen">
      <OutNote {...props} />
      <header className="title compact">
        <h1>{t.whoIsSpy}</h1>
        {round.tie ? (
          <p className="hint warn">{t.tieVote(round.tie.map(name).join(', '))}</p>
        ) : (
          <p className="muted">{playing ? t.pickSuspect : me.inRound ? t.youAreOut : t.sitOut}</p>
        )}
      </header>

      <div className="vote-progress" aria-hidden>
        <span style={{ width: `${(round.voted.length / Math.max(1, alive.length)) * 100}%` }} />
      </div>
      <p className="center small muted">
        {t.votedCount(round.voted.length, alive.length)} · {t.voteSecret}
      </p>

      {playing && (
        <ul className="tally">
          {choices.map((p) => {
            const picked = round.myVote === p.id
            return (
              <li key={p.id} className={picked ? 'leading' : ''}>
                <button
                  className="tally-add"
                  onClick={() => send({ type: 'vote', target: picked ? null : p.id })}
                  aria-pressed={picked}
                >
                  <Avatar name={p.name} size="sm" />
                  <span className="player-name">{p.name}</span>
                  <span className="tally-count">{picked ? '🗳️' : ''}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      <ul className="chips">
        {alive.map((p) => (
          <li key={p.id} className={round.voted.includes(p.id) ? 'voted' : 'not-voted'}>
            <Avatar name={p.name} size="sm" />
            {p.name} {round.voted.includes(p.id) ? '✓' : '…'}
          </li>
        ))}
      </ul>

      <div className="actions">
        <PeekWord {...props} />
        {isHost && (
          <button className="link" onClick={() => send({ type: 'backToDiscuss' })}>
            {t.backToDiscuss}
          </button>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- voted out

/**
 * Shown to everyone the moment a player is voted out. It can't be closed: the screen
 * behind it is locked until the host continues.
 */
export function OutPopup({ view, t, send, hostAway }: ScreenProps & { hostAway: boolean }) {
  const { me, isHost, round, alive, name } = useRoomInfo(view)
  const last = round?.eliminations.at(-1)
  if (!round || !last) return null
  const who = name(last.id)

  return (
    <div className="modal-backdrop">
      <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby="out-title">
        <header className={`banner ${last.spy ? 'spy' : 'agent'}`}>
          <Avatar name={who} size="lg" />
          <h1 id="out-title">{last.left ? t.leftRound(who) : t.isOut(who)}</h1>
          <p className="muted">{last.left ? t.leftByHost : t.votesShort(last.votes)}</p>
          <p className="role-line">{last.spy ? t.wasSpy(who) : t.wasAgent(who)}</p>
        </header>

        {last.id === me.id && <p className="out-you">{t.outYou}</p>}

        <section className="card">
          <p className="center">{t.playersLeft(alive.length, round.spiesLeft)}</p>
          <ul className="chips">
            {alive.map((p) => (
              <li key={p.id}>
                <Avatar name={p.name} size="sm" />
                {p.name}
              </li>
            ))}
          </ul>
        </section>

        <div className="modal-actions">
          {isHost ? (
            <button className="primary big" autoFocus onClick={() => send({ type: 'continue' })}>
              {t.keepPlaying}
            </button>
          ) : hostAway ? (
            <button className="claim-host" onClick={() => send({ type: 'claimHost' })}>
              {t.claimHost}
            </button>
          ) : (
            <p className="waiting">⏳ {t.waitHost}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/** Host only, during a round: offline players can be taken out so the game doesn't wait on them. */
export function OfflinePlayers({ view, t, send }: ScreenProps) {
  const { me, isHost, alive } = useRoomInfo(view)
  if (!isHost) return null
  // Test bots never go offline, so in test mode they're listed too (to try this out).
  const away = alive.filter((p) => p.id !== me.id && (!p.online || (view.testMode && isBot(p.id))))
  if (away.length === 0) return null
  return (
    <ul className="offline-list">
      {away.map((p) => (
        <li key={p.id}>
          <span>{p.online ? t.botNotice(p.name) : t.offlineNotice(p.name)}</span>
          <button
            className="small-btn"
            onClick={() => confirm(t.removeOfflineConfirm(p.name)) && send({ type: 'removeOffline', id: p.id })}
          >
            {t.removeOffline}
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Players voted out stay locked until the round ends. */
function OutNote({ view, t }: ScreenProps) {
  const { me } = useRoomInfo(view)
  return me.inRound && me.out ? <p className="out-note">😢 {t.outLocked}</p> : null
}

// ---------------------------------------------------------------- results

export function ResultsScreen({ view, t, lang, send }: ScreenProps) {
  const { isHost, round, name } = useRoomInfo(view)
  const result = round?.result
  if (!round || !result) return null
  const spiesWon = result.winner === 'spies'
  const ranking = [...view.players].sort((a, b) => b.score - a.score)
  const ballots = round.ballots ?? []
  const awards = roundAwards({
    spyIds: result.spyIds,
    dealt: round.speakOrder,
    ballots,
    tallies: ballots.map((count) => {
      const tally: Record<string, number> = {}
      for (const b of count) tally[b.target] = (tally[b.target] ?? 0) + 1
      return tally
    }),
  })
  const gained = (p: ViewPlayer) => {
    if (!p.inRound) return 0
    const spy = result.spyIds.includes(p.id)
    if (spiesWon) return spy ? POINTS.spyWin : 0
    return spy ? 0 : POINTS.agentWin
  }

  return (
    <div className="screen">
      <header className={`banner ${spiesWon ? 'spy' : 'agent'}`}>
        <span className="logo" aria-hidden>{spiesWon ? '😼' : '🎉'}</span>
        <h1>{spiesWon ? t.spiesWin : t.agentsWin}</h1>
        <p>{result.reason === 'spies-caught' ? t.spiesCaught : t.spiesOutnumber}</p>
      </header>

      <section className="word-tiles">
        <div className="tile agent">
          <span className="small">{t.agentsWord}</span>
          <strong>{wordName(round.packId, result.word, lang)}</strong>
        </div>
        <div className="tile spy">
          <span className="small">{t.spiesWord}</span>
          <strong>{wordName(round.packId, result.spyWord, lang)}</strong>
          <span className="small">🕶️ {result.spyIds.map(name).join(', ')}</span>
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
                  {name(e.id)} {e.spy ? '🕶️' : '🙂'}
                </span>
                <span className="score">{e.left ? t.leftShort : t.votesShort(e.votes)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <AwardsCard awards={awards} name={name} t={t} />

      <BallotLog ballots={ballots} spyIds={result.spyIds} name={name} t={t} />

      <section className="card">
        <h2>{t.scoreboard}</h2>
        <ol className="rank-list">
          {ranking.map((p, i) => {
            const plus = gained(p)
            return (
              <li key={p.id}>
                <span className="rank">{i + 1}</span>
                <Avatar name={p.name} size="sm" />
                <span className="player-name">
                  {p.name} {result.spyIds.includes(p.id) && '🕶️'}
                </span>
                {plus > 0 && <span className="plus">+{plus}</span>}
                <span className="score big-score">{p.score}</span>
              </li>
            )
          })}
        </ol>
      </section>

      <div className="actions">
        {isHost ? (
          <>
            <button className="primary big" onClick={() => send({ type: 'start' })}>
              {t.nextRound}
            </button>
            <button className="link" onClick={() => send({ type: 'toLobby' })}>
              {t.backToLobby}
            </button>
          </>
        ) : (
          <p className="waiting">{t.playAgainWait}</p>
        )}
      </div>
    </div>
  )
}
