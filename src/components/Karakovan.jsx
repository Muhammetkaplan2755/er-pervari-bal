import { traits } from '../data/content.js'
import { useI18n } from '../i18n/I18nContext.jsx'
import { photo } from './photo.js'
import './Karakovan.css'


export default function Karakovan() {
  const { t, pick } = useI18n()

  return (
    <section className="kk theme-light" id="karakovan" aria-labelledby="karakovan-title">
      <div className="kk__spread">
        <figure className="kk__plate">
          <img {...photo('petek')} sizes="(min-width: 800px) 50vw, 100vw" alt={t('kk.photoAlt')} loading="lazy" decoding="async" />
          <figcaption>{t('kk.photoCap')}</figcaption>
        </figure>
        <div className="kk__notes">
          <h2 className="store-title" id="karakovan-title">{t('kk.title1')} {t('kk.title2')}</h2>
          <p className="store-lede">{t('kk.lede')}</p>
          {traits.map((trait) => (
            <section key={trait.title.tr}>
              <h3>{pick(trait.title)}</h3>
              <p>{pick(trait.body)}</p>
            </section>
          ))}
          <section>
            <h3>{t('kk.keepLabel').replace(/:$/, '')}</h3>
            <p>{t('kk.keep')}</p>
          </section>
        </div>
      </div>
    </section>
  )
}
