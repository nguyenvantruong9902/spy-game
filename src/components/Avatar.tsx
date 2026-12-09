import { useContext } from 'react'
import { PlayerNames } from './playerNames'
import { Speaking } from './speaking'

/** Cute animals for player avatars. */
const ANIMALS = ['🐱', '🐶', '🐰', '🐼', '🐨', '🐯', '🦊', '🐻', '🐸', '🐵', '🐧', '🐥', '🐹', '🐮', '🐷', '🦄', '🐙', '🐢']
const COLORS = ['#ffd6e0', '#ffe9b8', '#c9f2d9', '#cfe6ff', '#e5d9ff', '#ffdcc7', '#d4f4f1', '#fbd3f2']

/** Test-mode bots are named "Bot 1", "Bot 2"… and get a robot. */
const BOT_NAME = /^Bot \d+$/

export function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const names = useContext(PlayerNames)
  const talking = useContext(Speaking).has(name)
  let i = names.indexOf(name)
  if (i < 0) {
    i = 0
    for (const ch of name) i = (i * 31 + ch.codePointAt(0)!) >>> 0
  }
  return (
    <span className={`avatar ${size} ${talking ? 'talking' : ''}`} style={{ background: COLORS[i % COLORS.length] }} aria-hidden>
      {BOT_NAME.test(name) ? '🤖' : ANIMALS[i % ANIMALS.length]}
    </span>
  )
}
