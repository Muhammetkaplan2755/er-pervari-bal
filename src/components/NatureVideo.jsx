import { NATURE_VIDEO } from '../data/site.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { photo } from './photo.js'
import './NatureVideo.css'

export default function NatureVideo() {
  const { t } = useI18n()
  return (
    <section className="nature-video theme-light" aria-labelledby="nature-title">
      <header className="store-intro">
        <h2 id="nature-title" className="store-title">{t('nature.title')}</h2>
        <p className="store-lede">{t('nature.desc')}</p>
      </header>
      <div className="nature-video__frame">
        {NATURE_VIDEO?.src ? (
          <video aria-labelledby="nature-title" controls playsInline preload="none" poster={NATURE_VIDEO.poster}>
            {NATURE_VIDEO.mobile && <source media="(max-width: 767px)" src={NATURE_VIDEO.mobile} type="video/mp4" />}
            <source src={NATURE_VIDEO.src} type="video/mp4" />
          </video>
        ) : (
          <>
            <img {...photo('galeri/dukkan-2')} sizes="(max-width: 1024px) 100vw, 1024px" alt="" loading="lazy" />
            <span>{t('nature.soon')}</span>
          </>
        )}
      </div>
    </section>
  )
}
