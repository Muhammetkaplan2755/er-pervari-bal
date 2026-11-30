import { useEffect, useRef } from 'react'
import './ShopFilm.css'

/* Geçici giriş: dükkânın gerçek fotoğraflarıyla tek çekim — sokaktan kapıya, içeri, petek
   duvarına (son karede yavaşça durur). Gerçek video çekilince HeroVideo bunun yerini alır
   (src/data/site.js → HERO_VIDEO). Yalnızca transform/opacity animasyonu (GPU).
   Fotoğraflar: scripts/film/shop.py (çöp kutusu ve elektrik panosu rötuşla silindi). */
const src = (name) => ({
  src: `/film/shop/${name}-sm.webp`,
  srcSet: `/film/shop/${name}-sm.webp 960w, /film/shop/${name}-lg.webp 1800w`,
  sizes: '(max-width: 860px) 100vw, 78vw',
})

export default function ShopFilm() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el) return undefined
    const done = () => window.dispatchEvent(new Event('film-ready'))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return undefined }

    // Diğer kareler inince başla (en çok 3 sn bekle); o zamana kadar cephe fotoğrafı görünür.
    let live = true
    const imgs = [...el.querySelectorAll('img[data-wait]')]
    const ready = Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : null)))
    Promise.race([ready, new Promise((r) => setTimeout(r, 3000))]).then(() => {
      if (!live) return
      el.classList.add('is-playing')
      done()
    })
    return () => { live = false }
  }, [])

  return (
    <div className="hero__stage sf" ref={root} aria-hidden="true">
      <img className="sf__shot sf__facade" {...src('facade')} alt="" width="1765" height="1800" fetchPriority="high" decoding="async" />
      <img className="sf__shot sf__interior" {...src('interior')} alt="" width="1800" height="1683" decoding="async" data-wait />
      <img className="sf__shot sf__wall" {...src('wall')} alt="" width="1705" height="1800" decoding="async" data-wait />
    </div>
  )
}
