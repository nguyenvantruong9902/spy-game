# Ai Là Gián Điệp? (Who's the Spy?)

A pass-and-play social deduction party game for 3–12 players on one phone.
Agents all get the same word; the spy gets a word close in meaning (Phở vs. Bún bò Huế) and doesn't know they're the spy.
Describe your word without saying it and vote players out one at a time. Agents win by removing every spy; spies win once agents are no more than spies.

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
- `worker/` — Cloudflare Worker: the room API (`api.ts`) storing played words in D1 (`store.ts`), and serving the game
- `src/data/packs/` — the word bank: one folder per type (places, food, jobs, animals, objects), each with several 100-word packs (`pack-1.ts`, `pack-2.ts`…) in Vietnamese + English, arranged in groups of near-meaning words. Each round picks a random unused word from all packs; the spy gets another word from the same group. Words already played are skipped until the bank runs out. To add a pack, create e.g. `places/pack-4.ts` and list it in `packs/index.ts`
- `src/i18n/strings.ts` — all UI text, Vietnamese and English
- `src/screens/` — Setup → Reveal → Discuss → Vote → Out (role shown, back to Discuss) … → Results

## Rooms

Played words are saved per **room code** (e.g. `K7P2XQ`) on the server, not in the browser.
Every phone using the same room skips the same words. The setup screen shows the room:
**Chia sẻ** shares a link (`…/?room=K7P2XQ`) and **Đổi phòng** joins another code or creates a new one.
Anyone who knows a code can read or reset its list, so codes keep groups apart but are not secret.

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

The table is created automatically on first use.
