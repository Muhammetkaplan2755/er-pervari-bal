import { counter } from '../data/content.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { ArrowRight, Cell, Instagram, SHOP } from './icons.jsx'
import ShopFilm from './hero-film/ShopFilm.jsx'
import HeroVideo from './hero-film/HeroVideo.jsx'
import { HERO_VIDEO } from '../data/site.js'
import './Hero.css'

/* Mağaza giriş bandı: arkada dükkân videosu (yoksa dükkân fotoğraflarından film),
   ortada başlık ve iki eylem, altta tezgâh listesi. Kaydırmaya bağlı efekt yok. */
export default function Hero() {
  const { t, pick } = useI18n()

  return (
    <section className="hero" id="top">
      <div className="hero__media">
        {HERO_VIDEO ? <HeroVideo video={HERO_VIDEO} /> : <ShopFilm />}
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__inner">
        {/* Sahibin logosu (scripts/photos/logo.py ile zemini saydam). */}
        <img className="hero__logo" src="/images/logo/er-pervari-logo.webp" width="720" height="429" alt="Er Pervari Bal" fetchPriority="high" />
        <h1 className="hero__title">
          {t('hero.title1')}<br />
          {t('hero.title2')} {t('hero.title3')}
        </h1>
        <p className="hero__sub">{t('hero.sub')}</p>
        <div className="hero__cta">
          <a className="btn btn--honey hero__go" href="#urunler">
            {t('hero.cta')}
            <span className="hero__go-dot" aria-hidden="true"><ArrowRight /></span>
          </a>
          <a className="hero__proof" href={SHOP.instagram} target="_blank" rel="noopener noreferrer">
            <span className="hero__ig" aria-hidden="true"><Instagram /></span>
            <span className="hero__proof-text">
              <strong dir="ltr">{SHOP.handle}</strong>
              {t('hero.proof')}
            </span>
          </a>
        </div>
      </div>

      <div className="hero__foot">
        <span className="hero__partners-label">{t('hero.counter')}</span>
        <ul className="hero__partners">
          {counter.map((item) => (
            <li key={item.tr}><Cell /><span>{pick(item)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
