# Er Pervari Bal — siteyi yayına alma rehberi

Sırayla gidin. Her adımın sonunda ne göreceğiniz yazıyor. Takılırsanız o adımda durun.
Teknik ayarlar projede hazır (`wrangler.jsonc`, `cloudflare/worker.js`, `public/_headers`); sizin yapacağınız hesap açmak ve değer girmek.

> **Gizli anahtarlar** yalnızca Cloudflare'ın "Variables and Secrets" ekranına (tür: **Secret**) ve bilgisayardaki `.env.development.local` dosyasına yazılır. Sohbete, e-postaya, GitHub'a asla.

---

## 0. Yayından önce bitmesi gerekenler (yasal)

Bunlar olmadan site açılabilir ama **satış yapılmamalı**:

1. `src/data/legal.js` içindeki satıcı bilgileri: unvan, e-posta, vergi dairesi, vergi/T.C. no, MERSİS (varsa), kargoya verme süresi. Gerçek bilgileri bana iletin, ben yazayım.
2. ETBİS kaydı (e-ticaret bilgi sistemi) — https://www.eticaret.gov.tr
3. Gıda işletmesi kayıt belgesi (İl Tarım ve Orman Müdürlüğü) — bal satışı için.
4. Fatura: mali müşavirle e-arşiv konusunu netleştirin (HANDOFF.md, "E-fatura ve kargo entegrasyonu").
5. KVKK metnindeki iki TEYİT notu (yurt dışı aktarım, 30 günlük süre) için avukat görüşü.

Kontrol: `npm run kontrol -- --canli` → "satıcı bilgileri dolu" satırı ✓ olmalı.

## 1. Alan adı

1. Alan adını alın (ör. `erpervaribal.com` ya da `.com.tr` — müsaitliğe bakın; fiyat TEYİT). Herhangi bir alan adı firmasından alınabilir.
2. Şimdilik başka bir şey yapmayın; DNS 4. adımda Cloudflare'a geçecek.

## 2. Cloudflare'a bağlama (ilk yayın, deneme adresiyle)

1. https://dash.cloudflare.com/sign-up → ücretsiz hesap açın. Kart istemez.
2. **Workers & Pages → Create → Import a repository** → GitHub'ı bağlayın → `er-pervari-bal` deposunu seçin.
3. Ayarlar:
   - Project name: `er-pervari-bal` (değiştirmeyin, `wrangler.jsonc` ile aynı olmalı)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Aynı ekranda **Build variables** bölümüne (yalnızca build sırasında okunur) ekleyin:

| Build değişkeni | Ne |
|---|---|
| `VITE_SUPABASE_URL` | Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable (anon) anahtar |
| `VITE_KART_ODEME` | `1` yalnızca 6. adım bitince; o zamana kadar **hiç eklemeyin** |

5. **Deploy**. Birkaç dakika sonra `https://er-pervari-bal.….workers.dev` adresinde site açılır.
6. Worker → **Settings → Variables and Secrets** → çalışma zamanı değerlerini ekleyin. Gizli olanlarda tür **Secret** olsun:

| Değişken | Ne | Tür |
|---|---|---|
| `SUPABASE_URL` | Supabase Project URL | Text |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret (service_role) anahtar | **Secret** |
| `PUBLIC_ORIGIN` | `https://pervaribal.com.tr` | Text |
| `IYZICO_API_KEY`, `IYZICO_SECRET_KEY` | iyzico anahtarları | **Secret** |
| `IYZICO_BASE_URL` | deneme: `https://sandbox-api.iyzipay.com` · canlı: `https://api.iyzipay.com` | Text |
| `CALLMEBOT` | `905XXXXXXXXX:ANAHTAR` (WhatsApp bildirimi) | **Secret** |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_IDS` | Telegram bildirimi ve acil uyarılar | **Secret** / Text |
| `BREVO_API_KEY` / `MAIL_FROM`, `MAIL_FROM_NAME`, `MAIL_REPLY_TO` | sipariş e-postası | **Secret** / Text |
| `BUILD_HOOK` | 5. adımda oluşturulacak adres | **Secret** |
| `RETENTION_DAYS` | `30` (isteğe bağlı) | Text |

Netlify'da hangileri varsa yalnızca onları girin. Netlify gizli değerleri geri göstermiyorsa Supabase için: Supabase → Project Settings → API Keys.

Kontrol: deneme adresinde ana sayfa, ürünler, sepet ve `/yonetim` açılıyor (giriş için 3. adım gerekir).

## 3. Supabase giriş adresleri

Supabase → **Authentication → URL Configuration**:
- **Site URL**: `https://alanadiniz.com`
- **Redirect URLs**: `https://alanadiniz.com/yonetim` ve deneme için `https://er-pervari-bal.….workers.dev/yonetim`

