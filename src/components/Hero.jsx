import { useI18n } from '../i18n/I18nContext.jsx'
import ShopFilm from './hero-film/ShopFilm.jsx'
import HeroVideo from './hero-film/HeroVideo.jsx'
import { HERO_VIDEO } from '../data/site.js'
import './Hero.css'

/* Mağaza giriş bandı: arkada dükkân videosu (yoksa dükkân fotoğraflarından film), ortada başlık.
   Buton, Instagram satırı ve tezgâh listesi sahibin isteğiyle kaldırıldı. Kaydırmaya bağlı efekt yok. */
export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="hero" id="top">
      <div className="hero__media">
        {HERO_VIDEO ? <HeroVideo video={HERO_VIDEO} /> : <ShopFilm />}
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__inner">
        <h1 className="hero__title">
          {t('hero.title1')}<br />
          {t('hero.title2')} {t('hero.title3')}
        </h1>
        <p className="hero__sub">{t('hero.sub')}</p>
      </div>
    </section>
  )
}
