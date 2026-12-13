import { CATEGORIES, SHIPPING, catalog, formatTL } from '../data/catalog.js'
import { gallery, showcase } from '../data/showcase.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { productHref } from '../router.js'
import { Bag, Pin, WhatsApp } from './icons.jsx'
import { photo } from './photo.js'
import './Showcase.css'

/* Kategori vitrinleri: fotoğraf kareleri; fotoğraf kategoriye (ya da gösterdiği ürüne) gider.
   Altında yalnızca sahibin istediği metin: kahvede menengiç açıklaması, kahvaltılıkta ürün adı. */
export function Showcase() {
  const { pick } = useI18n()
  return (
    <section className="showcase theme-light" aria-label={pick({ tr: 'Kategoriler', en: 'Categories', ar: 'الفئات' })}>
      {showcase.map((s) => {
        const product = s.product && catalog.find((p) => p.id === s.product)
        const name = pick(product ? product.name : CATEGORIES.find((c) => c.id === s.cat))
        return (
          <figure key={s.cat} className="showcase__tile" id={`vitrin-${s.cat}`}>
            <a className="showcase__photo" href={product ? productHref(product.id) : `/#kat-${s.cat}`}>
              <img {...photo(s.img)} sizes="(min-width: 800px) 50vw, 100vw" alt={name} loading="lazy" decoding="async" />
            </a>
            {s.body && <figcaption className="showcase__body">{pick(s.body)}</figcaption>}
            {!s.body && product && <figcaption className="showcase__name">{name}</figcaption>}
          </figure>
        )
      })}
    </section>
  )
}

/* Dükkândan kareler: sahibin çektiği dükkân fotoğrafları. */
export function ShopGallery() {
  const { pick } = useI18n()
  return (
    <section className="gallery theme-light" aria-labelledby="galeri-title">
      <header className="store-intro">
        <h2 className="store-title" id="galeri-title">{pick(gallery.title)}</h2>
        <p className="store-lede">{pick(gallery.lede)}</p>
      </header>
      <ul className="gallery__grid">
        {gallery.photos.map((name) => (
          <li key={name}>
            <img {...photo(name)} sizes="(min-width: 900px) 20vw, 50vw" alt={pick(gallery.alt)} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  )
}

/* Güven şeridi: yalnızca sitede zaten geçerli olan bilgiler (adres, sipariş yolu, kargo, ödeme). */
export function TrustStrip() {
  const { t, pick } = useI18n()
  const items = [
    [Pin, pick({ tr: 'İş yerimiz', en: 'Our shop', ar: 'متجرنا' }), 'Bakırcılar Çarşısı No: 32A, Gaziantep'],
    [WhatsApp, pick({ tr: 'WhatsApp’tan sipariş', en: 'Order on WhatsApp', ar: 'اطلب عبر واتساب' }), pick({ tr: 'Sorunuzu yazın; siparişinizi WhatsApp’tan onaylıyoruz.', en: 'Send us your question; we confirm orders on WhatsApp.', ar: 'أرسل سؤالك؛ نؤكد الطلبات عبر واتساب.' })],
    [Bag, t('pd.shipTitle'), `${t('pd.shipFee', formatTL(SHIPPING.fee), formatTL(SHIPPING.freeOver))} ${t('pd.shipTime')}`],
    [Bag, t('pd.payTitle'), t('pd.pay')],
  ]
  return (
    <section className="trust theme-light" aria-label={pick({ tr: 'Alışveriş bilgileri', en: 'Shopping info', ar: 'معلومات التسوق' })}>
      <ul>
        {items.map(([Icon, title, body], i) => (
          <li key={i}>
            <Icon aria-hidden="true" />
            <strong>{title}</strong>
            <span>{body}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
