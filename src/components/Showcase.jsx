import { CATEGORIES, SHIPPING, catalog, formatTL } from '../data/catalog.js'
import { gallery, showcase } from '../data/showcase.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { productHref } from '../router.js'
import { Bag, Pin, WhatsApp } from './icons.jsx'
import { photo } from './photo.js'
import './Showcase.css'

/* Kategori vitrinleri: büyük fotoğraf + anlatım + o kategorinin ürünleri (sırayla sağ/sol). */
export function Showcase() {
  const { pick } = useI18n()
  return (
    <section className="showcase theme-light" aria-label={pick({ tr: 'Kategoriler', en: 'Categories', ar: 'الفئات' })}>
      {showcase.map((s) => (
        <article key={s.cat} className="showcase__row" id={`vitrin-${s.cat}`}>
          <figure className="showcase__photo">
            <img {...photo(s.img)} sizes="(min-width: 900px) 50vw, 100vw" alt={pick(s.title)} loading="lazy" decoding="async" />
          </figure>
          <div className="showcase__copy">
            <p className="store-eyebrow">{pick(CATEGORIES.find((c) => c.id === s.cat))}</p>
            <h2 className="showcase__title">{pick(s.title)}</h2>
            <p className="showcase__body">{pick(s.body)}</p>
            <ul className="showcase__chips">
              {catalog.filter((p) => p.category === s.cat).map((p) => (
                <li key={p.id}><a href={productHref(p.id)}>{pick(p.name)}</a></li>
              ))}
            </ul>
            <a className="store-link" href={`#kat-${s.cat}`}>{pick({ tr: 'Sipariş listesine git', en: 'Go to the order list', ar: 'إلى قائمة الطلب' })}</a>
          </div>
        </article>
      ))}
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
    [Pin, pick({ tr: 'Dükkânımız', en: 'Our shop', ar: 'متجرنا' }), 'Bakırcılar Çarşısı No: 32A, Gaziantep'],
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
