/* Kurulum kontrolü: npm run kontrol
   .env.local / .env.development.local (ya da ortam) içindeki anahtarlarla
   Supabase, iyzico ve WhatsApp bağlantılarını dener; hiçbir anahtarı ekrana
   yazmaz, hiçbir şeyi değiştirmez, mesaj GÖNDERMEZ.
   Yayından önce:  npm run kontrol -- --canli            (yayın şartları zorunlu sayılır)
   Yayından sonra: npm run kontrol -- --site https://alanadi.com   (canlı siteyi dışarıdan dener) */
import { existsSync, readFileSync } from 'node:fs'
import { createHmac, randomBytes } from 'node:crypto'

for (const f of ['.env', '.env.local', '.env.development.local']) {
  if (!existsSync(f)) continue
  for (const line of readFileSync(f, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}
const E = process.env
const ARGS = process.argv.slice(2)
const CANLI = ARGS.includes('--canli')
const SITE_ARG = ARGS.includes('--site') ? (ARGS[ARGS.indexOf('--site') + 1] || '').replace(/\/$/, '') : ''
let fails = 0
const ok = (msg) => console.log(`  ✓ ${msg}`)
const bad = (msg) => { fails += 1; console.log(`  ✗ ${msg}`) }
const skip = (msg) => console.log(`  – ${msg}`)
const check = (cond, good, fail, soft = false) => (cond ? ok(good) : soft ? skip(fail) : bad(fail))
const sbHeaders = (key) => (key.startsWith('sb_') ? { apikey: key } : { apikey: key, authorization: `Bearer ${key}` })
const get = async (url, headers = {}) => {
  const res = await fetch(url, { headers })
  let body = null
  try { body = await res.json() } catch { /* not json */ }
  return { status: res.status, body }
}

/* ---------- Supabase ---------- */
console.log('\nSupabase (veritabanı + panel girişi)')
const sbUrl = (E.VITE_SUPABASE_URL || E.SUPABASE_URL || '').replace(/\/$/, '')
if (!sbUrl || !E.VITE_SUPABASE_ANON_KEY) {
  skip('VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY yok — panel kapalı, site products.js ile çalışır')
} else {
  try {
    const anon = sbHeaders(E.VITE_SUPABASE_ANON_KEY)
    const p = await get(`${sbUrl}/rest/v1/products?select=id,images&active=eq.true`, anon)
    if (p.status === 200 && Array.isArray(p.body)) {
      check(p.body.length, `ürünler okunuyor (${p.body.length} aktif ürün)`, 'ürün tablosu boş — supabase/seed.sql çalıştırılmalı')
    } else if (p.status === 400 && JSON.stringify(p.body).includes('images')) {
      bad('products.images sütunu yok — supabase/schema.sql dosyasını yeniden çalıştırın')
    } else bad(`ürünler okunamadı (HTTP ${p.status}) — schema.sql çalıştı mı, URL/anahtar doğru mu?`)

    const o = await get(`${sbUrl}/rest/v1/orders?select=id&limit=1`, anon)
    if (o.status === 200 && Array.isArray(o.body) && o.body.length === 0) ok('siparişler ziyaretçiye kapalı (RLS çalışıyor)')
    else if (o.status === 200 && o.body?.length) bad('DİKKAT: siparişler anon anahtarla okunabiliyor — RLS açık değil!')
    else if (o.status === 401 || o.status === 403) ok('siparişler ziyaretçiye kapalı (izin yok)')
    else skip(`sipariş tablosu kontrolü: HTTP ${o.status}`)

    if (!E.SUPABASE_SERVICE_ROLE_KEY) {
      bad('SUPABASE_SERVICE_ROLE_KEY yok — sipariş kaydı ve bildirimler çalışmaz')
    } else {
      const svc = sbHeaders(E.SUPABASE_SERVICE_ROLE_KEY)
      const a = await get(`${sbUrl}/rest/v1/admins?select=user_id`, svc)
      if (a.status !== 200) bad(`service_role anahtarı geçersiz ya da admins tablosu yok (HTTP ${a.status})`)
      else check(a.body.length, `${a.body.length} yönetici tanımlı`, 'admins tablosu boş — KURULUM-YONETIM.md adım 1.6')
      const s = await get(`${sbUrl}/rest/v1/settings?select=key,value`, svc)
      const nums = s.body?.find?.((r) => r.key === 'notify_numbers')?.value
      if (Array.isArray(nums)) check(nums.length, `${nums.length} bildirim numarası kayıtlı`, 'bildirim numarası yok — panel › Ayarlar', true)
      const c = await get(`${sbUrl}/rest/v1/orders?select=consent_at,legal_version&limit=1`, svc)
      check(c.status === 200, 'sipariş onay kanıtı sütunları var', 'consent_at / legal_version sütunu yok — supabase/guncelleme-guvenlik.sql çalıştırılmalı (yoksa sipariş kaydı başarısız olur)')
      const b = await get(`${sbUrl}/storage/v1/bucket/urunler`, svc)
      check(b.status === 200 && b.body?.public, 'fotoğraf deposu "urunler" hazır ve herkese açık', '"urunler" fotoğraf deposu yok — schema.sql yeniden çalıştırılmalı')
    }
  } catch (e) {
    bad(`Supabase'e bağlanılamadı: ${e.message}`)
  }
}

/* ---------- iyzico ---------- */
console.log('\niyzico (kartla ödeme)')
if (!E.IYZICO_API_KEY || !E.IYZICO_SECRET_KEY) {
  skip('IYZICO_API_KEY / IYZICO_SECRET_KEY yok — kartla ödeme kapalı')
} else {
  const base = (E.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com').replace(/\/$/, '')
  const path = '/payment/iyzipos/checkoutform/auth/ecom/detail'
  const payload = JSON.stringify({ locale: 'tr', token: 'kontrol-sahte-token' })
  const rnd = `${Date.now()}${randomBytes(4).toString('hex')}`
  const sig = createHmac('sha256', E.IYZICO_SECRET_KEY).update(rnd + path + payload).digest('hex')
  const auth = Buffer.from(`apiKey:${E.IYZICO_API_KEY}&randomKey:${rnd}&signature:${sig}`).toString('base64')
  try {
    const r = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `IYZWSv2 ${auth}`, 'x-iyzi-rnd': rnd }, body: payload }).then((x) => x.json())
    // Sahte token ile "bulunamadı" dönmesi anahtarların ve imzanın kabul edildiğini gösterir.
    if (r.errorCode === '1001' || /api bilgileri/i.test(r.errorMessage ?? '')) bad('iyzico anahtarları geçersiz')
    else if (/imza|signature/i.test(r.errorMessage ?? '')) bad('iyzico imzası reddedildi — gizli anahtarı kontrol edin')
    else ok(`iyzico anahtarları kabul edildi (${base.includes('sandbox') ? 'DENEME ortamı' : 'CANLI ortam'})`)
  } catch (e) {
    bad(`iyzico'ya bağlanılamadı: ${e.message}`)
  }
  check(E.VITE_KART_ODEME === '1', 'sepette kart seçeneği açık (VITE_KART_ODEME=1)', 'VITE_KART_ODEME=1 değil — sepette kart seçeneği görünmez', true)
}

