import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { KineticHeading } from './KineticHeading'

gsap.registerPlugin(ScrollTrigger)

const MARQUEE_ROW1 = [
  'ROBOTICS', '3D CAD', 'ROBOTICS PROGRAMMING', 'IOT DEVELOPMENT',
  'PCB DESIGNING', 'MECHANICAL & HARDWARE',
  'ROBOTICS', '3D CAD', 'ROBOTICS PROGRAMMING', 'IOT DEVELOPMENT',
  'PCB DESIGNING', 'MECHANICAL & HARDWARE',
]

const MARQUEE_ROW2 = [
  'PCB PROTOTYPING', 'PYTHON', 'C LANGUAGE', 'AUTOMATION', 'CIRCUIT DESIGN',
  'EMBEDDED SYSTEMS', 'SENSOR FUSION', 'FIRMWARE DEV',
  'PCB PROTOTYPING', 'PYTHON', 'C LANGUAGE', 'AUTOMATION', 'CIRCUIT DESIGN',
  'EMBEDDED SYSTEMS', 'SENSOR FUSION', 'FIRMWARE DEV',
]

const SKILLS = [
  { name: 'ROBOTICS',                 level: 95, sub: 'Design · Control · Navigation',        color: '#7b61ff' },
  { name: 'ROBOTICS PROGRAMMING',     level: 88, sub: 'Firmware · Logic · Sensors',           color: '#e4ff1a' },
  { name: 'MECHANICAL & HARDWARE',    level: 90, sub: 'CAD · Fabrication · Assembly',         color: '#36f9c5' },
  { name: '3D CAD',                   level: 85, sub: 'Fusion 360 · SolidWorks · Design',     color: '#ff6b35' },
  { name: 'IOT SYSTEM DEV',           level: 87, sub: 'ESP32 · Arduino · MQTT',              color: '#36f9c5' },
  { name: 'PCB DESIGNING',            level: 82, sub: 'KiCad · EasyEDA · Schematic',          color: '#e4ff1a' },
  { name: 'PCB PROTOTYPING',          level: 80, sub: 'Etching · SMD · Through-hole',         color: '#e4ff1a' },
  { name: 'PYTHON',                   level: 85, sub: 'AI · Automation · Data Processing',    color: '#7b61ff' },
  { name: 'C LANGUAGE',               level: 80, sub: 'Microcontrollers · Real-time Systems', color: '#ff6b35' },
]

