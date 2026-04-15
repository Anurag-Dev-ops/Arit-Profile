import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import type { ThemeMode } from '../App'

interface PreloaderProps {
  onComplete: () => void
  theme: ThemeMode
}

export function Preloader({ onComplete, theme }: PreloaderProps) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const animFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const duration = 2000
    const start = performance.now()

    const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t)

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(elapsed / duration, 1)
      const eased = easeInOut(raw)
      setCount(Math.round(eased * 100))

      if (raw < 1) {
        animFrameRef.current = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setDone(true), 250)
      }
    }

    animFrameRef.current = requestAnimationFrame(tick)
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const accent = theme === 'athletic' ? '#ff5722' : '#39ff14'
  const accentText = theme === 'athletic' ? 'ATHLETIC PROTOCOL' : 'ENGINEERING PROTOCOL'
  const loaderText = theme === 'athletic' ? 'TABLE TENNIS · DISCIPLINE · DIPLOMACY' : 'ROBOTICS · IOT · INNOVATION'

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: '#0a0a0a',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'clamp(1.5rem, 4vw, 3rem)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.72rem',
                color: '#444',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Initializing Systems
            </span>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.72rem',
                color: accent,
                letterSpacing: '0.1em',
              }}
            >
              {accentText}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '0.5rem',
            }}
          >
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(5rem, 22vw, 18rem)',
                color: '#f0ede8',
                lineHeight: 1,
                letterSpacing: '-0.04em',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {String(count).padStart(3, '0')}
            </span>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 400,
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                color: accent,
                paddingBottom: '0.5rem',
              }}
            >
              %
            </span>
          </div>

          <div>
            <div
              style={{
                height: 1,
                background: '#1a1a1a',
                marginBottom: '0.75rem',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: accent,
                  transformOrigin: 'left',
                }}
                animate={{ scaleX: count / 100 }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.65rem',
                  color: '#333',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Loading Experience
              </span>
              <span
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '0.65rem',
                  color: '#333',
                  letterSpacing: '0.1em',
                }}
              >
                {loaderText}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
