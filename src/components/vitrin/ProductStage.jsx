import { useState } from 'react'
import { productInfo } from '../../data/productInfo.js'
import { useI18n } from '../../i18n/I18nContext.jsx'
import ProductArt from '../ProductArt.jsx'
import { imgAttrs } from '../productPhotos.js'
import Meadow from './Meadow.jsx'

export default function ProductStage({ id, alt, priority = false, photo }) {
  const { t } = useI18n()
  const [failed, setFailed] = useState('')
  const info = productInfo[id]
  const original = photo || (info?.feedPhoto && info.images[0])
  const cutout = `/images/vitrin/${encodeURIComponent(id)}.webp`
  const framed = failed === cutout || failed === original
  const drawing = framed && (!original || failed === original)
  // Sahne: ürünün gerçek fotoğrafı, sahibin ürettiği çayır/tahta arka planında (scripts/photos/sahne-urun.py).
  const scene = `/images/vitrin-sahne/${encodeURIComponent(id)}.webp`
  if (failed !== scene && !failed) {
    return (
      <div className="product-stage product-stage--scene">
        <img className="product-stage__scene" src={scene} width="1036" height="1554" alt={alt}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async"
          onError={() => setFailed(scene)} />
      </div>
    )
  }
  return (
    <div className="product-stage">
      <Meadow />
      {drawing ? (
        <>
          <div className="product-stage__drawing" role="img" aria-label={alt || t('ln.art')}><ProductArt id={id} /></div>
          <span className="product-stage__tag">{t('ln.art')}</span>
        </>
      ) : (
        <img key={framed ? original : cutout}
          className={`product-stage__image${framed ? ' product-stage__image--framed' : ''}`}
          width="800" height="1000" {...(framed ? imgAttrs(original) : { src: cutout })}
          sizes={priority ? '(min-width: 960px) 32vw, 58vw' : '(min-width: 1100px) 16vw, 44vw'}
          alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
          decoding="async" onError={() => setFailed(framed ? original : cutout)}
        />
      )}
    </div>
  )
}
