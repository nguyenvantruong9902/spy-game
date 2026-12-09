import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Vite's devtools panel is off: its inline loader script breaks under the Cloudflare plugin
  // ("No matching HTML proxy module found").
  devtools: false,
  // cloudflare(): runs worker/ (the room API) in `pnpm dev` with a local D1 database,
  // and builds the game + Worker for `pnpm run deploy`. Config: wrangler.jsonc.
  plugins: [react(), cloudflare()],
  server: { host: true }, // reachable from your phone on the same Wi-Fi
})
