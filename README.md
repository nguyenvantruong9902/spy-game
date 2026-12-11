# Ai Là Gián Điệp? (Who's the Spy?)

A social deduction party game for 3–12 players: **online**, where each friend plays on their own phone, or **pass-and-play** on one phone.
Agents all get the same word; the spy gets a word close in meaning (Phở vs. Bún bò Huế) and doesn't know they're the spy.
Describe your word without saying it and vote players out one at a time. Agents win by removing every spy; spies win once agents are no more than spies.
Spy turns are spread out: last round's spy is much less likely to be spy again (but never ruled out, so nobody can be sure they're safe), and players who've been spy more often are less likely to be picked. Resetting scores evens the turns out again.

Vietnamese by default, with an English switch (VI/EN) on the setup screen.

## Run

Uses [pnpm](https://pnpm.io) (version pinned in `package.json` via Corepack).

```bash
pnpm install
pnpm dev      # game + room API with a local database; open the "Network" URL on your phone (same Wi-Fi)
pnpm test     # engine + API unit tests
pnpm build
```

## Structure

- `src/game/` — pure game logic (`engine.ts`), state transitions (`reducer.ts`), React hook (`useGame.ts`: players/scores/settings in the browser, played words per room on the server), room codes (`rooms.ts`, `roomApi.ts`), tests
- `src/online/` — online play: join screen, WebSocket hook (`useRoom.ts`, reconnects by itself), message types shared with the server (`protocol.ts`), and the per-phone screens
- `worker/` — Cloudflare Worker: one Durable Object per room (`room.ts`) running the online game (`onlineGame.ts`, pure rules + tests); the played-words API (`api.ts`) storing words in D1 (`store.ts`); serving the game
- `src/data/packs/` — the word bank: one folder per type (places, food, jobs, animals, objects, sports, daily, nature, people, transport, fashion, health, tech, arts, culture; 5,000 words), each with several 100-word packs (`pack-1.ts`, `pack-2.ts`…) in Vietnamese + English, arranged in pairs of near-meaning words: the same kind of thing with one clear difference (Đi làm / Đi học), never just the same topic (Đi làm / Đổ xăng) or the same thing twice. Each round picks a random unused word from all packs; the spy gets the other word of its pair. Words already played are skipped until the bank runs out. To add a pack, create e.g. `places/pack-5.ts` (50 pairs, no word already in another pack) and list it in `packs/index.ts`
- `src/i18n/strings.ts` — all UI text, Vietnamese and English
- `src/screens/` — Setup → Reveal → Discuss → Vote → Out (role shown, back to Discuss) … → Results

## Play online (each friend on their own phone)

1. Host: open the game → **Tạo phòng** → enter a name. You get a 6-letter code (e.g. `K7P2XQ`).
2. Tap **Chia sẻ** to send the link (`…/?room=K7P2XQ`), or read the code out.
3. Friends: open the link (or the game → **Vào phòng** → type the code) and enter a name. They appear in the host's list.
4. The host picks the number of spies and minutes, then taps **Bắt đầu** (3+ players).
5. Everyone taps **Xem từ của mình** on their own phone. Nobody sees anyone else's word.
6. Players describe in the order shown; the host marks who has spoken, then opens the vote.
7. Everyone votes secretly on their own phone. Once all have voted, the player with the most votes is out (a tie means a revote).
8. Repeat until the agents catch every spy or the spies equal the agents. The host starts the next round from the results.

The server holds the game, so a phone that locks or reloads rejoins where it was. If the host goes offline, anyone can tap to become host.
Rooms are deleted after 24 hours without play. Anyone who knows a code can join, so codes keep groups apart but are not secret.

**Voice chat:** tap 🎙️ in the top bar to talk with everyone in the room (the phone asks for the mic once).
Tap 🎤 again to mute; tap someone in the voice bar to mute them on your phone only. Players voted out mid-round can listen but not talk until the round ends.
Audio goes straight between phones (WebRTC); the room only passes the connection handshake and never hears anything. The mic needs https, so try voice on the live site, not on `http://192.168.x.x`.

Phones on mobile data often can't reach each other directly and need a relay (Cloudflare Realtime TURN, free monthly allowance). Without it voice still works on the same Wi-Fi.
To turn the relay on: Cloudflare dashboard → **Realtime** → **TURN Server** → **Create**, then save its two values as Worker secrets:

```bash
pnpm exec wrangler secret put TURN_KEY_ID          # the "Turn Token ID"
pnpm exec wrangler secret put TURN_KEY_API_TOKEN   # the "API Token"
```

The server turns them into short-lived relay passwords for players in a room only (`worker/voice.ts`); the key never reaches the browser.

**Test mode (bots):** to try a whole online game alone, set `TEST_MODE=true`. The host then sees **🤖 Thêm bot** in the lobby; bots see their word and vote for a random player by themselves (the host still marks who has spoken and opens the vote).
Rooms in test mode deal only the 6 words in `src/data/packs/test.ts` (never the real packs), so the list runs out after a few rounds and starts over.

- Local: `.dev.vars` (copy `.dev.vars.example`; not committed), then restart `pnpm dev`.
- Deployed: `"vars": { "TEST_MODE": "true" }` in `wrangler.jsonc`, then deploy. Leave it `"false"` for real games.

## Played words

Played words are saved per **room code** on the server, so a room doesn't repeat words until the bank runs out.

- Each phone has its own code for the one-phone game, made on first launch and kept in the browser.
- An online room deals around the list of the phone that created it, so words that phone already played, offline or in earlier rooms, don't come up again.
- Words played while the server can't be reached are kept on the phone and sent once it's back.

The API, which the game uses and you can call to check things:

```bash
curl http://localhost:5173/api/rooms/K7P2XQ/words                    # list
curl -X POST -d '{"keys":["food-1/pho"]}' …/api/rooms/K7P2XQ/words   # mark played
curl -X PUT  -d '{"keys":[]}'             …/api/rooms/K7P2XQ/words   # reset the room
```

In `pnpm dev` the database is a local copy in `.wrangler/`. Delete that folder to start fresh.

## Deploy (Cloudflare, free plan)

Live at **https://spy-game.babyberry.workers.dev**: the Worker `spy-game` with the D1 database `spy-game`, both set in `wrangler.jsonc`.

**Automatic:** every push to `main` runs `.github/workflows/deploy.yml`, which tests, lints and deploys.
It needs two repository secrets (GitHub → Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN`: Cloudflare dashboard → My Profile → API Tokens → Create Token → template
  "Edit Cloudflare Workers", then add the permission *Account → D1 → Edit*.
- `CLOUDFLARE_ACCOUNT_ID`: shown on the Workers & Pages overview page.

**By hand** (after `pnpm cf:login` once):

```bash
pnpm run deploy
```

The table is created automatically on first use. The first deploy with online play also creates the `GameRoom` Durable Object (migration `v1` in `wrangler.jsonc`).
