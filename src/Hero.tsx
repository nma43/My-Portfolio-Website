import { useEffect, useRef } from 'react'
import { profile } from './data'
import { useTypewriter } from './hooks'

/** Animated blueprint grid that reacts to the mouse. */
function BlueprintCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const mouse = { x: -999, y: -999 }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    const step = 36

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      // grid lines
      for (let x = 0; x <= w; x += step) {
        for (let y = 0; y <= h; y += step) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const near = Math.max(0, 1 - d / 220)
          const pulse = reduce ? 0 : (Math.sin(t / 900 + x * 0.01 + y * 0.012) + 1) * 0.04
          ctx.fillStyle = `rgba(160, 200, 255, ${0.16 + near * 0.8 + pulse})`
          const r = 1.2 + near * 2.6
          ctx.beginPath()
          ctx.arc(x - near * dx * 0.08, y - near * dy * 0.08, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.strokeStyle = 'rgba(120, 170, 255, 0.10)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= w; x += step) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
      }
      for (let y = 0; y <= h; y += step) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
      }
      ctx.stroke()
      raf = requestAnimationFrame(draw)
    }

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />
}

export default function Hero() {
  const typed = useTypewriter(profile.taglines)
  return (
    <header id="home" className="hero">
      <BlueprintCanvas />
      <div className="hero-inner">
        <p className="hero-kicker">// portfolio.blueprint v1.0</p>
        <svg className="hero-name" viewBox="0 0 900 150" role="img" aria-label={profile.name}>
          <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle">
            {profile.name.toUpperCase()}
          </text>
        </svg>
        <p className="hero-type">
          <span className="prompt">&gt;</span> {typed}
          <span className="cursor">▍</span>
        </p>
        <div className="hero-cta">
          <a className="btn primary" href="#projects">View my work</a>
          <a className="btn" href="#contact">Get in touch</a>
          <a className="btn" href="/resume.pdf" download="Niranjan_Ambekar_Resume.pdf">Résumé ↓</a>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down">↓</a>
    </header>
  )
}
