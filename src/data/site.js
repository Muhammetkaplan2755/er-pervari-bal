/* Sitenin yayındaki tam adresi, sonunda / olmadan. Örnek: 'https://www.erpervaribal.com'
   Boşken: canonical/og:url yazılmaz, sitemap üretilmez; feed'ler "ALAN-ADI" yer tutucusuyla üretilir.
   Build sırasında ortam değişkeniyle de verilebilir:  SITE_URL=https://alanadi.com npm run build */
export const SITE_URL = 'https://pervaribal.com.tr'

export const BRAND = 'Er Pervari Bal'

/* Giriş videosu (scripts/film/video.mjs üretir). null iken girişte dükkân fotoğraflarından yapılan geçici film oynar.
   Örnek: { desktop: '/film/giris/giris-1920.mp4', mobile: '/film/giris/giris-720.mp4', poster: '/film/giris/poster.webp' } */
// Pexels Lisansı (ticari kullanım serbest, isim gerekmez): kovan girişi Robert Schwarz, petek MemorySlashVision, çiçek Kmeel.com, çerçeve 23 Audiovisual, bal kaşığı Aurelijus U. — pexels.com
export const HERO_VIDEO = { desktop: '/film/giris/giris-1920.mp4', mobile: '/film/giris/giris-720.mp4', poster: '/film/giris/poster.webp' }

// Çekim hazır olduğunda: { src: '/film/doga/doga-1920.mp4', mobile: '/film/doga/doga-720.mp4', poster: '/film/doga/poster.webp' }
export const NATURE_VIDEO = null

/* Ana sayfadaki ek video alanları (eski sipariş listesinin yeri). Video gelince src/poster doldurulur;
   boşken dükkân fotoğrafı üstünde "Video çok yakında" görünür. Başlıkları sahibi değiştirebilir. */
export const VIDEOS = [
  // Haber görüntüsü: GRT / İHA, "Dede mirası Pervari balı Gaziantep'te" (sahibin gönderdiği kayıt).
  { title: { tr: 'İş yerimiz haberde', en: 'Our shop in the news', ar: 'متجرنا في الأخبار' }, placeholder: 'galeri/dukkan-1', src: '/film/haber/haber.mp4', poster: '/film/haber/poster.webp' },
  { title: { tr: 'Kovanlarımızdan', en: 'From our hives', ar: 'من خلايانا' }, placeholder: 'galeri/dukkan-4', src: null, poster: null },
  { title: { tr: 'Petekten kavanoza', en: 'From comb to jar', ar: 'من الشمع إلى البرطمان' }, placeholder: 'galeri/dukkan-6', src: null, poster: null },
]
