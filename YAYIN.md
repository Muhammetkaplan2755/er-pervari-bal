# Er Pervari Bal — siteyi yayına alma rehberi

Sırayla gidin. Her adımın sonunda ne göreceğiniz yazıyor. Takılırsanız o adımda durun.
Teknik ayarlar projede hazır (`netlify.toml`, `public/_redirects`, `public/_headers`); sizin yapacağınız hesap açmak ve değer girmek.

> **Gizli anahtarlar** yalnızca Netlify'ın "Environment variables" ekranına ve bilgisayardaki `.env.development.local` dosyasına yazılır. Sohbete, e-postaya, GitHub'a asla.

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
2. Şimdilik başka bir şey yapmayın; DNS ayarını 4. adımda Netlify söyleyecek.

## 2. Netlify'a bağlama (ilk yayın, deneme adresiyle)

1. https://app.netlify.com → GitHub ile giriş → **Add new site → Import an existing project → GitHub** → `er-pervari-bal` deposunu seçin.
2. Build ayarlarına dokunmayın (`netlify.toml`'dan okunur: `npm run build`, klasör `dist`).
3. **Deploy**'a basmadan önce **Environment variables** ekleyin (aşağıdaki tablo). Değerleri `.env.development.local` dosyanızdan kopyalayın; iyzico için 6. adıma kadar DENEME anahtarları kalsın.

| Değişken | Ne | Gizli |
|---|---|---|
| `VITE_SUPABASE_URL` | Supabase Project URL | hayır |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable (anon) anahtar | hayır |
| `SUPABASE_URL` | Supabase Project URL (aynısı) | hayır |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret (service_role) anahtar | **EVET** |
| `SITE_URL` | `https://alanadiniz.com` (4. adımdan sonra) | hayır |
| `PUBLIC_ORIGIN` | `SITE_URL` ile aynı | hayır |
| `VITE_KART_ODEME` | `1` yalnızca 6. adım bitince; o zamana kadar **hiç eklemeyin** | hayır |
| `IYZICO_API_KEY`, `IYZICO_SECRET_KEY` | iyzico anahtarları | **EVET** |
| `IYZICO_BASE_URL` | deneme: `https://sandbox-api.iyzipay.com` · canlı: `https://api.iyzipay.com` | hayır |
| `CALLMEBOT` | `905536635864:ANAHTAR` (WhatsApp bildirimi) | **EVET** |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_IDS` | Telegram bildirimi ve acil uyarılar | **EVET** / hayır |
| `NETLIFY_BUILD_HOOK` | 5. adımda oluşturulacak adres | **EVET** |
| `RETENTION_DAYS` | `30` (isteğe bağlı) | hayır |
| `BREVO_API_KEY`, `MAIL_FROM`, `MAIL_FROM_NAME`, `MAIL_REPLY_TO` | sipariş e-postası (Brevo açılınca) | **EVET** / hayır |

Gizli olanları eklerken Netlify'da **"Contains secret values"** kutusunu işaretleyin.

4. **Deploy site**. Birkaç dakika sonra `https://...netlify.app` adresinde site açılır.
   - Build "secrets scanning" hatasıyla durursa: hata mesajındaki değişken adını bana iletin (değerini değil).

Kontrol: deneme adresinde ana sayfa, ürünler, sepet ve `/yonetim` girişi çalışıyor.

## 3. Supabase giriş adresleri

Supabase → **Authentication → URL Configuration**:
- **Site URL**: `https://alanadiniz.com`
- **Redirect URLs**: `https://alanadiniz.com/yonetim` ve deneme için `https://...netlify.app/yonetim`

Kontrol: panelde "Şifremi unuttum" e-postasındaki bağlantı sitenize döner.

## 4. Alan adını bağlama

1. Netlify → site → **Domain management → Add a domain** → alan adınızı yazın.
2. Netlify'ın gösterdiği DNS kayıtlarını alan adı firmanızın paneline girin (ya da Netlify DNS'e geçin). Yayılması birkaç saat sürebilir.
3. HTTPS sertifikası kendiliğinden gelir (Netlify → **HTTPS**, "Let's Encrypt").
4. `SITE_URL` ve `PUBLIC_ORIGIN` değişkenlerini gerçek adresle girin → **Deploys → Trigger deploy**.

Kontrol: `npm run kontrol -- --site https://alanadiniz.com` → canonical, sitemap, robots, güvenlik başlıkları, http→https, fonksiyonlar ✓.

## 5. "Siteye yayınla" düğmesi

Netlify → **Site configuration → Build & deploy → Build hooks → Add build hook** (ad: `panel`). Çıkan adresi `NETLIFY_BUILD_HOOK` olarak ekleyin (gizli) → yeniden yayınlayın.

Kontrol: panelde bir ürün fiyatını değiştirip "Siteye yayınla" → birkaç dakika sonra sitede yeni fiyat.

## 6. Kartla ödemeyi açma (yalnızca 0. adım bitince)

1. iyzico'ya canlı üye işyeri başvurusu yapın; istenen belgeleri başvuru ekranı söyler (site adresi ve sitedeki yasal sayfalar incelenir). Onay gelince canlı panelden (merchant.iyzipay.com) anahtarları alın.
2. Netlify'da `IYZICO_API_KEY`, `IYZICO_SECRET_KEY` canlı değerlerle, `IYZICO_BASE_URL=https://api.iyzipay.com`, `VITE_KART_ODEME=1` → yeniden yayınla.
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
