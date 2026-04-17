import { useRef, useEffect } from 'react'
import { motion, useInView } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { KineticHeading } from './KineticHeading'

gsap.registerPlugin(ScrollTrigger)

/**
 * Footer section:
 * - Giant scrub-driven KineticHeading with GSAP parallax (replaces Motion useScroll
 *   which requires a non-static container — removed to avoid conflict with Lenis)
 * - GSAP-animated rainbow top border
 * - GSAP-animated CTA button pop
 * - Info columns
 */
export function Footer() {
  const sectionRef    = useRef<HTMLElement>(null)
  const titleRef      = useRef<HTMLDivElement>(null)
  const titleWrapRef  = useRef<HTMLDivElement>(null)   // GSAP parallax target
  const contentRef    = useRef<HTMLDivElement>(null)
  const borderRef     = useRef<HTMLDivElement>(null)
  const ctaWrapRef    = useRef<HTMLDivElement>(null)
  const bottomBarRef  = useRef<HTMLDivElement>(null)

  const titleInView   = useInView(titleRef,   { once: true, margin: '-60px 0px' })
  const contentInView = useInView(contentRef, { once: true, margin: '-60px 0px' })

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Title parallax — GSAP scrub replaces Motion useScroll/useTransform ──
      // Motion's useScroll requires the container to have a non-static CSS
      // position, which conflicts with Lenis's requirements on <html>.
      // GSAP ScrollTrigger reads Lenis's scroll position correctly via the
      // lenis.on('scroll', ScrollTrigger.update) sync in App.tsx.
      gsap.fromTo(
        titleWrapRef.current,
        { y: 60 },
        {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      )

      // ── Rainbow top border sweeps left → right ──────────────────────────
      gsap.fromTo(
        borderRef.current,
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

      // ── CTA button: scale-pop entrance ─────────────────────────────────
      gsap.fromTo(
        ctaWrapRef.current,
        { opacity: 0, scale: 0.88, y: 24 },
        {
          opacity: 1, scale: 1, y: 0,
          duration: 1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: ctaWrapRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Bottom bar: fade + rise ─────────────────────────────────────────
      gsap.fromTo(
        bottomBarRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bottomBarRef.current,
            start: 'top 96%',
            toggleActions: 'play none none none',
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={sectionRef}
      id="footer"
      style={{
        background: '#060606',
        padding: 'clamp(4rem, 8vw, 8rem) 0 clamp(2rem, 4vw, 4rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Rainbow gradient top border — GSAP-only */}
      <div
        ref={borderRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: 'linear-gradient(to right, #e4ff1a, #7b61ff, #36f9c5)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
        }}
      />

      <div
        style={{
          padding: '0 clamp(1.5rem, 4vw, 2.5rem)',
          maxWidth: 1400,
          margin: '0 auto',
        }}
      >
        {/* ── Big CTA text — GSAP parallax wrapper ── */}
        <div ref={titleRef} style={{ marginBottom: 'clamp(2rem, 5vw, 4rem)' }}>
          <div ref={titleWrapRef} style={{ willChange: 'transform' }}>
            <KineticHeading
              lines={[
                { text: "LET'S BUILD" },
                { text: 'TOGETHER.', color: '#e4ff1a', outlined: true },
              ]}
              fontSize="clamp(2.5rem, 7vw, 8rem)"
              letterSpacing="-0.04em"
              lineHeight={0.9}
              start="top 85%"
              scrub={1.4}
              scrubEnd="top 42%"
              waveAmt={18}
              waveDelay={3.0}
              entryStagger={0.024}
            />
          </div>
        </div>

        {/* ── Content row ── */}
        <motion.div
          ref={contentRef}
          initial={{ opacity: 0, y: 30 }}
          animate={contentInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem',
            marginBottom: 'clamp(3rem, 6vw, 5rem)',
          }}
        >
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            className="md:flex-row md:items-end md:justify-between"
          >
            {/* CTA button — GSAP pop-in */}
            <div ref={ctaWrapRef} style={{ opacity: 0 }}>
              <motion.a
                href="mailto:yuuvarit@gmail.com"
                data-cursor-hover
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  color: '#0a0a0a',
                  background: '#e4ff1a',
                  padding: '14px 28px',
                  borderRadius: 2,
                  textDecoration: 'none',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: 'none',
                }}
              >
                Get In Touch ↗
              </motion.a>
            </div>

            {/* Right: info columns */}
            <div style={{ display: 'flex', gap: 'clamp(2rem, 5vw, 4rem)' }}>
              <InfoCol
                title="Expertise"
                items={['Robotics', 'IOT Systems', 'PCB Design', '3D CAD', 'Python & C']}
              />
              <InfoCol
                title="Workshops"
                items={['IIT Bombay', 'DME', 'Hansraj College', 'DCAC', 'Kirori Mal']}
              />
            </div>
          </div>
        </motion.div>

        {/* ── Bottom bar ── */}
        <div
          ref={bottomBarRef}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid #0e0e0e',
            flexWrap: 'wrap',
            gap: '0.75rem',
            opacity: 0,
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.65rem',
              color: '#2a2a2a',
              letterSpacing: '0.1em',
            }}
          >
            © 2026 MAKER.BUILD — All rights reserved
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.65rem',
                color: '#2a2a2a',
                letterSpacing: '0.1em',
              }}
            >
              Engineered with precision
            </span>
            <span style={{ color: '#e4ff1a', fontSize: '0.75rem' }}>◈</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── Info Column ───────────────────────────────────────────────────────────────
function InfoCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '0.62rem',
          color: '#2a2a2a',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '0.75rem',
        }}
      >
        {title}
      </p>
      {items.map((item) => (
        <p
          key={item}
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.8rem',
            color: '#444',
            marginBottom: '0.4rem',
            letterSpacing: '0.02em',
          }}
        >
          {item}
        </p>
      ))}
    </div>
  )
}
