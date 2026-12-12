import { useI18n } from '../i18n/I18nContext.jsx'
import './Story.css'

/* Hikayemiz: sahibinin yazdığı Pervari ve yayla anlatımı (metinler i18n/strings.js → story.*). */
export default function Story() {
  const { t } = useI18n()

  return (
    <section className="story theme-light" id="hikaye" aria-labelledby="hikaye-title">
      <div className="story__inner">
        <p className="store-eyebrow">{t('story.eyebrow')}</p>
        <h2 className="store-title" id="hikaye-title">{t('story.title')}</h2>
        <p className="store-lede">{t('story.lede')}</p>
        <p className="story__text">{t('story.place')}</p>
        <p className="story__text">{t('story.flowers')}</p>
        <ul className="story__flowers">
          {t('story.flowerList').map((name) => <li key={name}>{name}</li>)}
        </ul>
      </div>
    </section>
  )
}
