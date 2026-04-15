/**
 * KineticHeading — Looping kinetic typography with per-character transforms
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Two entry modes:
 *   Default  – play-once on scroll enter: chars snap up through mask (power4.out),
 *              then transition to the idle wave loop.
 *   Scrub    – entry progress is tied to scroll position (scrub:true|number).
 *              When the user scrolls past scrubEnd the scrub trigger is killed,
 *              chars are pinned to their final position, and the wave loop begins.
 *
 * Wave loop (both modes):
 *   Phase a — Y-bounce: each char rises –waveAmt px then returns (sine curve).
 *   Phase b — ScaleX squash-stretch: slight lag creates secondary bounce mass.
 *   Both run with the same stagger so the wave rolls left → right.
 */

import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────────────────────────────
export interface LineConfig {
  text: string
  /** Fill colour. Defaults to '#f0ede8'. */
  color?: string
  /** Outline-only (transparent fill + stroke). Uses color as stroke. */
  outlined?: boolean
}

export interface KineticHeadingProps {
  lines: LineConfig[]
  /** CSS font-size. Default: 'clamp(2.5rem,7vw,6rem)' */
  fontSize?: string
  /** CSS letter-spacing. Default: '-0.03em' */
  letterSpacing?: string
  /** CSS line-height. Default: 0.9 */
  lineHeight?: number
  /** Extra wrapper styles. */
  style?: CSSProperties
  /** ScrollTrigger start string. Default: 'top 80%' */
  start?: string
  /**
   * Scrub mode: entry is driven by scroll progress.
   * Pass `true` for default scrub=1 or a number for custom scrub lag.
   */
  scrub?: boolean | number
  /**
   * ScrollTrigger end for scrub mode (where chars are fully revealed).
   * Default: 'top 32%'
   */
  scrubEnd?: string
  /** Upward travel (px) per wave bounce. Default: 14 */
  waveAmt?: number
  /** Pause seconds between each wave cycle. Default: 2.2 */
  waveDelay?: number
  /** Per-character delay (seconds) during entry. Default: 0.026 */
  entryStagger?: number
  /** Per-character delay (seconds) during wave. Default: 0.042 */
  waveStagger?: number
}

