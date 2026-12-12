import { useEffect, useRef, useState } from 'react'
import { useCart } from '../cart/CartContext.jsx'
import { CATEGORIES, SHIPPING, WHATSAPP_DISPLAY, WHATSAPP_LINK, formatTL } from '../data/catalog.js'
import { LANGS, useI18n } from '../i18n/I18nContext.jsx'
import { pageHref } from '../router.js'
import { Bag, Close, Menu, WhatsApp } from './icons.jsx'
import './Navbar.css'

const links = [
  { key: 'nav.story', href: '/#hikaye' },
  { key: 'nav.karakovan', href: '/#karakovan' },
  { key: 'nav.recipes', href: pageHref('tarifler') },
  { key: 'nav.journal', href: pageHref('gunluk') },
  { key: 'nav.faq', href: '/#sss' },
  { key: 'nav.visit', href: '/#dukkan' },
]

// Kategori şeridi: ürünler bölümünde ilgili sekmeyi açar (Products.jsx: #kat-<id>).
const catHref = (id) => `/#kat-${id}`

function LangSwitch({ className = '' }) {
  const { lang, setLang, t } = useI18n()
  return (
    <div className={`lang ${className}`} role="group" aria-label={t('nav.lang')}>
      {Object.entries(LANGS).map(([code, l]) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          aria-label={l.name}
          onClick={() => setLang(code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

/* Mağaza başlığı: ince duyuru şeridi (adres + WhatsApp), beyaz ana bar (logo, dil, sipariş, sepet)
   ve koyu kahve kategori şeridi. Ana bar ile kategori şeridi sayfanın üstüne yapışık kalır. */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const cart = useCart()
  const { t, pick } = useI18n()
  const burgerRef = useRef(null)
  const sheetRef = useRef(null)
  const wasOpen = useRef(false)

  // Opening moves focus into the sheet; closing hands it back to the burger.
  useEffect(() => {
    if (open) sheetRef.current?.querySelector('a, button')?.focus()
    else if (wasOpen.current) burgerRef.current?.focus()
    wasOpen.current = open
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close the sheet on Escape, and when the viewport grows past the burger breakpoint.
  useEffect(() => {
    if (!open) return
    const mq = window.matchMedia('(min-width: 1080px)')
    const close = () => setOpen(false)
    const onKey = (e) => { if (e.key === 'Escape') close() }
    const onMq = (e) => { if (e.matches) close() }
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  return (
    <>
      <div className="topbar">
        {/* Kayan duyuru: ikinci kopya yalnızca döngüyü kesintisiz göstermek için (ekran okuyucuya gizli). */}
        <div className="topbar__marquee">
          {[false, true].map((copy) => (
            <p key={String(copy)} className="topbar__track" aria-hidden={copy || undefined}>
              <span>{t('top.ship', formatTL(SHIPPING.freeOver))}</span>
              <span lang="tr">Bakırcılar Çarşısı No: 32A, Gaziantep</span>
            </p>
          ))}
        </div>
        <a className="topbar__wa" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
          <WhatsApp aria-hidden="true" />
          <span dir="ltr">{WHATSAPP_DISPLAY}</span>
        </a>
      </div>

      <header className={`nav${open ? ' nav--open' : ''}`}>
        <div className="nav__bar">
          <a className="nav__brand" href="/">
            {/* Sahibin logosu (scripts/photos/logo.py ile zemini saydam). */}
            <img className="nav__logo" src="/images/logo/er-pervari-logo.webp" width="720" height="429" alt="Er Pervari Bal" fetchPriority="high" />
          </a>

          <div className="nav__actions">
            <LangSwitch className="nav__lang" />
            <a className="btn btn--ink nav__cta" href="/#urunler">{t('nav.order')}</a>
            <button
              className="nav__cart"
              type="button"
              aria-label={t('nav.cart', cart.count)}
              onClick={() => { setOpen(false); cart.open() }}
            >
              <Bag />
              {cart.count > 0 && <span className="nav__cart-count" aria-hidden="true">{cart.count}</span>}
            </button>
            <button
              ref={burgerRef}
              className="nav__burger"
              type="button"
              aria-controls="nav-sheet"
              aria-label={open ? t('nav.menuClose') : t('nav.menuOpen')}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        <nav className="nav__cats" aria-label={t('nav.primary')}>
          <ul>
            {CATEGORIES.map((cat) => (
              <li key={cat.id}><a href={catHref(cat.id)}>{pick(cat)}</a></li>
            ))}
            {links.map((link) => (
              <li key={link.key} className="nav__cats-page"><a href={link.href}>{t(link.key)}</a></li>
            ))}
          </ul>
        </nav>

        {/* Telefonda menü: ekranın solundan açılan panel (Arapçada sağdan); arkası karartılır. */}
        {open && (
          <>
            <button type="button" className="nav__scrim" tabIndex={-1} aria-label={t('nav.menuClose')} onClick={() => setOpen(false)} />
            <div className="nav__sheet" id="nav-sheet" ref={sheetRef} role="dialog" aria-modal="true" aria-label={t('nav.primary')}>
              <div className="nav__sheet-head">
                <img className="nav__sheet-logo" src="/images/logo/er-pervari-logo.webp" width="720" height="429" alt="" />
                <button type="button" className="nav__burger" aria-label={t('nav.menuClose')} onClick={() => setOpen(false)}><Close /></button>
              </div>
              <ul className="nav__sheet-cats">
                {CATEGORIES.map((cat) => (
                  <li key={cat.id}><a href={catHref(cat.id)} onClick={() => setOpen(false)}>{pick(cat)}</a></li>
                ))}
              </ul>
              <ul>
                {links.map((link) => (
                  <li key={link.key}>
                    <a href={link.href} onClick={() => setOpen(false)}>{t(link.key)}</a>
                  </li>
                ))}
              </ul>
              <LangSwitch className="nav__sheet-lang" />
              <a className="btn btn--ink nav__sheet-cta" href="/#urunler" onClick={() => setOpen(false)}>
                {t('nav.order')}
              </a>
            </div>
          </>
        )}
      </header>
    </>
  )
}
