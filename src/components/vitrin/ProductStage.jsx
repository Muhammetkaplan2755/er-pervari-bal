import { useState } from 'react'
import { productInfo } from '../../data/productInfo.js'
import { useI18n } from '../../i18n/I18nContext.jsx'
import ProductArt from '../ProductArt.jsx'
import { imgAttrs } from '../productPhotos.js'
import './ProductStage.css'

// Stüdyo görünümü: ürünün gerçek fotoğraf kesimi (scripts/photos/vitrin-kesim.py) düz zeminde,
// ortada, döndürme/efekt yok. Kesim yoksa ürünün kendi fotoğrafı, o da yoksa "Çizim".
export default function ProductStage({ id, alt, priority = false, photo }) {
  const { t } = useI18n()
  const [failed, setFailed] = useState('')
  const info = productInfo[id]
  const original = photo || (info?.feedPhoto && info.images[0])
  const cutout = `/images/vitrin/${encodeURIComponent(id)}`
  const framed = failed === cutout || failed === original
  const drawing = framed && (!original || failed === original)
  return (
    <div className="product-stage">
      {drawing ? (
        <>
          <div className="product-stage__drawing" role="img" aria-label={alt || t('ln.art')}><ProductArt id={id} /></div>
          <span className="product-stage__tag">{t('ln.art')}</span>
        </>
      ) : (
        <img key={framed ? original : cutout}
          className={`product-stage__image${framed ? ' product-stage__image--framed' : ''}`}
          width="800" height="1000"
          {...(framed ? imgAttrs(original) : { src: `${cutout}.webp`, srcSet: `${cutout}-700.webp 700w, ${cutout}.webp 1400w` })}
          sizes={priority ? '(min-width: 960px) 40vw, 90vw' : '(min-width: 1100px) 22vw, 46vw'}
          alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
          decoding="async" onError={() => setFailed(framed ? original : cutout)}
        />
      )}
    </div>
  )
}