/* ---------- WhatsApp ---------- */
console.log('\nWhatsApp (otomatik bildirimler)')
const cmb = (E.CALLMEBOT || '').split(',').map((p) => p.trim().split(':')).filter(([n, k]) => n && k)
if (!E.WHATSAPP_TOKEN || !E.WHATSAPP_PHONE_NUMBER_ID) {
  if (cmb.length) ok(`geçici bildirim (CallMeBot) ${cmb.length} numaraya ayarlı: ${cmb.map(([n]) => n).join(', ')} — denemek için panel › Ayarlar › Deneme bildirimi`)
  else if (E.CALLMEBOT) bad('CALLMEBOT anahtarı boş — biçim 905536635864:ANAHTAR')
  else skip('WhatsApp ayarı yok (CALLMEBOT ya da WHATSAPP_TOKEN) — bildirim gitmez')
} else {
  const v = E.WHATSAPP_API_VERSION || 'v23.0'
  const h = { authorization: `Bearer ${E.WHATSAPP_TOKEN}` }
  try {
    const n = await get(`https://graph.facebook.com/${v}/${E.WHATSAPP_PHONE_NUMBER_ID}?fields=display_phone_number,verified_name,quality_rating`, h)
    if (n.status === 200) ok(`gönderici numara: ${n.body.display_phone_number} (${n.body.verified_name})`)
    else bad(`numara okunamadı (HTTP ${n.status}): ${n.body?.error?.message ?? ''}`)
    if (E.WHATSAPP_WABA_ID) {
      const t = await get(`https://graph.facebook.com/${v}/${E.WHATSAPP_WABA_ID}/message_templates?fields=name,status,language&limit=100`, h)
      for (const name of ['siparis_bildirimi', 'haftalik_rapor']) {
        const row = t.body?.data?.find((x) => x.name === name)
        if (!row) bad(`şablon "${name}" yok — KURULUM-YONETIM.md adım 2.6`)
        else check(row.status === 'APPROVED', `şablon "${name}" onaylı`, `şablon "${name}" durumu: ${row.status}`)
      }
    } else {
      skip('şablon onayı kontrolü için WHATSAPP_WABA_ID ekleyin (isteğe bağlı)')
    }
  } catch (e) {
    bad(`Meta'ya bağlanılamadı: ${e.message}`)
  }
}

