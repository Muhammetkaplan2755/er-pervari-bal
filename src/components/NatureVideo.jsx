import { NATURE_VIDEO, VIDEOS } from '../data/site.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { photo } from './photo.js'
import './NatureVideo.css'

/* Ek video alanları: üç küçük kare, video gelene kadar fotoğraf + "Video çok yakında". */
export function VideoWall() {
  const { t, pick } = useI18n()
  return (
    <section className="nature-video video-wall theme-light" aria-labelledby="videolar-title">
      <header className="store-intro">
        <h2 id="videolar-title" className="store-title">{pick({ tr: 'Videolarımız', en: 'Our videos', ar: 'فيديوهاتنا' })}</h2>
      </header>
      <ul className="video-wall__grid">
        {VIDEOS.map((v) => (
          <li key={v.title.tr}>
            <div className="nature-video__frame">
              {v.src ? (
                <video controls playsInline preload="none" poster={v.poster || undefined} aria-label={pick(v.title)}>
                  <source src={v.src} type="video/mp4" />
                </video>
              ) : (
                <>
                  <img {...photo(v.placeholder)} sizes="(max-width: 899px) 100vw, 33vw" alt="" loading="lazy" />
                  <span>{t('nature.soon')}</span>
                </>
              )}
            </div>
            <h3>{pick(v.title)}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}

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
