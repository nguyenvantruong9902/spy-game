import { useState, type SubmitEvent } from 'react'
import { newRoomCode, normalizeRoomCode } from '../game/rooms'
import { MAX_NAME_LENGTH } from './protocol'
import type { Strings } from '../i18n/strings'
import { lastName, type Session } from './session'

interface Props {
  t: Strings
  /** create: make a new room; otherwise join one (code filled in from a link if given). */
  create: boolean
  code?: string
  onJoin: (session: Session) => void
  onBack: () => void
}

/** Ask for a name (and a room code when joining), then enter the room. */
export function JoinRoom({ t, create, code: linkedCode, onJoin, onBack }: Props) {
  const [name, setName] = useState(lastName)
  const [codeInput, setCodeInput] = useState(linkedCode ?? '')
  const code = create ? null : normalizeRoomCode(codeInput)
  const cleanName = name.trim()
  const ready = cleanName.length > 0 && (create || code !== null)

  function submit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!ready) return
    onJoin({ code: create ? newRoomCode() : code!, name: cleanName, create })
  }

  return (
    <form className="screen" onSubmit={submit}>
      <header className="title">
        <span className="logo" aria-hidden>{create ? '🎉' : '🔑'}</span>
        <h1>{create ? t.createRoom : t.joinRoom}</h1>
      </header>

      <section className="card form-card">
        <label>
          <span>{t.yourName}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={MAX_NAME_LENGTH}
            autoComplete="nickname"
            autoFocus={!linkedCode || create ? true : undefined}
          />
        </label>
        {!create && (
          <label>
            <span>{t.roomCodePlaceholder}</span>
            <input
              className="code-input"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              autoCapitalize="characters"
              autoComplete="off"
              maxLength={12}
              placeholder="K7QD2M"
            />
          </label>
        )}
        {!create && codeInput.trim() && !code && <p className="hint warn">{t.invalidRoom}</p>}
      </section>

      <div className="actions">
        <button type="submit" className="primary big" disabled={!ready}>
          {create ? t.createRoom : t.joinRoom}
        </button>
        <button type="button" className="link" onClick={onBack}>
          {t.back}
        </button>
      </div>
    </form>
  )
}
