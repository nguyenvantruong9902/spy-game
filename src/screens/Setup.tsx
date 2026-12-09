import { useMemo, useState, type Dispatch, type SubmitEvent } from 'react'
import { PACKS, TOTAL_WORDS } from '../data/packs'
import {
  availableWords,
  canStart,
  MAX_MINUTES,
  maxSpies,
  MAX_PLAYERS,
  MIN_PLAYERS,
  UNLIMITED_MINUTES,
} from '../game/engine'
import type { Action } from '../game/reducer'
import type { GameState } from '../game/types'
import type { SyncStatus } from '../game/useGame'
import { RoomCard } from '../components/RoomCard'
import { Stepper } from '../components/Stepper'
import { LANGS, STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  dispatch: Dispatch<Action>
  syncStatus: SyncStatus
}

export function Setup({ state, dispatch, syncStatus }: Props) {
  const { players, settings } = state
  const t = STRINGS[settings.lang]
  const [name, setName] = useState('')
  const spyLimit = maxSpies(players.length)
  const hasScores = players.some((p) => p.score > 0)
  const full = players.length >= MAX_PLAYERS
  const duplicate = players.some((p) => p.name.toLowerCase() === name.trim().toLowerCase())
  const wordsLeft = useMemo(
    () => availableWords(PACKS, new Set(state.usedWords)).length,
    [state.usedWords],
  )

  function add(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!name.trim() || duplicate || full) return
    dispatch({ type: 'addPlayer', name })
    setName('')
  }

  return (
    <div className="screen">
      <div className="lang-switch" role="group" aria-label={t.language}>
        {LANGS.map((l) => (
          <button
            key={l.id}
            className={settings.lang === l.id ? 'active' : ''}
            aria-pressed={settings.lang === l.id}
            onClick={() => dispatch({ type: 'updateSettings', settings: { lang: l.id } })}
          >
            {l.label}
          </button>
        ))}
      </div>

      <header className="title">
        <span className="logo" aria-hidden>🕵️</span>
        <h1>{t.appTitle}</h1>
        <p className="muted">{t.tagline}</p>
      </header>

      <section className="card">
        <h2>{t.players} <span className="muted">({players.length}/{MAX_PLAYERS})</span></h2>
        <form className="row" onSubmit={add}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={full ? t.tableFull : t.playerName}
            maxLength={20}
            disabled={full}
            aria-label={t.playerName}
          />
          <button type="submit" disabled={!name.trim() || duplicate || full}>{t.add}</button>
        </form>
        {duplicate && name.trim() && <p className="hint warn">{t.nameTaken}</p>}
        <ul className="players">
          {players.map((p) => (
            <li key={p.id}>
              <span>{p.name}</span>
              {hasScores && <span className="score">{t.points(p.score)}</span>}
              <button
                className="icon-btn"
                onClick={() => dispatch({ type: 'removePlayer', id: p.id })}
                aria-label={t.remove(p.name)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
        {players.length < MIN_PLAYERS && <p className="hint">{t.needPlayers(MIN_PLAYERS)}</p>}
        {hasScores && (
          <button className="link" onClick={() => dispatch({ type: 'resetScores' })}>
            {t.resetScores}
          </button>
        )}
      </section>

      <section className="card settings">
        <Stepper
          label={t.spies}
          decreaseLabel={t.fewer(t.spies)}
          increaseLabel={t.more(t.spies)}
          value={Math.min(settings.spyCount, spyLimit)}
          min={1}
          max={spyLimit}
          onChange={(spyCount) => dispatch({ type: 'updateSettings', settings: { spyCount } })}
        />
        <Stepper
          label={t.minutes}
          decreaseLabel={t.fewer(t.minutes)}
          increaseLabel={t.more(t.minutes)}
          value={settings.minutes}
          min={UNLIMITED_MINUTES}
          max={MAX_MINUTES}
          format={(m) => (m === UNLIMITED_MINUTES ? '∞' : String(m))}
          onChange={(minutes) => dispatch({ type: 'updateSettings', settings: { minutes } })}
        />
        {settings.minutes === UNLIMITED_MINUTES && <p className="hint">{t.noTimeLimit}</p>}
      </section>

      <RoomCard
        room={settings.roomCode}
        status={syncStatus}
        t={t}
        onChangeRoom={(code) => dispatch({ type: 'setRoom', code })}
      />

      <p className="bank-summary muted">
        📦 {t.bankSummary(PACKS.length, TOTAL_WORDS, wordsLeft)}
        {state.usedWords.length > 0 && (
          <>
            {' · '}
            <button className="link inline" onClick={() => dispatch({ type: 'resetUsedWords' })}>
              {t.resetUsed}
            </button>
          </>
        )}
      </p>

      <details className="card rules">
        <summary>{t.howToPlay}</summary>
        <ol>
          {t.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </details>

      <button
        className="primary big"
        disabled={!canStart(players)}
        onClick={() => dispatch({ type: 'startRound' })}
      >
        {t.start}
      </button>
    </div>
  )
}
