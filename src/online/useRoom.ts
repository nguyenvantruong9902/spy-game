import { useCallback, useEffect, useRef, useState } from 'react'
import type { ClientMsg, ErrorCode, ServerMsg, View } from './protocol'
import { playerId, type Session } from './session'

export type Connection = 'connecting' | 'open' | 'reconnecting'
/** Errors that end the session (the rest are ignored: the next state fixes the screen). */
export type FatalError = Extract<ErrorCode, 'not-found' | 'full' | 'name-taken' | 'bad-name'> | 'kicked'

const FATAL: readonly string[] = ['not-found', 'full', 'name-taken', 'bad-name']

/** Server messages that aren't room state (voice chat handshakes). */
export type RoomEvent = Extract<ServerMsg, { type: 'signal' | 'iceServers' }>

/**
 * Live connection to an online room. Sends "join" on every (re)connect, keeps the latest view,
 * and reconnects with backoff when the network drops (phones sleep, switch networks…).
 */
export function useRoom(session: Session) {
  const [view, setView] = useState<View | null>(null)
  const [connection, setConnection] = useState<Connection>('connecting')
  const [fatal, setFatal] = useState<FatalError | null>(null)
  /** Server clock minus this phone's clock, for the shared timer. */
  const [offset, setOffset] = useState(0)
  const socket = useRef<WebSocket | null>(null)
  const listeners = useRef(new Set<(e: RoomEvent) => void>())

  useEffect(() => {
    let stopped = false
    let attempt = 0
    let retry: ReturnType<typeof setTimeout> | undefined
    // Only the phone that made the room may create it, and only on its first connection.
    let create = session.create

    function connect() {
      const scheme = location.protocol === 'https:' ? 'wss' : 'ws'
      const ws = new WebSocket(`${scheme}://${location.host}/api/rooms/${session.code}/ws?player=${playerId()}`)
      socket.current = ws
      ws.onopen = () => {
        attempt = 0
        setConnection('open')
        const words = create ? session.words : undefined
        ws.send(JSON.stringify({ type: 'join', name: session.name, create, ...(words && { words }) } satisfies ClientMsg))
        create = false
      }
      ws.onmessage = (e) => {
        const msg = JSON.parse(String(e.data)) as ServerMsg
        if (msg.type === 'state') {
          setOffset(msg.serverNow - Date.now())
          setView(msg.view)
        } else if (msg.type !== 'error') {
          for (const listen of listeners.current) listen(msg)
        } else if (FATAL.includes(msg.code)) {
          stopped = true
          setFatal(msg.code as FatalError)
          ws.close()
        }
      }
      ws.onclose = (e) => {
        if (socket.current === ws) socket.current = null
        if (stopped) return
        if (e.code === 4001) {
          stopped = true
          setFatal('kicked')
          return
        }
        setConnection('reconnecting')
        retry = setTimeout(connect, Math.min(8_000, 500 * 2 ** attempt++))
      }
    }

    connect()
    // Phones often drop the socket while asleep: reconnect as soon as the page is visible again.
    const onVisible = () => {
      if (document.visibilityState === 'visible' && !socket.current && !stopped) {
        clearTimeout(retry)
        connect()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      stopped = true
      clearTimeout(retry)
      document.removeEventListener('visibilitychange', onVisible)
      socket.current?.close()
    }
  }, [session.code, session.name, session.create, session.words])

  const send = useCallback((msg: ClientMsg) => {
    const ws = socket.current
    if (ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg))
  }, [])

  /** Listen to voice chat messages; returns a function that stops listening. */
  const subscribe = useCallback((listen: (e: RoomEvent) => void) => {
    listeners.current.add(listen)
    return () => void listeners.current.delete(listen)
  }, [])

  // A state that no longer lists this phone means it was removed from the room.
  const removed = view !== null && !view.players.some((p) => p.id === view.you)
  return { view, connection, fatal: fatal ?? (removed ? 'kicked' : null), offset, send, subscribe }
}