/* ---------- e-posta ---------- */
console.log('\nE-posta (sipariş onayı)')
if (!E.BREVO_API_KEY || !E.MAIL_FROM) {
  skip('BREVO_API_KEY / MAIL_FROM yok — kartlı siparişte onay e-postası gitmez')
} else {
  try {
    const a = await get('https://api.brevo.com/v3/account', { 'api-key': E.BREVO_API_KEY, accept: 'application/json' })
    check(a.status === 200, 'Brevo anahtarı geçerli', `Brevo anahtarı reddedildi (HTTP ${a.status})`)
    const s = await get('https://api.brevo.com/v3/senders', { 'api-key': E.BREVO_API_KEY, accept: 'application/json' })
    const sender = s.body?.senders?.find?.((x) => x.email?.toLowerCase() === E.MAIL_FROM.toLowerCase())
    check(sender?.active, `gönderici ${E.MAIL_FROM} doğrulanmış`, `gönderici ${E.MAIL_FROM} Brevo'da yok ya da doğrulanmamış`)
  } catch (e) {
    bad(`Brevo'ya bağlanılamadı: ${e.message}`)
  }
}

/* ---------- Telegram ---------- */
console.log('\nTelegram (sahibe bildirim)')
if (!E.TELEGRAM_BOT_TOKEN) {
  skip('TELEGRAM_BOT_TOKEN yok — Telegram bildirimi kapalı')
} else {
  try {
    const me = await get(`https://api.telegram.org/bot${E.TELEGRAM_BOT_TOKEN}/getMe`)
    check(me.body?.ok, `bot: @${me.body?.result?.username}`, 'Telegram bot anahtarı geçersiz')
    if (!E.TELEGRAM_CHAT_IDS) {
      const up = await get(`https://api.telegram.org/bot${E.TELEGRAM_BOT_TOKEN}/getUpdates`)
      const chats = [...new Map((up.body?.result ?? []).map((u) => u.message?.chat).filter(Boolean).map((c) => [c.id, c])).values()]
      if (chats.length) bad(`TELEGRAM_CHAT_IDS boş — bota yazan sohbetler: ${chats.map((c) => `${c.id} (${c.first_name ?? c.title ?? ''})`).join(', ')} → bunu .env dosyasına yazın`)
      else bad('TELEGRAM_CHAT_IDS boş — önce Telegram\'da bota bir mesaj yazın, sonra npm run kontrol\'ü tekrar çalıştırın')
    } else ok(`bildirim gidecek sohbet sayısı: ${E.TELEGRAM_CHAT_IDS.split(',').length}`)
  } catch (e) {
    bad(`Telegram'a bağlanılamadı: ${e.message}`)
  }
}

