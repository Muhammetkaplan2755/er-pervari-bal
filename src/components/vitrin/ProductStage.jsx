import { useState } from 'react'
import { productInfo } from '../../data/productInfo.js'
import { useI18n } from '../../i18n/I18nContext.jsx'
import { Logo } from '../icons.jsx'
import { imgAttrs } from '../productPhotos.js'
import './ProductStage.css'

// Ürünün kendi fotoğrafı, sahibinin gönderdiği gibi (kesme, döndürme, efekt yok).
// Fotoğrafı henüz olmayan üründe yanıltıcı çizim yerine "Fotoğraf yakında" yazar.
export default function ProductStage({ id, alt, priority = false, photo }) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)
  const info = productInfo[id]
  const src = photo || (info?.feedPhoto && info.images[0])
  return (
    <div className="product-stage">
      {src && !failed ? (
        <img className="product-stage__photo" width="800" height="1000" {...imgAttrs(src)}
          sizes={priority ? '(min-width: 960px) 45vw, 100vw' : '(min-width: 1100px) 22vw, 46vw'}
          alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
          decoding="async" onError={() => setFailed(true)} />
      ) : (
        <div className="product-stage__empty" role="img" aria-label={alt || t('photo.soon')}>
          <Logo aria-hidden="true" />
          <span>{t('photo.soon')}</span>
        </div>
      )}
    </div>
  )
}