// ─────────────────────────────────────────────────────────────────────────────
export function KineticHeading({
  lines,
  fontSize = 'clamp(2.5rem, 7vw, 6rem)',
  letterSpacing = '-0.03em',
  lineHeight = 0.9,
  style,
  start = 'top 80%',
  scrub = false,
  scrubEnd = 'top 32%',
  waveAmt = 14,
  waveDelay = 2.2,
  entryStagger = 0.026,
  waveStagger = 0.042,
}: KineticHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // ── 1. Split each line into per-character clip+inner pairs ──────────────
    const lineEls = Array.from(container.querySelectorAll<HTMLDivElement>('.kh-line'))
    const allInners: HTMLElement[] = []

    lineEls.forEach((lineEl) => {
      const raw = lineEl.getAttribute('data-text') ?? ''

      lineEl.innerHTML = raw
        .split('')
        .map((char) => {
          if (char === ' ') {
            // Non-breaking space with letter-width
            return `<span class="kh-spc" style="display:inline-block;width:0.3em">&nbsp;</span>`
          }
          // .kh-clip  = overflow:hidden mask
          // .kh-inn   = animated element, starts translated down below mask
          return (
            `<span class="kh-clip" style="display:inline-block;overflow:hidden;` +
            `vertical-align:bottom;line-height:1.08em">` +
            `<span class="kh-inn" style="display:inline-block;will-change:transform">${char}</span>` +
            `</span>`
          )
        })
        .join('')

      lineEl.querySelectorAll<HTMLElement>('.kh-inn').forEach((el) => allInners.push(el))
    })

    // Hide all chars below their masks before any animation
    gsap.set(allInners, { y: '112%' })

    // ── 2. Build the entry timeline (paused — triggered externally) ──────────
    const entryTl = gsap.timeline({ paused: true })

    lineEls.forEach((lineEl, lineIdx) => {
      const inners = lineEl.querySelectorAll<HTMLElement>('.kh-inn')
      entryTl.to(
        inners,
        {
          y: '0%',
          stagger: entryStagger,
          duration: scrub ? 1.1 : 0.9,
          ease: scrub ? 'power3.out' : 'power4.out',
        },
        lineIdx * 0.10 // stagger line starts
      )
    })

    // ── 3. Wave loop (called after entry finishes) ───────────────────────────
    function startWave() {
      // a) Y-bounce — primary wave
      gsap.to(allInners, {
        keyframes: [
          { y: 0,        duration: 0 },
          { y: -waveAmt, duration: 0.28, ease: 'sine.out' },
          { y: 0,        duration: 0.30, ease: 'sine.in'  },
        ],
        stagger: waveStagger,
        repeat: -1,
        repeatDelay: waveDelay,
        ease: 'none',
        transformOrigin: 'bottom center',
      })

      // b) ScaleX squash-stretch — secondary kinetic mass
      gsap.to(allInners, {
        keyframes: [
          { scaleX: 1,    duration: 0 },
          { scaleX: 0.80, duration: 0.16, ease: 'sine.out' },   // squeeze at apex
          { scaleX: 1.10, duration: 0.18, ease: 'power2.out' }, // overshoot on land
          { scaleX: 1,    duration: 0.16, ease: 'sine.inOut' }, // settle
        ],
        stagger: waveStagger,
        repeat: -1,
        repeatDelay: waveDelay,
        delay: 0.08, // slight lag behind y so they feel independent
        ease: 'none',
        transformOrigin: 'bottom center',
      })
    }

    // ── 4. GSAP context ──────────────────────────────────────────────────────
    const ctx = gsap.context(() => {

      if (scrub) {
        // ── SCRUB MODE ─────────────────────────────────────────────────────
        // Entry is driven by scroll position. Wave starts once the user
        // scrolls past scrubEnd and the trigger is killed.
        const scrubVal = typeof scrub === 'number' ? scrub : 1
        let waveStarted = false

        const st = ScrollTrigger.create({
          trigger: container,
          start,
          end: scrubEnd,
          scrub: scrubVal,
          animation: entryTl,
          onLeave: () => {
            if (waveStarted) return
            waveStarted = true
            // Small settle delay so scrub doesn't fight the wave start
            gsap.delayedCall(0.15, () => {
              // Ensure chars are exactly at y=0 before handing off to wave
              gsap.set(allInners, { y: '0%', scaleX: 1 })
              st.kill()      // detach from scroll — chars stay put
              startWave()    // begin looping wave
            })
          },
          // If user has already scrolled past (e.g. page refresh mid-scroll)
          onEnterBack: () => { waveStarted = false },
        })

      } else {
        // ── PLAY-ONCE MODE ──────────────────────────────────────────────────
        // Entry plays on scroll enter, wave begins in onComplete.
        ScrollTrigger.create({
          trigger: container,
          start,
          toggleActions: 'play none none none',
          onEnter: () => {
            entryTl
              .play()
              .then(() => startWave())
          },
        })
      }

    }, container)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // DOM entirely owned by GSAP after mount — deps intentionally empty

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',          // ← non-static so ScrollTrigger offset is correct
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize,
        letterSpacing,
        lineHeight,
        margin: 0,
        ...style,
      }}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          className="kh-line"
          data-text={line.text}
          style={{
            display: 'block',
            whiteSpace: 'nowrap',          // ← prevents mid-word wrap at any viewport
            color: line.outlined ? 'transparent' : (line.color ?? '#f0ede8'),
            ...(line.outlined && {
              WebkitTextStroke: `1px ${line.color ?? '#e4ff1a'}`,
            }),
          }}
        >
          {/* Visible on first paint; GSAP replaces innerHTML on mount */}
          {line.text}
        </div>
      ))}
    </div>
  )
}