/* ---------- veritabanı güncellemeleri (supabase/migrations) ---------- */
if (sbUrl && E.SUPABASE_SERVICE_ROLE_KEY) {
  console.log('\nVeritabanı güncellemeleri (supabase/migrations)')
  const svc = sbHeaders(E.SUPABASE_SERVICE_ROLE_KEY)
  const MIGRATIONS = [
    ['20261124_01_odeme_eslestirme', 'orders?select=provider_token&limit=0'],
    ['20261125_01_stok', 'inventory?select=qty&limit=0'],
    ['20261125_02_iade', 'orders?select=refunded&limit=0'],
    ['20261125_03_kargo', 'orders?select=carrier&limit=0'],
    ['20261126_01_roller_kayit', 'audit_log?select=id&limit=0'],
  ]
  try {
    for (const [name, path] of MIGRATIONS) {
      const r = await get(`${sbUrl}/rest/v1/${path}`, svc)
      check(r.status === 200, `${name} çalıştırılmış`, `${name}.sql çalıştırılmamış — Supabase › SQL Editor`)
    }
    const b = await get(`${sbUrl}/storage/v1/bucket/yedekler`, svc)
    check(b.status === 200 && b.body?.public === false, '20261125_04_yedek çalıştırılmış (gizli yedek deposu)', '20261125_04_yedek.sql çalıştırılmamış ya da yedek deposu herkese açık')
  } catch (e) {
    bad(`veritabanı kontrol edilemedi: ${e.message}`)
  }
}

