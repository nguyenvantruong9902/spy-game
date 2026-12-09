import { useEffect, useState, useSyncExternalStore } from 'react'
import { canTalk, type ClientMsg, type View } from './protocol'
import { playerId } from './session'
import type { Connection, RoomEvent } from './useRoom'
import { VoiceChat } from './voiceChat'

/** Voice chat for this room: the VoiceChat engine, kept in step with the room's state. */
export function useVoice(
  view: View | null,
  connection: Connection,
  send: (msg: ClientMsg) => void,
  subscribe: (listen: (e: RoomEvent) => void) => () => void,
) {
  const [chat] = useState(() => new VoiceChat(playerId(), send))
  const ui = useSyncExternalStore(chat.subscribe, chat.getSnapshot)

  // Handshakes and connection servers from the room.
  useEffect(
    () =>
      subscribe((e) => {
        if (e.type === 'signal') chat.onSignal(e.from, e.signal)
        else chat.onIceServers(e.iceServers)
      }),
    [chat, subscribe],
  )

  // Who is in voice, and who may talk.
  useEffect(() => {
    if (!view) return
    chat.setCanTalk(canTalk(view, view.you))
    chat.sync(view.voice, (id) => !canTalk(view, id))
  }, [chat, view])

  // The room connection dropped and came back: the server forgot we were in voice.
  useEffect(() => {
    if (connection === 'open') chat.reconnected()
  }, [chat, connection])

  // Hang up when leaving the room.
  useEffect(() => () => chat.leave(false), [chat])

  return { chat, ui }
}
