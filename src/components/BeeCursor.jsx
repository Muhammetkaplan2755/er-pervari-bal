import { useEffect, useRef, useState } from 'react'
import './BeeCursor.css'

const FINE = '(pointer: fine) and (hover: hover)'
const REDUCED = '(prefers-reduced-motion: reduce)'
const QUIET = 'input,textarea,select,a,button,[role="button"],[contenteditable],.lineup__price,p,li,small,label,dd'

export default function BeeCursor() {
  const [enabled, setEnabled] = useState(false)
  const canvasRef = useRef(null)
  useEffect(() => {
    const fine = matchMedia(FINE)
    const reduced = matchMedia(REDUCED)
    const update = () => setEnabled(fine.matches && !reduced.matches && !/^\/yonetim(?:\/|$)/.test(location.pathname))
    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)
    window.addEventListener('locationchange', update)
    window.addEventListener('popstate', update)
    return () => {
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
      window.removeEventListener('locationchange', update)
      window.removeEventListener('popstate', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { desynchronized: true })
    if (!ctx) return
    const bees = Array.from({ length: 6 }, (_, i) => ({ x: 0, y: 0, vx: 0, vy: 0, phase: i * 2.4 }))
    let width = 0, height = 0, dpr = 1, raf = 0, previous = 0
    let x = 0, y = 0, dx = 1, dy = 0, lastMove = -Infinity
    let started = false, quiet = false, inside = false, opacity = 0
    const clear = () => ctx.clearRect(0, 0, width, height)
    const stop = () => { cancelAnimationFrame(raf); raf = 0; previous = 0; clear() }
    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const frame = now => {
      raf = 0
      const age = now - lastMove
      if (!inside || document.hidden || age >= 2500) { stop(); return }
      const dt = previous ? Math.min((now - previous) / 16.667, 2) : 1
      previous = now
      const targetOpacity = (quiet ? .3 : .78) * Math.min(1, (2500 - age) / 450)
      opacity += (targetOpacity - opacity) * Math.min(1, .22 * dt)
      clear()
      for (let i = 0; i < bees.length; i++) {
        const b = bees[i]
        const side = (i - 2.5) * 7 + Math.sin(now * .0018 + b.phase) * 4
        const behind = 38 + (i % 3) * 7
        let ax = (x - dx * behind - dy * side - b.x) * .018
        let ay = (y - dy * behind + dx * side - b.y) * .018
        for (let j = 0; j < bees.length; j++) {
          if (i === j) continue
          const sx = b.x - bees[j].x, sy = b.y - bees[j].y
          const distance = sx * sx + sy * sy
          if (distance > .01 && distance < 196) { ax += sx / distance * 1.3; ay += sy / distance * 1.3 }
        }
        b.vx = (b.vx + ax * dt) * Math.pow(.82, dt)
        b.vy = (b.vy + ay * dt) * Math.pow(.82, dt)
        b.x += b.vx * dt
        b.y += b.vy * dt
        // Constrain every bee outside the hotspot, even after a sudden reversal.
        let rx = b.x - x, ry = b.y - y
        let radius = Math.hypot(rx, ry)
        if (radius < .01) { rx = -dx; ry = -dy; radius = 1 }
        const bounded = Math.max(34, Math.min(60, radius))
        b.x = x + rx / radius * bounded
        b.y = y + ry / radius * bounded
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(Math.atan2(b.vy + dy * .8, b.vx + dx * .8))
        const scale = quiet ? .52 : .7
        ctx.scale(scale, scale)
        ctx.globalAlpha = opacity
        ctx.fillStyle = 'rgba(237,240,236,.55)'
        const flap = 1.5 + Math.abs(Math.sin(now * .045 + b.phase)) * 3
        ctx.beginPath()
        ctx.ellipse(-1, -4, 5, flap, -.5, 0, Math.PI * 2)
        ctx.ellipse(2, -3, 4, flap * .8, .5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#f2a516'
        ctx.beginPath()
        ctx.ellipse(0, 1, 7, 4, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = '#140800'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(-3, -2); ctx.lineTo(-3, 4)
        ctx.moveTo(1, -3); ctx.lineTo(1, 5)
        ctx.stroke()
        ctx.fillStyle = '#140800'
        ctx.beginPath()
        ctx.arc(7, 0, 2.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      raf = requestAnimationFrame(frame)
    }
    const wake = () => { if (!raf && inside && !document.hidden) raf = requestAnimationFrame(frame) }
    const move = event => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const mx = event.clientX - x, my = event.clientY - y
      const distance = Math.hypot(mx, my)
      if (distance > 1) { dx = mx / distance; dy = my / distance }
      x = event.clientX; y = event.clientY
      quiet = Boolean(event.target.closest?.(QUIET))
      // Quiet targets fade immediately, rather than briefly retaining full opacity.
      if (quiet) opacity = Math.min(opacity, .3)
      lastMove = performance.now()
      inside = true
      if (!started) {
        for (let i = 0; i < bees.length; i++) {
          bees[i].x = x - dx * (38 + i * 3) - dy * (i - 2.5) * 6
          bees[i].y = y - dy * (38 + i * 3) + dx * (i - 2.5) * 6
        }
        started = true
      }
      wake()
    }
    const leave = () => { inside = false; opacity = 0; stop() }
    const visibility = () => { if (document.hidden) leave() }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      stop()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [enabled])

  return enabled ? <canvas ref={canvasRef} className="bee-cursor" aria-hidden="true" /> : null
}