Kontrol: panelde "Şifremi unuttum" e-postasındaki bağlantı sitenize döner.

## 4. Alan adını bağlama

Alan adı Güzel Hosting'de kalır; yalnızca DNS yönetimi (nameserver) Cloudflare'a geçer.

1. Cloudflare → **Add a domain** → `pervaribal.com.tr` → **Free** plan.
2. Cloudflare mevcut kayıtları listeler. Şu ikisini **silin** (eski Netlify kayıtları):
   - `A` · `pervaribal.com.tr` → `75.2.60.5`
   - `CNAME` · `www` → `pervaribal.netlify.app`
3. Şu kayıt **kalsın**; listede yoksa Güzel Hosting'deki DNS sayfasından aynen ekleyin:
   - `TXT` · `pervaribal.com.tr` → `google-site-verification=…` (Search Console doğrulaması)
4. Cloudflare iki nameserver adresi verir. Güzel Hosting → alan adı → **Nameserver (NS) ayarları** → eski dört adresi silip bu ikisini yazın. Geçiş çoğu zaman birkaç saat, en çok 24–48 saat sürer.
5. Cloudflare'da alan adı **Active** olunca: Workers & Pages → `er-pervari-bal` → **Settings → Domains & Routes → Add → Custom domain** → önce `pervaribal.com.tr`, sonra `www.pervaribal.com.tr`. HTTPS kendiliğinden gelir.
6. Alan adı → **SSL/TLS → Edge Certificates → Always Use HTTPS**: açık.
7. Alan adı → **Rules → Templates → Redirect from WWW to root** → kaydedin.

Kontrol: `npm run kontrol -- --site https://pervaribal.com.tr` → canonical, sitemap, robots, güvenlik başlıkları, http→https, fonksiyonlar ✓.

Her şey ✓ olunca Netlify'daki projeyi **durdurun ya da silin**. Kalırsa kotası yenilendiğinde zamanlanmış görevleri (haftalık rapor, yedek) o da çalıştırır, mesajlar iki kez gelir.

## 5. "Siteye yayınla" düğmesi

Cloudflare → Workers & Pages → `er-pervari-bal` → **Settings → Builds → Deploy Hooks** → ad: `panel`, dal: `main` → **Create**. Çıkan adresi **Variables and Secrets** bölümüne `BUILD_HOOK` adıyla **Secret** olarak ekleyin.

Kontrol: panelde bir ürün fiyatını değiştirip "Siteye yayınla" → birkaç dakika sonra sitede yeni fiyat.

## 6. Kartla ödemeyi açma (yalnızca 0. adım bitince)

1. iyzico'ya canlı üye işyeri başvurusu yapın; istenen belgeleri başvuru ekranı söyler (site adresi ve sitedeki yasal sayfalar incelenir). Onay gelince canlı panelden (merchant.iyzipay.com) anahtarları alın.
2. Cloudflare'da `IYZICO_API_KEY`, `IYZICO_SECRET_KEY` canlı değerlerle, `IYZICO_BASE_URL=https://api.iyzipay.com`; build değişkenlerine `VITE_KART_ODEME=1` → yeniden yayınla.
3. iyzico canlı panelindeki bildirim (webhook) adresi ayarına: `https://alanadiniz.com/api/iyzico-bildirim`
4. Küçük tutarlı gerçek bir kart siparişi verin → panelde "Ödendi" görün → panelden **iade** edin → kartınıza iade geldiğini görün.

Kontrol: `npm run kontrol -- --canli` (canlı anahtarlar `.env.development.local`'da değilse iyzico satırı uyarı verir; asıl kontrol 4. maddedeki gerçek deneme).

## 7. Son kontroller

- WhatsApp ile bir deneme siparişi → bildirim geldi mi (CallMeBot / Telegram)?
- Panel → Ayarlar → **Deneme bildirimi gönder**.
- Panel → Ayarlar → **Şimdi yedek al** → listede görünüyor mu?
- Kendi hesabınızda **iki adımlı doğrulamayı** açın; çalışan eklediyseniz onlarınkini de.
- Google: Search Console'a alan adını ekleyin ve `sitemap.xml` gönderin; İşletme Profili'ne site adresini yazın (GOOGLE-GORUNURLUK.md, bölüm 6).

## Yayından sonra sizi otomatik bekleyenler

- Her 15 dakikada yarım kalan kart ödemeleri eşleştirilir.
- Her gece tamamlanmamış siparişlerin kişisel verisi 30 gün sonra silinir; işlem kaydı 1 yıl tutulur.
- Her pazar gece veritabanı yedeği alınır (son 8).
- Her pazartesi 09:00 haftalık özet gelir (bildirim kanalı açıksa).
