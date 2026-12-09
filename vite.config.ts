import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // cloudflare(): runs worker/ (the room API) in `pnpm dev` with a local D1 database,
  // and builds the game + Worker for `pnpm run deploy`. Config: wrangler.jsonc.
  plugins: [react(), cloudflare()],
  server: { host: true }, // reachable from your phone on the same Wi-Fi
})
