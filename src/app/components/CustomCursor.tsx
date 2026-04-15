/**
 * CustomCursor
 * ─────────────────────────────────────────────────────────────────────────────
 * Three-layer custom cursor with magnetic spring tracking.
 *
 * Layers (bottom → top z-order):
 *   1. Dot     — 8 px, instant response, #e4ff1a
 *   2. Ring    — 42 px, spring-lagged; expands + fills on hover
 *   3. Label   — text inside the ring when [data-cursor-text] elements are hovered
 *
 * Attribute API:
 *   data-cursor-hover  – standard hover: ring expands, dot hides
 *   data-cursor-text   – like hover but also shows a short label string inside
 *                        the ring (e.g. data-cursor-text="VIEW")
 *
 * mix-blend-mode: difference gives the classic inverted-color premium feel on
 * the ring. The label does NOT use difference so it stays legible.
 */

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

type CursorState = 'default' | 'hover' | 'text'

export function CustomCursor() {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const [state, setState] = useState<CursorState>('default')
  const [label, setLabel] = useState('')
  const stateRef = useRef<CursorState>('default')

  // Spring config: light mass + medium stiffness = snappy but not instant
  const ringX = useSpring(mouseX, { stiffness: 110, damping: 22, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 110, damping: 22, mass: 0.45 })

  useEffect(() => {
    document.documentElement.style.cursor = 'none'

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const resolve = (t: HTMLElement): CursorState => {
      if (t.closest('[data-cursor-text]')) return 'text'
      if (t.closest('a, button, [data-cursor-hover]')) return 'hover'
      return 'default'
    }

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const next = resolve(t)
      if (next === stateRef.current) return
      stateRef.current = next
      setState(next)
      if (next === 'text') {
        const el = t.closest('[data-cursor-text]') as HTMLElement
        setLabel(el?.getAttribute('data-cursor-text') ?? '')
      } else {
        setLabel('')
      }
    }

    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (!t.closest('a, button, [data-cursor-hover], [data-cursor-text]')) return
      // Only reset if nothing under cursor still qualifies
      const related = e.relatedTarget as HTMLElement | null
      if (related && related.closest('a, button, [data-cursor-hover], [data-cursor-text]')) return
      stateRef.current = 'default'
      setState('default')
      setLabel('')
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [mouseX, mouseY])

  const isHover = state !== 'default'
  const isText  = state === 'text'

  return (
    <>
      {/* ── Dot — instant, tiny, accent ────────────────────────────────────── */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          background: '#e4ff1a',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: isHover ? 0 : 1, opacity: isHover ? 0 : 1 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ── Ring — spring-lagged; wraps cursor text ─────────────────────────── */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: 'fixed',
          top: 0,
          left: 0,
          borderRadius: '50%',
          border: '1.5px solid rgba(228,255,26,0.9)',
          pointerEvents: 'none',
          zIndex: 9998,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
        animate={{
          width:           isText ? 70  : isHover ? 52 : 42,
          height:          isText ? 70  : isHover ? 52 : 42,
          backgroundColor: isText
            ? 'rgba(228,255,26,0.18)'
            : isHover
            ? 'rgba(228,255,26,0.06)'
            : 'rgba(228,255,26,0)',
          borderColor: isHover
            ? 'rgba(228,255,26,1)'
            : 'rgba(228,255,26,0.85)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ── Label — NOT mix-blend so it stays readable ───────────────────────
           Positioned at the same spring-lagged coords as the ring.           */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          translateX: '-50%',
          translateY: '-50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <motion.span
          animate={{
            opacity: isText ? 1 : 0,
            scale:   isText ? 1 : 0.5,
            y:       isText ? 0 : 4,
          }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.48rem',
            fontWeight: 600,
            color: '#0a0a0a',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          {label}
        </motion.span>
      </motion.div>
    </>
  )
}
