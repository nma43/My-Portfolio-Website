import { useEffect, useRef, useState } from 'react'

/** Adds the `visible` class to an element the first time it scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/** Returns the id of the section currently nearest the top of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return active
}

/** Cycles through phrases with a typing / deleting effect. */
export function useTypewriter(phrases: string[], speed = 55, pause = 1600) {
  const [text, setText] = useState('')
  useEffect(() => {
    let i = 0
    let pos = 0
    let deleting = false
    let timer: number
    const tick = () => {
      const phrase = phrases[i]
      if (!deleting) {
        pos++
        setText(phrase.slice(0, pos))
        if (pos === phrase.length) {
          deleting = true
          timer = window.setTimeout(tick, pause)
          return
        }
      } else {
        pos--
        setText(phrase.slice(0, pos))
        if (pos === 0) {
          deleting = false
          i = (i + 1) % phrases.length
        }
      }
      timer = window.setTimeout(tick, deleting ? speed / 2 : speed)
    }
    timer = window.setTimeout(tick, 600)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return text
}
