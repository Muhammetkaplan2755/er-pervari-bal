import { useEffect, useRef } from 'react'
import './ShopFilm.css'

/* Giriş filmi: dükkânın gerçek fotoğraflarıyla tek çekim — sokaktan kapıya, içeri,
   petek duvarına; sonra gerçek petekten (kesim) çizim kavanoza bal akar.
   Yalnızca transform/opacity animasyonu (GPU), JS yalnızca başlatır ve görünmezken durdurur.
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

    // Ekranda değilken sonsuz bal akışı dursun.
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-paused', !e.isIntersecting))
    io.observe(el)
    return () => { live = false; io.disconnect() }
  }, [])

  return (
    <div className="hero__stage sf" ref={root} aria-hidden="true">
      <img className="sf__shot sf__facade" {...src('facade')} alt="" width="1765" height="1800" fetchPriority="high" decoding="async" />
      <img className="sf__shot sf__interior" {...src('interior')} alt="" width="1800" height="1683" decoding="async" data-wait />
      <img className="sf__shot sf__wall" {...src('wall')} alt="" width="1705" height="1800" decoding="async" data-wait />

      <div className="sf__pour">
        <svg className="sf__svg" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="sf-honey" x1="0" x2="1">
              <stop offset="0" stopColor="#a3530b" />
              <stop offset=".45" stopColor="#f2a52b" />
              <stop offset=".6" stopColor="#ffd27a" />
              <stop offset="1" stopColor="#b8620f" />
            </linearGradient>
            <linearGradient id="sf-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6b53c" />
              <stop offset="1" stopColor="#8f4208" />
            </linearGradient>
            <clipPath id="sf-jar">
              <path d="M178 262 h94 q10 0 10 12 v100 q0 18 -18 18 h-78 q-18 0 -18 -18 v-100 q0 -12 10 -12 z" />
            </clipPath>
          </defs>

          {/* gerçek petek (fotoğraftan kesim) */}
          <image className="sf__comb" href="/film/shop/comb-sm.webp" x="-22" y="40" width="270" height="180" data-wait />

          {/* akış: petek ucundan kavanoz ağzına */}
          <g className="sf__stream">
            <path d="M225 186 C 226 210, 224 236, 225 300" stroke="url(#sf-honey)" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path className="sf__flow" d="M225 186 C 226 210, 224 236, 225 300" stroke="#ffe3a3" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 14" fill="none" opacity=".75" />
          </g>
          <circle className="sf__drop" cx="225" cy="190" r="3.2" fill="url(#sf-honey)" />

          {/* çizim kavanoz: bal seviyesi yükselir */}
          <g clipPath="url(#sf-jar)">
            <rect x="160" y="250" width="140" height="150" fill="rgb(255 240 210 / 10%)" />
            <g className="sf__level">
              <rect x="160" y="300" width="140" height="120" fill="url(#sf-fill)" />
              <path className="sf__wave" d="M150 300 q15 -5 30 0 t30 0 t30 0 t30 0 t30 0 v6 h-150 z" fill="#ffc861" opacity=".85" />
            </g>
          </g>
          <path d="M178 262 h94 q10 0 10 12 v100 q0 18 -18 18 h-78 q-18 0 -18 -18 v-100 q0 -12 10 -12 z" fill="none" stroke="rgb(255 244 222 / 55%)" strokeWidth="2" />
          <rect x="174" y="252" width="102" height="12" rx="3" fill="rgb(255 244 222 / 22%)" stroke="rgb(255 244 222 / 50%)" strokeWidth="1.5" />
          <path d="M186 276 v92" stroke="rgb(255 255 255 / 35%)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="sf__tag">Çizim kavanoz · gerçek petek</span>
      </div>
    </div>
  )
}
