import { handleApi } from './api'
import { D1Store } from './store'

interface Env {
  /** D1 database holding each room's played words (see wrangler.jsonc). */
  DB: D1Database
  /** The built game (dist/client), served by Cloudflare. */
  ASSETS: Fetcher
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname.startsWith('/api/')) return handleApi(request, new D1Store(env.DB))
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
