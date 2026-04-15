import { useState, useCallback, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomCursor } from './components/CustomCursor'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { RenderBoundary } from './components/RenderBoundary'

export type ThemeMode = 'engineering' | 'athletic'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('athletic')
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const freshId = setTimeout(() => ScrollTrigger.refresh(), 150)
    return () => clearTimeout(freshId)
  }, [])

  useEffect(() => {
    if (!progressRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.15,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = document.querySelectorAll<HTMLElement>('[data-scroll-section]')
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { clipPath: 'inset(6% 0 0 0)', opacity: 0 },
          {
            clipPath: 'inset(0% 0 0 0)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      const lines = document.querySelectorAll<HTMLElement>('[data-line-reveal]')
      lines.forEach((el, i) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.4,
            ease: 'expo.inOut',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <CustomCursor />
      <div
        ref={progressRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background:
            theme === 'athletic'
              ? 'linear-gradient(90deg, #ff5722 0%, rgba(255,87,34,0.35) 100%)'
              : 'linear-gradient(90deg, #39ff14 0%, rgba(57,255,20,0.35) 100%)',
          transformOrigin: 'left',
          transform: 'scaleX(0)',
          zIndex: 9998,
          pointerEvents: 'none',
        }}
      />

      <div
        data-theme={theme}
        style={{
          background: '#0a0a0a',
          minHeight: '100vh',
          opacity: 1,
          fontFamily: "'Montserrat', sans-serif",
          color: '#f0ede8',
          ['--theme-accent' as string]: theme === 'athletic' ? '#ff5722' : '#39ff14',
          ['--theme-accent-soft' as string]:
            theme === 'athletic' ? 'rgba(255,87,34,0.18)' : 'rgba(57,255,20,0.18)',
          ['--theme-accent-strong' as string]:
            theme === 'athletic' ? 'rgba(255,87,34,0.84)' : 'rgba(57,255,20,0.84)',
          ['--theme-accent-glow' as string]:
            theme === 'athletic' ? 'rgba(255,87,34,0.48)' : 'rgba(57,255,20,0.42)',
        }}
      >
        <RenderBoundary label="Navigation">
          <Navigation />
        </RenderBoundary>
        <main className="snap-scroll-root">
          <section className="snap-scroll-section">
            <RenderBoundary label="Hero">
              <Hero theme={theme} onThemeChange={setTheme} />
            </RenderBoundary>
          </section>
          <section className="snap-scroll-section">
            <RenderBoundary label="Projects">
              <Projects />
            </RenderBoundary>
          </section>
          <section className="snap-scroll-section">
            <RenderBoundary label="Skills">
              <Skills />
            </RenderBoundary>
          </section>
          <section className="snap-scroll-section">
            <RenderBoundary label="Experience">
              <Experience />
            </RenderBoundary>
          </section>
          <section className="snap-scroll-section">
            <RenderBoundary label="Footer">
              <Footer />
            </RenderBoundary>
          </section>
        </main>
      </div>

      <style>{`
        *, *::before, *::after {
          cursor: none !important;
          box-sizing: border-box;
        }

        ::selection {
          background: rgba(255,255,255,0.92);
          color: #050505;
        }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.42); }

        @keyframes ticker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        html {
          overflow-x: hidden;
          scroll-behavior: smooth;
        }

        body {
          background: #0a0a0a;
          color: #f0ede8;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .snap-scroll-root {
          min-height: 100vh;
          overflow: visible;
        }

        .snap-scroll-section {
          min-height: 100vh;
          scroll-snap-align: start;
          scroll-snap-stop: always;
          background: #0a0a0a;
          overflow: visible;
        }

        @supports (scroll-snap-type: y mandatory) {
          html {
            scroll-snap-type: y proximity;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
            scroll-snap-type: none;
          }
        }

        img { display: block; max-width: 100%; }

        h1, h2, h3, h4 {
          font-size: inherit;
          font-weight: inherit;
          line-height: inherit;
          margin: 0;
        }

        [data-scroll-section] {
          clip-path: inset(0% 0 0 0);
        }

        [data-line-reveal] {
          transform-origin: left;
        }

        @keyframes mq-left  { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes mq-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
      `}</style>
    </>
  )
}
