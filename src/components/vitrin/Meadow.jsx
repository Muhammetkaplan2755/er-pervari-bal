import { useEffect, useId, useRef } from 'react'
import './Meadow.css'

export default function Meadow() {
  const uid = useId().replace(/[^\w-]/g, '')
  const scene = useRef(null)
  const ref = (name) => `#meadow-${uid}-${name}`
  const paint = (name) => `url(${ref(name)})`

  useEffect(() => {
    const node = scene.current
    const stage = node.parentElement
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute('data-visible', entry.isIntersecting)
    })
    observer.observe(node)
    const pointer = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let x = 0
    function move(event) {
      if (!pointer.matches || !node.hasAttribute('data-visible')) return
      x = event.clientX
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0
        const rect = node.getBoundingClientRect()
        node.style.setProperty('--drift', `${(x - rect.left) / rect.width * 6 - 3}px`)
      })
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      node.style.removeProperty('--drift')
    }
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', reset)
    return () => {
      reset()
      observer.disconnect()
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', reset)
    }
  }, [])

  return (
    <svg ref={scene} className="meadow" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={ref('sky').slice(1)} x2=".28" y2="1">
          <stop stopColor="#b8b9a4" /><stop offset=".53" stopColor="#f7e4bf" /><stop offset="1" stopColor="var(--pine)" />
        </linearGradient>
        <linearGradient id={ref('field').slice(1)} x2=".15" y2="1">
          <stop stopColor="#aaa875" /><stop offset=".5" stopColor="#7c8155" /><stop offset="1" stopColor="#404e38" />
        </linearGradient>
        <g id={ref('hive').slice(1)}>
          <path d="M2 2 26 5 26 26 2 22Z" fill="var(--pine)" />
          <path d="m26 5 11-5v21l-11 5Z" fill="#8e6842" />
          <path d="m-1 1 13-6 28 4-13 7Z" fill="#e5cfaa" /><path d="m-1 1 28 5v2L-1 4Z" fill="#9b805d" />
          <path d="m3 11 22 3m-22 3 22 3m2-6 9-4m-9 10 9-4" fill="none" stroke="#624829" opacity=".55" />
          <path d="m7 20 12 2m-15 0v5m20-2v5" fill="none" stroke="#59482f" strokeWidth="2" />
        </g>
        <g id={ref('sprig').slice(1)}>
          <path d="M0 0Q2-20-7-44M0-8Q-11-17-14-28M0-13Q9-22 10-34" fill="none" stroke="#566442" />
          <path d="M-1-10Q-10-12-11-20Q-4-18-1-10M1-17Q4-28 10-29Q8-20 1-17" fill="#687147" />
          <path d="M-7-42q-8-3-5-6 3-1 5 3-2-8 2-7 3 1 0 7 6-5 7-2 0 3-9 5M10-33q-5-2-4-5 3-1 5 3 1-6 4-5 2 3-5 7" fill="#f8e9be" />
        </g>
        <g id={ref('bee').slice(1)}>
          <path d="M0 0q-5-5-2-6 3 0 4 5 1-6 4-5 2 2-3 6" fill="#fff8df" />
          <ellipse rx="3.7" ry="1.8" fill="#785631" /><path d="m0-1.6-.8 3" stroke="var(--honey-lit)" />
        </g>
      </defs>
      <rect width="400" height="400" fill={paint('sky')} />
      <circle cx="306" cy="106" r="23" fill="#fff0ce" opacity=".65" />
      <g className="meadow__ridge">
        <path d="M-10 195 35 172 52 174 88 151 117 154 150 137 175 143 202 129 225 135 259 124 285 138 318 134 353 155 410 143V410H-10Z" fill="#b3af95" />
        <path d="M-10 166Q38 172 97 201T207 196Q257 171 299 175T410 148V410H-10Z" fill="#939980" />
        <path d="M-10 209Q58 185 139 201T280 190Q348 165 410 179V410H-10Z" fill="#849176" />
      </g>
      <g className="meadow__field">
        <path d="M-10 209Q54 194 153 220T410 194V415H-10Z" fill={paint('field')} />
        <path d="M-10 244Q56 218 126 225Q58 229-10 253Zm273-20q59-24 147-20v5q-83-4-147 15" fill="#c3ba86" opacity=".6" />
        <use href={ref('hive')} transform="translate(320 213) scale(.66)" />
        <use href={ref('hive')} transform="translate(292 229) scale(.9)" />
        <g transform="translate(319 188)"><use className="meadow__bee" href={ref('bee')} /></g>
        <g transform="translate(74 228)"><use className="meadow__bee meadow__bee--late" href={ref('bee')} /></g>
      </g>
      <g className="meadow__bank">
        <path d="M-10 313Q72 342 147 339T284 327Q360 320 410 280V414H-10Z" fill="#536246" />
        <path d="M-10 354q23-8 46-46-7 23-16 37 17-9 31-29-5 16-17 31 26-5 44-24-6 13-15 21 28-5 45-22-7 14-16 22 89 14 158-5 90-11 160-46v122H-10Z" fill="#43543e" />
        {[[12,345,1.12],[39,351,.82],[65,360,1.25],[87,348,.58],[305,353,.7],[346,345,.96],[381,334,1.36]].map(([x,y,s]) =>
          <use key={x} href={ref('sprig')} transform={`translate(${x} ${y}) scale(${s}) rotate(${x % 29 - 14})`} />)}
      </g>
    </svg>
  )
}