/* ---------- yayın şartları (--canli ile zorunlu) ---------- */
console.log(`\nYayın şartları${CANLI ? '' : ' (bilgi; yayından önce: npm run kontrol -- --canli)'}`)
const siteFile = readFileSync('src/data/site.js', 'utf8').match(/SITE_URL\s*=\s*'([^']*)'/)?.[1] || ''
const siteUrl = (E.SITE_URL || siteFile).replace(/\/$/, '')
check(/^https:\/\/[^/]+\.[a-z]{2,}$/i.test(siteUrl), `site adresi: ${siteUrl}`, 'SITE_URL yok — Netlify ortam değişkeni SITE_URL=https://alanadi.com (canonical, sitemap, ürün feed\'leri için)', !CANLI)
const teyit = (readFileSync('src/data/legal.js', 'utf8').match(/^export const SELLER = \{[\s\S]*?^\}/m)?.[0].match(/\[TEYİT/g) || []).length
check(teyit === 0, 'satıcı bilgileri dolu (src/data/legal.js)', `satıcı bilgilerinde ${teyit} TEYİT alanı boş (unvan, vergi no, e-posta…) — yasal sayfalar ve sözleşme için ZORUNLU`, !CANLI)
if (E.VITE_KART_ODEME === '1') {
  const live = /^https:\/\/api\.iyzipay\.com\/?$/.test(E.IYZICO_BASE_URL || '')
  check(live, 'iyzico CANLI ortam', 'kart ödemesi açık ama iyzico DENEME ortamında — canlıda IYZICO_BASE_URL=https://api.iyzipay.com ve canlı anahtarlar', !CANLI)
}
check(/:\S{4,}/.test(E.CALLMEBOT || '') || E.WHATSAPP_TOKEN || (E.TELEGRAM_BOT_TOKEN && E.TELEGRAM_CHAT_IDS),'sipariş bildirimi kanalı tanımlı', 'hiçbir bildirim kanalı yok (CallMeBot / WhatsApp / Telegram) — sipariş gelince haber gelmez', !CANLI)
check(E.NETLIFY_BUILD_HOOK, 'NETLIFY_BUILD_HOOK tanımlı (panel "Siteye yayınla")', 'NETLIFY_BUILD_HOOK yok — "Siteye yayınla" düğmesi çalışmaz (yerelde normal)', true)

/* ---------- canlı site (--site https://alanadi.com) ---------- */
if (SITE_ARG) {
  console.log(`\nCanlı site: ${SITE_ARG}`)
  try {
    const home = await fetch(SITE_ARG, { redirect: 'follow' })
    const html = await home.text()
    check(home.status === 200, 'ana sayfa açılıyor', `ana sayfa HTTP ${home.status}`)
    check(html.includes(`<link rel="canonical" href="${SITE_ARG}`), 'canonical adres alan adıyla yazılmış', 'canonical yok ya da farklı adres — SITE_URL ayarlanıp yeniden yayınlanmalı')
    const h = home.headers
    check(/default-src 'self'/.test(h.get('content-security-policy') || ''), 'güvenlik başlığı (CSP) var', 'CSP başlığı yok — public/_headers yayınlanmamış')
    check(h.get('strict-transport-security'), 'HTTPS zorunlu (HSTS)', 'HSTS başlığı yok')
    const http = await fetch(SITE_ARG.replace(/^https:/, 'http:'), { redirect: 'manual' })
    check([301, 302, 307, 308].includes(http.status) && (http.headers.get('location') || '').startsWith('https://'), 'http → https yönleniyor', `http adresi https'e yönlenmiyor (HTTP ${http.status})`)
    const sm = await fetch(`${SITE_ARG}/sitemap.xml`)
    check(sm.status === 200 && (await sm.text()).includes(SITE_ARG), 'sitemap.xml hazır', 'sitemap.xml yok ya da alan adı yanlış')
    const rb = await (await fetch(`${SITE_ARG}/robots.txt`)).text()
    check(rb.includes(`Sitemap: ${SITE_ARG}/sitemap.xml`), 'robots.txt site haritasını gösteriyor', 'robots.txt içinde Sitemap satırı yok')
    const nf = await fetch(`${SITE_ARG}/olmayan-sayfa-${randomBytes(3).toString('hex')}`)
    check(nf.status === 404, 'bilinmeyen sayfa 404 dönüyor', `bilinmeyen sayfa HTTP ${nf.status} (404 olmalı)`)
    const adm = await fetch(`${SITE_ARG}/yonetim`)
    check(adm.status === 200, 'yönetici paneli sayfası açılıyor', `/yonetim HTTP ${adm.status}`)
    // Sipariş ucu çalışıyor ve başka siteden gelen isteği reddediyor mu (hiçbir şey kaydedilmez):
    const fn = await fetch(`${SITE_ARG}/api/siparis`, { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://baska-site.example' }, body: '{}' })
    check(fn.status === 403, 'sipariş fonksiyonu çalışıyor ve yabancı siteyi reddediyor', `/api/siparis beklenmeyen yanıt (HTTP ${fn.status}; 403 olmalı) — Netlify Functions yayınlanmış mı?`)
    const pay = await fetch(`${SITE_ARG}/api/odeme-baslat`)
    check(pay.status === 405, 'ödeme fonksiyonu yayında', `/api/odeme-baslat HTTP ${pay.status} (405 olmalı)`)
  } catch (e) {
    bad(`canlı siteye bağlanılamadı: ${e.message}`)
  }
}

console.log(fails ? `\n${fails} sorun var.\n` : '\nHer şey yolunda.\n')
process.exitCode = fails ? 1 : 0
