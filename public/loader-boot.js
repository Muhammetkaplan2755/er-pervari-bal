/* A parser-blocking, same-origin script: session gating before the first paint.
   Keep this a classic script (no imports) so it also works before hydration. */
;(() => {
  const root = document.documentElement
  if (/^\/yonetim(?:\/|$)/.test(location.pathname)) return
  let seen = false
  try {
    seen = sessionStorage.getItem('er-bee-loader') === '1'
    sessionStorage.setItem('er-bee-loader', '1')
  } catch { /* Storage can be unavailable in private / embedded contexts. */ }
  if (seen) return
  root.dataset.beeLoader = 'show'
  root.dataset.beeLoaderStart = String(performance.now())
  window.addEventListener('film-ready', () => { root.dataset.beeFilmReady = '1' }, { once: true })
  setTimeout(() => {
    root.dataset.beeLoader = 'done'
    document.getElementById('er-bee-loader')?.remove()
  }, 2500)
})()
