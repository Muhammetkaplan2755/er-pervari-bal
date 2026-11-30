import { useEffect, useRef } from 'react'

/* Girişin arkasında sessiz, döngülü dükkân videosu (masaüstü ve telefon için ayrı dosya).
   Dosyalar scripts/film/video.mjs ile üretilir; yolu src/data/site.js → HERO_VIDEO.
   Hareket azaltma açıksa yalnızca poster görünür; ekranda değilken durur. */
export default function HeroVideo({ video }) {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return undefined
    const done = () => window.dispatchEvent(new Event('film-ready'))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); done(); return undefined }
    v.addEventListener('playing', done, { once: true })
    v.play().catch(done)
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() })
    io.observe(v)
    return () => { io.disconnect(); v.removeEventListener('playing', done) }
  }, [])

  return (
    <div className="hero__stage hero__stage--full" aria-hidden="true">
      <video ref={ref} muted loop playsInline preload="metadata" poster={video.poster} disablePictureInPicture>
        <source media="(max-width: 860px)" src={video.mobile} type="video/mp4" />
        <source src={video.desktop} type="video/mp4" />
      </video>
    </div>
  )
}
