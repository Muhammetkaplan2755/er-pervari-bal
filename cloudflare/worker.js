/* Cloudflare Worker: site dosyaları (dist) + /api uçları + zamanlanmış görevler. Ayar: wrangler.jsonc.
   İş mantığı server/ içinde; burası yalnızca Netlify/Vercel adaptörlerinin Cloudflare karşılığı. */
import { adminAction, sendWeeklyReport } from '../server/admin.js'
import { json } from '../server/catalog-live.js'
import { anonymizeStale, backupNow } from '../server/maintenance.js'
import { recordWhatsAppOrder } from '../server/orders.js'
import { finishPayment, startPayment } from '../server/payment.js'
import { handleIyzicoWebhook, reconcilePayments } from '../server/reconcile.js'
import { alertOwner } from '../server/whatsapp.js'

const API = {
  '/api/odeme-baslat': startPayment,
  '/api/odeme-sonuc': finishPayment,
  '/api/iyzico-bildirim': handleIyzicoWebhook,
  '/api/siparis': recordWhatsAppOrder,
}

/* Safari videoyu yalnızca parça parça (Range → 206) oynatır; Cloudflare statik dosyada bunu yapmaz.
   size: dosya boyutu (ASSETS yanıtında content-length yok; scripts/prerender.mjs boyutlar.json'a yazar). */
export async function withRange(request, res, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '')
  if (res.status !== 200 || !size) return res
  const headers = new Headers(res.headers)
  headers.set('accept-ranges', 'bytes')
  if (!m || (!m[1] && !m[2])) return new Response(res.body, { status: 200, headers })
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]))
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1
  if (start > end) {
    await res.body?.cancel()
    return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } })
  }
  headers.set('content-range', `bytes ${start}-${end}/${size}`)
  headers.set('content-length', String(end - start + 1))
  if (request.method === 'HEAD') return new Response(null, { status: 206, headers })
  let at = 0
  const cut = new TransformStream({
    transform(chunk, out) {
      const part = chunk.subarray(Math.max(0, start - at), Math.max(0, end + 1 - at))
      at += chunk.byteLength
      if (part.byteLength) out.enqueue(part)
      if (at > end) out.terminate()
    },
  })
  // Bitiş baytından sonra kaynak akış iptal edilir; bu beklenen bir durumdur.
  res.body.pipeTo(cut.writable).catch(() => {})
  return new Response(cut.readable, { status: 206, headers })
}

const JOBS = {
  '*/15 * * * *': ['ödeme eşleştirme', reconcilePayments],
  '0 0 * * *': ['kvkk temizlik', anonymizeStale],
  '0 6 * * MON': ['haftalık rapor', sendWeeklyReport],
  '0 2 * * SUN': ['haftalık yedek', async () => {
    try {
      return await backupNow()
    } catch (e) {
      await alertOwner(`⚠️ Er Pervari Bal: haftalık yedek alınamadı (${e.message.slice(0, 120)}).`)
      throw e
    }
  }],
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const path = url.pathname.replace(/\/$/, '')
    if (path.startsWith('/api/')) {
      const handler = API[path] ?? (/^\/api\/yonetim\/[^/]+$/.test(path) ? adminAction : null)
      if (!handler) return json(404, { error: 'not-found' })
      // cf-connecting-ip: Cloudflare'ın tespit ettiği gerçek ziyaretçi IP'si (istemci değiştiremez).
      return handler(request, { ip: request.headers.get('cf-connecting-ip') })
    }
    if (path.endsWith('.mp4')) {
      const sizes = await (await env.ASSETS.fetch(new URL('/film/boyutlar.json', url))).json()
      return withRange(request, await env.ASSETS.fetch(new Request(url, { method: request.method })), sizes[path])
    }
    // Parti kodları (QR) ve panel alt adresleri önceden bilinmez; kendi sayfalarının HTML'i açılır.
    const page = /^\/(parti|yonetim)\//.exec(path)
    return env.ASSETS.fetch(page ? new Request(new URL(`/${page[1]}`, url), request) : request)
  },

  async scheduled(event) {
    const [name, run] = JOBS[event.cron]
    console.log(name, JSON.stringify(await run()))
  },
}
