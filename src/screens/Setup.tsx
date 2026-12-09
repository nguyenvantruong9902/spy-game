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
import { Avatar } from '../components/Avatar'
import { Stepper } from '../components/Stepper'
import { LANGS, STRINGS } from '../i18n/strings'

interface Props {
  state: GameState
  dispatch: Dispatch<Action>
  syncStatus: SyncStatus
  /** Online play: create a room, or join one with a code. */
  onOnline: (create: boolean) => void
}

export function Setup({ state, dispatch, syncStatus, onOnline }: Props) {
  const { players, settings } = state
  const t = STRINGS[settings.lang]
  const [name, setName] = useState('')
  const spyLimit = maxSpies(players.length)
  const hasScores = players.some((p) => p.score > 0)
  const full = players.length >= MAX_PLAYERS
  const spies = Math.min(settings.spyCount, spyLimit)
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

      <header className="title compact">
        <span className="logo" aria-hidden>🕵️</span>
        <h1>{t.appTitle}</h1>
        <p className="muted">{t.tagline}</p>
      </header>

      <section className="card online-card">
        <h2>{t.onlineTitle}</h2>
        <p className="hint top">{t.onlineHint}</p>
        <div className="row two">
          <button className="primary" onClick={() => onOnline(true)}>
            {t.createRoom}
          </button>
          <button onClick={() => onOnline(false)}>{t.joinRoom}</button>
        </div>
      </section>

      <h2 className="section-title">{t.localTitle}</h2>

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
          <button type="submit" className={name.trim() && !duplicate ? 'primary' : ''} disabled={!name.trim() || duplicate || full}>
            {t.add}
          </button>
        </form>
        {duplicate && name.trim() && <p className="hint warn">{t.nameTaken}</p>}
        <ul className="players">
          {players.map((p) => (
            <li key={p.id}>
              <Avatar name={p.name} size="sm" />
              <span className="player-name">{p.name}</span>
              {hasScores && <span className="score">{p.score}</span>}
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
          value={spies}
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
        <div className="setting-row">
          <span id="vote-mode-label">{t.voteMode}</span>
          <div className="lang-switch mode-switch" role="group" aria-labelledby="vote-mode-label">
            {(['secret', 'quick'] as const).map((mode) => (
              <button
                key={mode}
                className={settings.voteMode === mode ? 'active' : ''}
                aria-pressed={settings.voteMode === mode}
                onClick={() => dispatch({ type: 'updateSettings', settings: { voteMode: mode } })}
              >
                {mode === 'secret' ? t.voteModeSecret : t.voteModeQuick}
              </button>
            ))}
          </div>
        </div>
        <p className="hint">{settings.voteMode === 'quick' ? t.voteQuickHint : t.voteSecretHint}</p>
      </section>

      <p className="bank-summary center">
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
      {syncStatus === 'offline' && <p className="hint warn center">{t.roomOffline}</p>}

      <details className="card rules">
        <summary>{t.howToPlay}</summary>
        <ol>
          {t.rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </details>

      <div className="actions">
        <button
          className="primary big"
          disabled={!canStart(players)}
          onClick={() => dispatch({ type: 'startRound' })}
        >
          {players.length < MIN_PLAYERS
            ? t.needMore(MIN_PLAYERS - players.length)
            : t.startWith(players.length, spies)}
        </button>
      </div>
    </div>
  )
}
