import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import { CATEGORIES, catalog, formatTL, priced } from '../data/catalog.js'
import { productInfo } from '../data/productInfo.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { productHref } from '../router.js'
import ProductStage from './vitrin/ProductStage.jsx'
import { photosOf } from './productPhotos.js'
import { reducedMotion } from '../motion/scroll.js'
import './Products.css'

/* Birden fazla fotoğraflı üründe: telefonda parmakla kaydırılır, farede üstüne gelince
   fotoğraflar sırayla değişir. Hareket azaltma açıksa geçiş animasyonsuz olur. */
function CardPhotos({ id, list }) {
  const track = useRef(null)
  const timer = useRef(null)
  const [idx, setIdx] = useState(0)
  useEffect(() => () => clearInterval(timer.current), [])

  const go = (i) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  const start = (e) => {
    if (e.pointerType !== 'mouse' || list.length < 2) return
    let i = 0
    const next = () => { i = (i + 1) % list.length; go(i) }
    next()
    timer.current = setInterval(next, 1400)
  }
  const stop = () => {
    clearInterval(timer.current)
    if (list.length > 1) go(0)
  }

  if (list.length < 2) return <ProductStage id={id} alt="" photo={list[0]} />
  return (
    <div className="lineup__slides" onPointerEnter={start} onPointerLeave={stop}>
      {/* dir=ltr: kaydırma konumu Arapça (RTL) sayfada da aynı hesaplanır */}
      <div className="lineup__track" ref={track} dir="ltr"
        onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {list.map((p) => <ProductStage key={p} id={id} alt="" photo={p} />)}
      </div>
      <span className="lineup__dots" aria-hidden="true">
        {list.map((p, i) => <i key={p} className={i === idx ? 'is-on' : ''} />)}
      </span>
    </div>
  )
}

/* Ürün kartından boyut seçilip sepete eklenebilir veya ürün ayrıntılarına gidilebilir. */
function LineupCard({ product }) {
  const { t, pick } = useI18n()

  const info = productInfo[product.id]
  const photos = photosOf(product, info)
  const shots = photos.real ? photos.list : []
  const { add } = useCart()
  const sizes = product.variants.filter(priced)
  const [sizeId, setSizeId] = useState(sizes[0]?.id)
  const variant = sizes.find((v) => v.id === sizeId) ?? sizes[0]
  const [added, setAdded] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  function onAdd() {
    add(product.id, variant.id, 1)
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1600)
  }

  let label = added ? t('ln.added') : t('shop.add')
  if (product.stock === 'out') label = t('shop.out')
  if (!variant) label = t('price.soon')

  return (
    <li className="lineup__card">
      <a className="lineup__media" href={productHref(product.id)} tabIndex={-1} aria-hidden="true">
        <CardPhotos id={product.id} list={shots} />
      </a>
      <div className="lineup__body">
      {product.stock !== 'in' && <span className={`lineup__badge badge--${product.stock}`}>{t(`shop.badge.${product.stock}`)}</span>}
      <h3 className="lineup__name">
        <a href={productHref(product.id)}>{pick(product.name)}</a>
      </h3>
      <p className="lineup__note">{pick(product.note)}</p>
      {sizes.length > 1 ? (
        <fieldset className="lineup__sizes lineup__choices">
          <legend className="sr-only">{pick(product.name)} — {t('ln.sizes')}</legend>
          {sizes.map((v) => (
            <label key={v.id}>
              <input type="radio" name={`lineup-${product.id}`} value={v.id}
                checked={v.id === variant.id} onChange={() => { setSizeId(v.id); setAdded(false) }} />
              {pick(v.label)}
            </label>
          ))}
        </fieldset>
      ) : (
        <p className="lineup__sizes">{variant ? pick(variant.label) : product.variants.map((v) => pick(v.label)).join(' · ')}</p>
      )}
      {variant && <p className="lineup__price" aria-live="polite">{formatTL(variant.price)}</p>}
      <div className="lineup__actions">
        <a className="store-link lineup__view" href={productHref(product.id)}>{t('pd.view')}</a>
        <button type="button" className="btn btn--ink" disabled={!variant || product.stock === 'out'} onClick={onAdd} aria-live="polite">{label}</button>
      </div>
      </div>
    </li>
  )
}

// "Tümü" ilk sekme: sipariş listesi kaldırıldı, tüm ürünler burada görünür (Balparmak "Tüm ürünler" gibi).
const TABS = [{ id: 'tumu', tr: 'Tümü', en: 'All', ar: 'الكل' }, ...CATEGORIES]

export default function Products() {
  const { t, pick } = useI18n()
  const [tab, setTab] = useState(TABS[0].id)
  const tabs = useRef([])

  // Menüdeki kategori bağlantıları (/#kat-<id>) ilgili sekmeyi açar.
  useEffect(() => {
    const open = () => {
      const id = window.location.hash.slice(1).replace(/^kat-/, '')
      if (!window.location.hash.startsWith('#kat-') || !TABS.some((c) => c.id === id)) return
      setTab(id)
      document.getElementById('urunler')?.scrollIntoView()
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  // Arrow keys move between tabs (WAI-ARIA tabs pattern, automatic activation).
  const onKey = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const rtl = document.documentElement.dir === 'rtl' ? -1 : 1
    const next = (i + step * rtl + TABS.length) % TABS.length
    setTab(TABS[next].id)
    tabs.current[next]?.focus()
  }

  const items = tab === 'tumu' ? catalog : catalog.filter((p) => p.category === tab)

  return (
    <section className="lineup theme-light" id="urunler" aria-labelledby="urunler-title">
      <header className="store-intro">
        <h2 className="store-title" id="urunler-title">{t('pr.title')}</h2>
        <p className="store-lede">{t('pr.desc')}</p>
      </header>

      <div className="lineup__tabs" role="tablist" aria-label={t('ln.tabs')}>
        {TABS.map((cat, i) => (
          <button
            key={cat.id}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`ln-tab-${cat.id}`}
            aria-selected={tab === cat.id}
            aria-controls="ln-panel"
            tabIndex={tab === cat.id ? 0 : -1}
            className={tab === cat.id ? 'is-on' : ''}
            onClick={() => setTab(cat.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {pick(cat)}
          </button>
        ))}
      </div>

      <div id="ln-panel" role="tabpanel" aria-labelledby={`ln-tab-${tab}`} className="lineup__panel">
        <ul className="lineup__row" key={tab}>
          {items.map((product) => <LineupCard key={product.id} product={product} />)}
        </ul>
      </div>
    </section>
  )
}
