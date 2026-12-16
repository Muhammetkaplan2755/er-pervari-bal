import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import worker, { withRange } from '../cloudflare/worker.js'

const file = () => new Response('0123456789', { headers: { 'content-type': 'video/mp4' } })
const ask = (range) => withRange(new Request('https://x.test/film/a.mp4', range ? { headers: { range } } : {}), file(), 10)

describe('withRange — Safari video parçaları', () => {
  it.each([
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=4-', '456789', 'bytes 4-9/10'],
    ['bytes=-3', '789', 'bytes 7-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
  ])('%s', async (range, body, contentRange) => {
    const r = await ask(range)
    expect(r.status).toBe(206)
    expect(r.headers.get('content-range')).toBe(contentRange)
    expect(r.headers.get('content-length')).toBe(String(body.length))
    expect(await r.text()).toBe(body)
  })
  it('Range yoksa tüm dosya, sınır dışıysa 416', async () => {
    const all = await ask()
    expect([all.status, all.headers.get('accept-ranges'), await all.text()]).toEqual([200, 'bytes', '0123456789'])
    expect((await ask('bytes=10-')).status).toBe(416)
  })
})

describe('worker', () => {
  const fetchPath = (path) => {
    let asked
    const env = { ASSETS: { fetch: async (r) => { asked = new URL(r.url).pathname; return new Response('ok') } } }
    return worker.fetch(new Request(`https://x.test${path}`), env).then((r) => ({ status: r.status, asked }))
  }
  it('parti ve panel alt adresleri kendi sayfasını açar, bilinmeyen api 404', async () => {
    expect((await fetchPath('/parti/ABC-1')).asked).toBe('/parti')
    expect((await fetchPath('/yonetim/siparisler')).asked).toBe('/yonetim')
    expect((await fetchPath('/api/yok')).status).toBe(404)
  })
  it('wrangler.jsonc içindeki her zamanlamanın bir görevi var', () => {
    const src = readFileSync('cloudflare/worker.js', 'utf8')
    const crons = JSON.parse(/"crons": (\[.*\])/.exec(readFileSync('wrangler.jsonc', 'utf8'))[1])
    expect(crons).toHaveLength(4)
    for (const c of crons) expect(src).toContain(`'${c}': [`)
  })
})