export function Skills() {
  const sectionRef   = useRef<HTMLElement>(null)
  const titleRef     = useRef<HTMLDivElement>(null)
  const gridRef      = useRef<HTMLDivElement>(null)
  const marqueeRef   = useRef<HTMLDivElement>(null)
  const titleInView  = useInView(titleRef, { once: true, margin: '-80px 0px' })

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Background grid: parallax upward as section scrolls ────────────────
      gsap.to(gridRef.current, {
        backgroundPositionY: '-50px',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // ── Marquee rows: scrub-driven entrance (appear as section enters) ──────
      if (marqueeRef.current) {
        gsap.fromTo(
          marqueeRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: marqueeRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

      // ── Accent sweep line across the top of the section ────────────────────
      const topBorder = sectionRef.current?.querySelector<HTMLDivElement>('.skills-top-border')
      if (topBorder) {
        gsap.fromTo(
          topBorder,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.8,
            ease: 'expo.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      }

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="skills"
      style={{
        background: '#080808',
        padding: 'clamp(4rem, 8vw, 8rem) 0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top gradient border — GSAP-animated scaleX */}
      <div
        className="skills-top-border"
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(228,255,26,0.25), transparent)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
        }}
      />

      {/* Subtle background grid with parallax */}
      <div
        ref={gridRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(228,255,26,0.012) 1px, transparent 1px), ' +
            'linear-gradient(90deg, rgba(228,255,26,0.012) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ── Marquee rows ── */}
      <div
        ref={marqueeRef}
        style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)', overflow: 'hidden', opacity: 0, position: 'relative', zIndex: 1 }}
      >
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            marginBottom: '0.75rem',
            animation: 'mq-left 32s linear infinite',
            willChange: 'transform',
          }}
        >
          {MARQUEE_ROW1.map((s, i) => <MarqueeChip key={`r1-${i}`} text={s} primary />)}
        </div>
        <div
          style={{
            display: 'flex',
            gap: '2rem',
            animation: 'mq-right 28s linear infinite',
            willChange: 'transform',
          }}
        >
          {MARQUEE_ROW2.map((s, i) => <MarqueeChip key={`r2-${i}`} text={s} />)}
        </div>
      </div>

      <div style={{ padding: '0 clamp(1.5rem, 4vw, 2.5rem)', maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section title */}
        <div
          ref={titleRef}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'clamp(2.5rem, 5vw, 5rem)',
          }}
        >
          <KineticHeading
            lines={[
              { text: 'CORE' },
              { text: 'SKILLS', color: '#e4ff1a' },
            ]}
            waveAmt={13}
            waveDelay={2.5}
          />

          <motion.span
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.7rem',
              color: '#333',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              paddingBottom: '0.5rem',
            }}
          >
            Proficiency Index
          </motion.span>
        </div>

        {/* Skill bars — 2-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: '2.5rem 4rem',
          }}
        >
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes skill-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.65; }
        }
      `}</style>
    </section>
  )
}

// ── Marquee Chip ───────────────────────────────────────────────────────────────
function MarqueeChip({ text, primary }: { text: string; primary?: boolean }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontFamily: "'Syne', sans-serif",
        fontWeight: primary ? 700 : 400,
        fontSize: primary ? 'clamp(0.95rem, 2.2vw, 1.55rem)' : 'clamp(0.85rem, 1.8vw, 1.3rem)',
        color: primary ? '#f0ede8' : '#2a2a2a',
        textTransform: 'uppercase',
        letterSpacing: primary ? '-0.01em' : '0.04em',
        flexShrink: 0,
        whiteSpace: 'nowrap',
      }}
    >
      {primary && <span style={{ color: '#e4ff1a', fontSize: '0.5em' }}>◈</span>}
      {text}
    </span>
  )
}

// ── Skill Bar — GSAP with gradient fill, shimmer, glow hover ─────────────────
function SkillBar({
  skill,
  index,
}: {
  skill: (typeof SKILLS)[0]
  index: number
}) {
  const wrapRef    = useRef<HTMLDivElement>(null)
  const fillRef    = useRef<HTMLDivElement>(null)
  const shimmerRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const wrap    = wrapRef.current
    const fill    = fillRef.current
    const shimmer = shimmerRef.current
    if (!wrap || !fill || !shimmer) return

    const delay = (index % 4) * 0.075

    const ctx = gsap.context(() => {

      // Entry: fade + slide up
      gsap.fromTo(
        wrap,
        { opacity: 0, y: 26 },
        {
          opacity: 1, y: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay,
          scrollTrigger: {
            trigger: wrap,
            start: 'top 87%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Bar fill: 0% → skill.level%
      gsap.fromTo(
        fill,
        { width: '0%' },
        {
          width: `${skill.level}%`,
          duration: 1.7,
          ease: 'expo.out',
          delay: delay + 0.3,
          scrollTrigger: {
            trigger: wrap,
            start: 'top 87%',
            toggleActions: 'play none none none',
          },
        }
      )

      // Percentage counter: 0 → level
      const counter = { val: 0 }
      const pctEl = wrap.querySelector<HTMLSpanElement>('.skill-pct')
      if (pctEl) {
        gsap.to(counter, {
          val: skill.level,
          duration: 1.7,
          ease: 'expo.out',
          delay: delay + 0.3,
          onUpdate: () => { pctEl.textContent = `${Math.round(counter.val)}%` },
          scrollTrigger: {
            trigger: wrap,
            start: 'top 87%',
            toggleActions: 'play none none none',
          },
        })
      }

      // Shimmer sweep after fill completes
      gsap.fromTo(
        shimmer,
        { x: '-120%', opacity: 0.9 },
        {
          x: '250%',
          opacity: 0,
          duration: 0.65,
          ease: 'power2.in',
          delay: delay + 0.3 + 1.5,
          scrollTrigger: {
            trigger: wrap,
            start: 'top 87%',
            toggleActions: 'play none none none',
          },
        }
      )

    })

    return () => ctx.revert()
  }, [index, skill.level])

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', opacity: 0 }}
    >
      {/* Label row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
            fontSize: '0.75rem',
            color: hovered ? '#f0ede8' : '#c8c2bc',
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            transition: 'color 0.3s',
          }}
        >
          {skill.name}
        </span>
        <span
          className="skill-pct"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '0.82rem',
            color: skill.color,
            animation: 'skill-pulse 1.8s ease-in-out infinite',
          }}
        >
          0%
        </span>
      </div>

      {/* Sub label */}
      <span
        style={{
          display: 'block',
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '0.62rem',
          color: '#333',
          letterSpacing: '0.07em',
          marginBottom: 10,
        }}
      >
        {skill.sub}
      </span>

      {/* Bar track */}
      <div
        style={{
          height: 3,
          background: '#161616',
          position: 'relative',
          overflow: 'visible',
          borderRadius: 99,
          boxShadow: hovered ? `0 0 14px ${skill.color}30` : 'none',
          transition: 'box-shadow 0.4s',
        }}
      >
        {/* Gradient fill */}
        <div
          ref={fillRef}
          style={{
            position: 'absolute',
            top: 0, left: 0, bottom: 0,
            width: '0%',
            background: `linear-gradient(to right, ${skill.color}, ${skill.color}cc 60%, ${skill.color}55)`,
            borderRadius: 99,
            willChange: 'width',
            overflow: 'hidden',
            boxShadow: hovered
              ? `0 0 16px ${skill.color}88, 2px 0 24px ${skill.color}55`
              : `0 0 8px ${skill.color}44`,
            transition: 'box-shadow 0.4s',
          }}
        >
          {/* Shimmer */}
          <div
            ref={shimmerRef}
            style={{
              position: 'absolute',
              top: 0, bottom: 0,
              width: '45%',
              background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.85), transparent)',
              transform: 'translateX(-120%)',
              borderRadius: 99,
            }}
          />
        </div>
      </div>
    </div>
  )
}
