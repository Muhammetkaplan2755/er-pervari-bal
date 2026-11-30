import { useEffect } from 'react'
import { LOADER_CSS, LOADER_HTML } from './loaderMarkup'

// Own the critical overlay outside React's hydration root; SSR renders nothing.
export default function Loader() {
  useEffect(() => {
    const root = document.documentElement
    let overlay = document.getElementById('er-bee-loader')
    if (/^\/yonetim(?:\/|$)/.test(location.pathname)) {
      overlay?.remove()
      root.dataset.beeLoader = 'done'
      return
    }
    if (root.dataset.beeLoader !== 'show') {
      let seen = root.dataset.beeLoader === 'done'
      try {
        seen ||= sessionStorage.getItem('er-bee-loader') === '1'
        sessionStorage.setItem('er-bee-loader', '1')
      } catch { /* Fail open if session storage is blocked. */ }
      if (seen) { overlay?.remove(); return }
      root.dataset.beeLoader = 'show'
      root.dataset.beeLoaderStart = String(performance.now())
    }
    if (!document.getElementById('er-bee-loader-style')) {
      const style = document.createElement('style')
      style.id = 'er-bee-loader-style'
      style.textContent = LOADER_CSS
      document.head.append(style)
    }
    if (!overlay) {
      const template = document.createElement('template')
      template.innerHTML = LOADER_HTML
      overlay = template.content.querySelector('#er-bee-loader')
      document.body.append(overlay)
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const elapsed = performance.now() - Number(root.dataset.beeLoaderStart)
    const minimum = reduced ? 180 : 900
    const fade = reduced ? 120 : 350
    let cancelled = false
    let dismissTimer
    let removeTimer
    const remove = () => {
      root.dataset.beeLoader = 'done'
      overlay.remove()
    }
    const dismiss = () => {
      if (cancelled || dismissTimer !== undefined) return
      dismissTimer = setTimeout(() => {
        overlay.classList.add('bee-loader--leaving')
        removeTimer = setTimeout(remove, fade)
      }, Math.max(0, minimum - (performance.now() - Number(root.dataset.beeLoaderStart))))
    }
    let onLoad
    const loaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise(resolve => { window.addEventListener('load', resolve, { once: true }); onLoad = resolve })
    Promise.all([document.fonts?.ready, loaded]).then(dismiss, dismiss)
    window.addEventListener('film-ready', dismiss)
    if (reduced || root.dataset.beeFilmReady === '1') dismiss()
    const cap = setTimeout(remove, Math.max(0, 2500 - elapsed))
    const route = () => { if (/^\/yonetim(?:\/|$)/.test(location.pathname)) remove() }
    window.addEventListener('locationchange', route)
    window.addEventListener('popstate', route)
    return () => {
      cancelled = true
      clearTimeout(cap)
      clearTimeout(dismissTimer)
      clearTimeout(removeTimer)
      window.removeEventListener('load', onLoad)
      window.removeEventListener('film-ready', dismiss)
      window.removeEventListener('locationchange', route)
      window.removeEventListener('popstate', route)
      // Preserve the critical node across React StrictMode's effect replay.
      // CSS and the boot script still enforce the deadline on a real unmount.
    }
  }, [])
  return null
}
