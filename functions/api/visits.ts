interface KVNamespaceLike {
  get(key: string): Promise<string | null>
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>
}

interface PagesContext {
  request: Request
  env: {
    SARA_3D_VISITS: KVNamespaceLike
  }
}

const TOTAL_KEY = 'travelers:total'
const DEDUP_TTL_SECONDS = 86_400 // 24 hours

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input)
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export const onRequestGet = async ({ env }: PagesContext): Promise<Response> => {
  const raw = await env.SARA_3D_VISITS.get(TOTAL_KEY)
  const count = Number.parseInt(raw ?? '0', 10) || 0
  return json({ count })
}

export const onRequestPost = async ({ request, env }: PagesContext): Promise<Response> => {
  // Privacy-first 24h deduplication that also distinguishes devices behind the same NAT:
  // Combines CF-Connecting-IP + per-browser anonymous X-Traveler-Id (or User-Agent fallback)
  // with today's UTC date and stores ONLY an ephemeral 24h SHA-256 hash — zero raw IPs stored.
  const today = new Date().toISOString().slice(0, 10)
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown'
  const rawClientId = request.headers.get('x-traveler-id')?.slice(0, 64) ?? ''
  const ua = request.headers.get('user-agent')?.slice(0, 160) ?? ''
  const devicePart = rawClientId || ua

  const digest = await sha256Hex(`${today}|${ip}|${devicePart}`)
  const seenKey = `seen:${today}:${digest.slice(0, 32)}`

  const rawTotal = await env.SARA_3D_VISITS.get(TOTAL_KEY)
  const current = Number.parseInt(rawTotal ?? '0', 10) || 0

  const alreadySeen = await env.SARA_3D_VISITS.get(seenKey)
  if (alreadySeen) {
    return json({ count: current, counted: false })
  }

  const next = current + 1
  await Promise.all([
    env.SARA_3D_VISITS.put(seenKey, '1', { expirationTtl: DEDUP_TTL_SECONDS }),
    env.SARA_3D_VISITS.put(TOTAL_KEY, String(next)),
  ])

  return json({ count: next, counted: true })
}
