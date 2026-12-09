import { useState, type SubmitEvent } from 'react'
import { newRoomCode, normalizeRoomCode, roomLink } from '../game/rooms'
import type { SyncStatus } from '../game/useGame'
import type { Strings } from '../i18n/strings'

interface Props {
  room: string
  status: SyncStatus
  t: Strings
  onChangeRoom: (code: string) => void
}

/** Shows the room code, shares it, and lets the group switch to another room. */
export function RoomCard({ room, status, t, onChangeRoom }: Props) {
  const [editing, setEditing] = useState(false)
  const [input, setInput] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const typed = normalizeRoomCode(input)

  async function share() {
    const url = roomLink(room)
    try {
      if (navigator.share) {
        await navigator.share({ title: t.appTitle, text: t.shareText(room), url })
        return
      }
      await navigator.clipboard.writeText(url)
      setNotice(t.linkCopied)
    } catch (err) {
      // The user closed the share sheet: nothing to do.
      if (err instanceof DOMException && err.name === 'AbortError') return
      // No clipboard on plain-http addresses: show the link to copy by hand.
      window.prompt(t.copyThisLink, url)
    }
  }

  function join(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!typed) return
    onChangeRoom(typed)
    setEditing(false)
    setInput('')
    setNotice(null)
  }

  function create() {
    onChangeRoom(newRoomCode())
    setEditing(false)
    setInput('')
    setNotice(null)
  }

  return (
    <section className="card room">
      <div className="room-row">
        <span>🔑 {t.room}</span>
        <strong className="room-code">{room}</strong>
        <button onClick={share}>{t.share}</button>
        {!editing && <button onClick={() => setEditing(true)}>{t.changeRoom}</button>}
      </div>

      {editing && (
        <>
          <form className="row room-join" onSubmit={join}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.roomCodePlaceholder}
              aria-label={t.roomCodePlaceholder}
              autoCapitalize="characters"
              autoComplete="off"
              maxLength={12}
              autoFocus
            />
            <button type="submit" className="primary" disabled={!typed}>
              {t.joinRoom}
            </button>
          </form>
          {input.trim() && !typed && <p className="hint warn">{t.invalidRoom}</p>}
          <div className="row room-actions">
            <button className="link" onClick={create}>
              {t.newRoom}
            </button>
            <button className="link" onClick={() => setEditing(false)}>
              {t.cancel}
            </button>
          </div>
        </>
      )}

      {notice && <p className="hint">{notice}</p>}
      <p className={`hint ${status === 'offline' ? 'warn' : ''}`}>
        {status === 'offline' ? t.roomOffline : t.roomHint}
      </p>
    </section>
  )
}
