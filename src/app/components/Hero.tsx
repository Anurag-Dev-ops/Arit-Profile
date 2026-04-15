import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import heroInstagramPhoto from '@/assets/profile.png'
import type { ThemeMode } from '../App'

const SPLINE_URL =
  'https://my.spline.design/thresholddarkambientuicopy-sgZTmES0LJSuytpOxtzrnsLO/'

const THEMES = {
  engineering: {
    label: 'MECHATRONICS',
    summary: '',
    location: 'New Delhi',
    stats: [],
    ticker: ['BUILDING THE FUTURE THROUGH MECHATRONICS, AI, AND INNOVATIVE HARDWARE SOLUTIONS'],
    logs: [
      '[00:01] CORE_A :: Mechatronics mode online.',
      '[00:03] MODEL :: Spline engineering ambient loaded.',
      '[00:05] PIPELINE :: Prototypes, systems thinking, execution.',
    ],
  },
  athletic: {
    label: 'ATHLETIC',
    summary: '',
    location: 'Circuit Active',
    stats: [],
    ticker: [
      'NATIONAL TABLE TENNIS',
      'EQUESTRIAN DISCIPLINE',
      'MUN LEADERSHIP',
      'AI AND ROBOTICS',
      'DISCIPLINE / DIPLOMACY / EXECUTION',
    ],
    logs: [
      '[00:01] CORE_B :: Athletic protocol online.',
      '[00:03] VISUAL :: Wireframe racket-horse composite rendered.',
      '[00:05] FEED :: Leadership, athletics, and technical pursuits synchronized.',
      '[00:07] FOOTER :: System Log terminal ready.',
    ],
  },
} satisfies Record<
  ThemeMode,
  {
    label: string
    summary: string
    location: string
    stats: string[][]
    ticker: string[]
    logs: string[]
  }
>

export function Hero({
  theme,
  onThemeChange,
}: {
  theme: ThemeMode
  onThemeChange: (theme: ThemeMode) => void
}) {
  const [logOpen, setLogOpen] = useState(false)
  const content = THEMES[theme]
  const ticker = useMemo(() => content.ticker.join('   |   '), [content.ticker])
  const showEngineeringMinimal = theme === 'engineering'

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setLogOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="hero" data-theme={theme} className={`hero hero--${theme}`}>
      <iframe
        src={SPLINE_URL}
        title="Background 3D scene"
        allowFullScreen
        className="hero__spline"
      />
      <div className="hero__shade hero__shade--primary" />
      <div className="hero__shade hero__shade--glow" />
      <div className="hero__shade hero__shade--vignette" />

      <div className="hero__content">
        <div className="hero__grid">
          <div className="hero__left">
            <div className="hero__meta">
              <span className="hero__eyebrow">Dual-Core Portfolio</span>
              <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
              <span className="hero__mode">{content.label}</span>
            </div>
            <LoopingTypewriter text="ARIT JAIN" />
            {content.summary ? (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="hero__summary"
              >
                {content.summary}
              </motion.p>
            ) : null}
          </div>

          <div className="hero__center">
            {!showEngineeringMinimal ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
                className="hero__visual"
              >
                <AthleticWireframe />
              </motion.div>
            ) : null}
          </div>

          <div className="hero__right">
            {theme === 'engineering' ? <EngineeringLinkPanel /> : <AthleticProfileSummary />}

            {content.stats.length ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1 }}
                className="hero__stats"
              >
                {content.stats.map(([value, label]) => (
                  <div key={label} className="hero__stat">
                    <div className="hero__statValue">{value}</div>
                    <div className="hero__statLabel">{label}</div>
                  </div>
                ))}
              </motion.div>
            ) : null}
          </div>
        </div>

        {ticker ? (
          <div className="hero__ticker">
            <div className="hero__tickerTrack">
              {[0, 1, 2].map((i) => (
                <span key={i}>{ticker}</span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="hero__footer">
          <div className="hero__scroll">
            <span>Scroll</span>
            <motion.div
              animate={{ scaleY: [0.45, 1, 0.45] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hero__scrollLine"
            />
          </div>

          <div className="hero__actions">
            <button type="button" onClick={() => setLogOpen((v) => !v)} className="hero__logButton">
              System Log
            </button>
            <div className="hero__location">{content.location}</div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {logOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close system log"
              className="hero__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLogOpen(false)}
            />
            <motion.aside
              className="hero__terminal"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero__terminalHead">
                <div>
                  <div className="hero__terminalTitle">System Log</div>
                  <div className="hero__terminalSub">{content.label} runtime summary</div>
                </div>
                <button type="button" onClick={() => setLogOpen(false)} className="hero__close">
                  Close
                </button>
              </div>
              <div className="hero__terminalBody">
                {content.logs.map((log) => (
                  <div key={log} className="hero__terminalRow">
                    {log}
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
          background: #000;
        }
        .hero__spline,
        .hero__shade,
        .hero__overlay {
          position: absolute;
          inset: 0;
        }
        .hero__spline {
          width: 100%;
          height: 100%;
          border: none;
          background: #000;
          filter: brightness(0.46) contrast(1.18) saturate(0.78);
          z-index: 0;
          transition: opacity .6s ease;
        }
        .hero--athletic .hero__spline {
          opacity: 0;
          pointer-events: none;
        }
        .hero__shade {
          pointer-events: none;
          z-index: 1;
        }
        .hero__shade--primary {
          background: linear-gradient(90deg, rgba(0,0,0,.92) 0%, rgba(0,0,0,.78) 21%, rgba(0,0,0,.34) 43%, rgba(0,0,0,.32) 58%, rgba(0,0,0,.78) 80%, rgba(0,0,0,.94) 100%);
        }
        .hero--athletic .hero__shade--primary {
          background: linear-gradient(90deg, rgba(0,0,0,.96) 0%, rgba(0,0,0,.86) 20%, rgba(0,0,0,.52) 45%, rgba(0,0,0,.46) 58%, rgba(0,0,0,.84) 80%, rgba(0,0,0,.96) 100%);
        }
        .hero__shade--glow {
          background: radial-gradient(circle at 51% 48%, rgba(108,206,227,.16) 0%, rgba(108,206,227,.07) 13%, rgba(108,206,227,.02) 23%, rgba(108,206,227,0) 37%), radial-gradient(circle at 54% 51%, rgba(255,255,255,.1) 0%, rgba(255,255,255,0) 18%);
          opacity: .76;
        }
        .hero--athletic .hero__shade--glow {
          background: radial-gradient(circle at 50% 46%, rgba(255,87,34,.22) 0%, rgba(255,87,34,.08) 18%, rgba(255,87,34,.02) 30%, rgba(255,87,34,0) 44%), radial-gradient(circle at 50% 50%, rgba(255,255,255,.06) 0%, rgba(255,255,255,0) 24%);
        }
        .hero__shade--vignette {
          background: radial-gradient(ellipse 76% 84% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,.12) 42%, rgba(0,0,0,.58) 74%, rgba(0,0,0,.94) 100%);
        }
        .hero__content {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          padding: clamp(5.4rem, 8vw, 7.5rem) clamp(1.25rem, 2vw, 2rem) clamp(1.1rem, 2vw, 1.8rem);
        }
        .hero__grid {
          display: grid;
          grid-template-columns: minmax(300px,1fr) minmax(360px,1.2fr) minmax(280px,.9fr);
          gap: clamp(1rem, 2.4vw, 2rem);
          align-items: center;
          flex: 1;
        }
        .hero__left,
        .hero__center,
        .hero__right {
          min-height: min(620px, calc(100vh - 14rem));
        }
        .hero__left {
          max-width: 520px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 1.4rem;
        }
        .hero__meta,
        .hero__actions,
        .hero__scroll {
          display: flex;
          align-items: center;
          gap: .95rem;
        }
        .hero__eyebrow,
        .hero__mode,
        .hero__statLabel,
        .hero__ticker span,
        .hero__location,
        .hero__logButton,
        .hero__terminalTitle,
        .hero__terminalSub,
        .hero__close,
        .hero__summary,
        .hero__scroll span {
          font-family: 'Montserrat', sans-serif;
          text-transform: uppercase;
        }
        .hero__eyebrow {
          font-size: .68rem;
          font-weight: 300;
          letter-spacing: .34em;
          color: rgba(244,244,244,.58);
        }
        .hero__mode,
        .hero__ticker span,
        .hero__terminalTitle {
          color: var(--theme-accent);
        }
        .hero__mode {
          font-size: .7rem;
          font-weight: 400;
          letter-spacing: .3em;
        }
        .hero__summary {
          margin: 0;
          max-width: 420px;
          font-size: clamp(.9rem,1.15vw,1rem);
          font-weight: 300;
          line-height: 1.8;
          letter-spacing: .05em;
          color: rgba(235,235,235,.8);
        }
        .hero__center,
        .hero__visual,
        .hero__right {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero__visual {
          width: min(100%, 580px);
        }
        .hero__rightPanel {
          display: flex;
          justify-content: center;
          width: 100%;
        }
        .hero__profileSummary {
          position: relative;
          max-width: 380px;
          padding: clamp(1.2rem, 2vw, 1.65rem);
          border: 1px solid rgba(255,87,34,.28);
          border-radius: 8px;
          background: rgba(0,0,0,.42);
          box-shadow: 0 18px 60px rgba(255,87,34,.16);
        }
        .hero__profileSummary p {
          margin: 0;
          font: 300 clamp(.88rem, 1.05vw, 1rem)/1.75 'Montserrat', sans-serif;
          letter-spacing: .05em;
          color: rgba(240,240,240,.82);
        }
        .hero__portraitWrap {
          position: relative;
          width: clamp(205px,18vw,270px);
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.2);
          box-shadow: 0 24px 90px rgba(0,0,0,.58);
          background: radial-gradient(circle at 48% 36%, rgba(92,118,124,.42), rgba(9,13,14,.96) 58%, #000 100%);
        }
        .hero--athletic .hero__portraitWrap {
          box-shadow: 0 18px 60px rgba(255,87,34,.18);
          background: radial-gradient(circle at 48% 36%, rgba(255,132,84,.26), rgba(14,11,10,.96) 58%, #000 100%);
        }
        .hero__portrait,
        .hero__portraitOverlay {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .hero__portrait {
          object-fit: cover;
          object-position: 50% 38%;
          filter: grayscale(1) brightness(.62) contrast(1.18);
          mix-blend-mode: screen;
          opacity: .78;
        }
        .hero--athletic .hero__portrait {
          filter: grayscale(1) brightness(.68) contrast(1.06);
        }
        .hero__portraitOverlay {
          background: radial-gradient(circle at 50% 32%, rgba(141,179,188,.12), rgba(0,0,0,.22) 42%, rgba(0,0,0,.74) 100%), linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.48));
          pointer-events: none;
        }
        .hero__engineeringLink {
          display: block;
          width: min(100%, 300px);
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 20px 60px rgba(0,0,0,.42);
        }
        .hero__engineeringLink img {
          width: 100%;
          height: auto;
          display: block;
        }
        .hero--athletic .hero__portraitOverlay {
          background: radial-gradient(circle at 50% 32%, rgba(255,104,51,.16), rgba(0,0,0,.22) 42%, rgba(0,0,0,.74) 100%), linear-gradient(180deg, rgba(0,0,0,.08), rgba(0,0,0,.48));
        }
        .hero__right {
          position: relative;
          flex-direction: column;
        }
        .hero__stats {
          position: absolute;
          top: calc(48% + clamp(112px, 10vw, 148px));
          right: clamp(5rem, 8vw, 9rem);
          width: 100%;
          max-width: clamp(205px,18vw,270px);
          display: grid;
          grid-template-columns: repeat(3, minmax(72px,1fr));
          gap: clamp(1rem, 1.8vw, 1.8rem);
        }
        .hero__stat { text-align: center; }
        .hero__statValue {
          color: #fff;
          font: 300 clamp(1.2rem,1.7vw,1.52rem)/1 'Montserrat', sans-serif;
        }
        .hero__statLabel {
          margin-top: .44rem;
          font-size: .58rem;
          font-weight: 200;
          letter-spacing: .2em;
          color: rgba(226,226,226,.7);
        }
        .hero__ticker {
          min-height: 44px;
          display: flex;
          align-items: center;
          overflow: hidden;
          pointer-events: none;
        }
        .hero__tickerTrack {
          display: flex;
          width: max-content;
          white-space: nowrap;
          animation: heroTicker 22s linear infinite;
        }
        .hero__ticker span {
          padding-right: 5rem;
          font-size: clamp(.78rem,1vw,.92rem);
          font-weight: 400;
          letter-spacing: .22em;
        }
        .hero__footer {
          min-height: 72px;
          padding-top: clamp(1rem, 2vw, 1.8rem);
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          border-top: 1px solid rgba(255,255,255,.12);
        }
        .hero__scroll span,
        .hero__location {
          font-size: .7rem;
          font-weight: 200;
          letter-spacing: 15px;
          color: rgba(236,236,236,.74);
        }
        .hero__scrollLine {
          width: 2px;
          height: 52px;
          transform-origin: top;
          background: linear-gradient(180deg, rgba(255,255,255,.94) 0%, rgba(255,255,255,.12) 100%);
        }
        .hero__logButton {
          border: 1px solid var(--theme-accent-strong);
          background: rgba(0,0,0,.65);
          color: var(--theme-accent);
          padding: .75rem 1rem;
          border-radius: 6px;
          font-size: .64rem;
          font-weight: 500;
          letter-spacing: .24em;
          box-shadow: 0 0 24px var(--theme-accent-soft);
        }
        .hero__overlay {
          z-index: 4;
          border: none;
          background: rgba(0,0,0,.54);
          backdrop-filter: blur(12px);
        }
        .hero__terminal {
          position: absolute;
          right: clamp(1.25rem, 2vw, 2rem);
          bottom: clamp(5.5rem, 8vw, 7rem);
          z-index: 5;
          width: min(92vw, 420px);
          background: rgba(3,3,3,.94);
          border: 1px solid var(--theme-accent-strong);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 20px 90px rgba(0,0,0,.55), 0 0 44px var(--theme-accent-soft);
        }
        .hero__terminalHead {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: .95rem 1rem;
          border-bottom: 1px solid rgba(255,255,255,.08);
        }
        .hero__terminalTitle {
          font-size: .64rem;
          font-weight: 400;
          letter-spacing: .28em;
        }
        .hero__terminalSub {
          margin-top: .35rem;
          font-size: .62rem;
          font-weight: 300;
          letter-spacing: .18em;
          color: rgba(255,255,255,.54);
        }
        .hero__close {
          border: none;
          background: transparent;
          color: rgba(255,255,255,.72);
          font-size: .72rem;
          letter-spacing: .26em;
        }
        .hero__terminalBody {
          padding: 1rem;
          display: grid;
          gap: .85rem;
        }
        .hero__terminalRow {
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 6px;
          padding: .85rem .95rem;
          background: rgba(255,255,255,.02);
          font: .74rem/1.5 'Bitcount Grid Double', system-ui;
          letter-spacing: .08em;
          color: #f2f2f2;
        }
        .typewriter-loop {
          width: 11.05ch;
          overflow: hidden;
          white-space: nowrap;
          border-right: 2px solid rgba(255,255,255,.75);
          animation: typewriterLoop 5s steps(9,end) infinite, blinkingCursor 500ms steps(9,end) infinite;
        }
        @keyframes heroTicker {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes typewriterLoop {
          0% { width: 0; }
          38%, 62% { width: 11.05ch; }
          100% { width: 0; }
        }
        @keyframes blinkingCursor {
          from { border-right-color: rgba(255,255,255,.75); }
          to { border-right-color: transparent; }
        }
        @media (max-width: 1120px) {
          .hero__grid {
            grid-template-columns: minmax(250px,.95fr) minmax(300px,1fr) minmax(240px,.9fr);
          }
        }
        @media (max-width: 980px) {
          .hero__grid { grid-template-columns: 1fr; gap: 2rem; }
          .hero__left, .hero__center, .hero__right { min-height: auto; width: 100%; }
          .hero__left { align-items: center; text-align: center; }
          .hero__stats { position: static; max-width: 320px; }
          .hero__rightPanel { margin-bottom: 1.25rem; }
        }
        @media (max-width: 640px) {
          .hero__stats { grid-template-columns: repeat(3, minmax(64px,1fr)); }
          .hero__footer, .hero__actions { flex-wrap: wrap; }
          .hero__scroll span, .hero__location { letter-spacing: .55em; }
        }
      `}</style>
    </section>
  )
}

function ThemeToggle({
  theme,
  onThemeChange,
}: {
  theme: ThemeMode
  onThemeChange: (theme: ThemeMode) => void
}) {
  const athletic = theme === 'athletic'
  return (
    <button
      type="button"
      aria-label={`Switch to ${athletic ? 'engineering' : 'athletic'} mode`}
      onClick={() => onThemeChange(athletic ? 'engineering' : 'athletic')}
      style={{
        position: 'relative',
        width: 84,
        height: 32,
        borderRadius: 999,
        border: '1px solid rgba(255,255,255,.16)',
        background: 'rgba(255,255,255,.04)',
        padding: 4,
      }}
    >
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 999,
          background: athletic
            ? 'linear-gradient(90deg, rgba(255,87,34,.16), rgba(255,87,34,.04))'
            : 'linear-gradient(90deg, rgba(57,255,20,.12), rgba(57,255,20,.03))',
        }}
      />
      <motion.span
        animate={{ x: athletic ? 52 : 0 }}
        transition={{ duration: .32, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          display: 'block',
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: athletic ? '#ff5722' : '#39ff14',
          boxShadow: athletic ? '0 0 18px rgba(255,87,34,.45)' : '0 0 18px rgba(57,255,20,.4)',
        }}
      />
    </button>
  )
}

function EngineeringLinkPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
      className="hero__rightPanel"
    >
      <a
        href="https://www.instagram.com/aelotrix?igsh=N2hsN3VqbGx4cmlp"
        target="_blank"
        rel="noreferrer"
        className="hero__engineeringLink"
        aria-label="Open Instagram profile"
      >
        <img src={heroInstagramPhoto} alt="Instagram profile preview" />
      </a>
    </motion.div>
  )
}

function AthleticProfileSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
      className="hero__profileSummary"
    >
      <p>
        National-level table tennis player and equestrian, active MUN leader and delegate
        across major conferences, combining leadership, discipline, and global awareness
        with strong academic and technical pursuits in AI and robotics.
      </p>
    </motion.div>
  )
}

function EngineeringCard() {
  return (
    <div
      style={{
        width: 'min(100%, 420px)',
        border: '1px solid rgba(255,255,255,.09)',
        borderRadius: 8,
        padding: '1.2rem 1.4rem',
        background: 'rgba(255,255,255,.03)',
      }}
    >
      <div style={{ font: "300 .72rem 'Montserrat', sans-serif", letterSpacing: '.34em', textTransform: 'uppercase', color: 'rgba(255,255,255,.5)' }}>
        Engineering visual runtime
      </div>
      <div style={{ marginTop: '.9rem', font: "1rem/1.7 'Bitcount Grid Double', system-ui", letterSpacing: '.08em', color: 'rgba(255,255,255,.82)' }}>
        Spline ambient scene active.
        <br />
        Toggle Core B to switch into athletic wireframe mode.
      </div>
    </div>
  )
}

function AthleticWireframe() {
  return (
    <motion.div
      animate={{ rotate: [0, 1.2, 0, -1.2, 0] }}
      transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'relative',
        width: 'min(100%, 580px)',
        aspectRatio: '1 / 1',
        borderRadius: 8,
        overflow: 'hidden',
        background: 'radial-gradient(circle at center, rgba(255,87,34,.08) 0%, rgba(255,87,34,.02) 28%, rgba(0,0,0,0) 52%)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '8%',
          opacity: .34,
          backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
          backgroundSize: '46px 46px',
        }}
      />
      <svg viewBox="0 0 580 580" style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 0 26px rgba(255,87,34,.3))' }}>
        <g fill="none" stroke="var(--theme-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="335" cy="252" rx="128" ry="162" />
          <line x1="248" y1="366" x2="178" y2="470" />
          <line x1="286" y1="388" x2="214" y2="500" />
          <line x1="231" y1="448" x2="267" y2="475" />
          <path d="M139 296C160 236 196 186 243 156C277 134 321 122 363 130C408 138 455 169 474 212C486 241 488 272 478 300C469 326 451 350 426 365C396 383 349 393 304 384C263 376 220 354 186 325C164 307 149 301 139 296Z" />
          <path d="M174 299L200 262L227 247L266 229L292 196L327 175L356 174L383 189L412 190L437 214L436 243L418 261L391 258L369 271L343 292L314 298L281 315L244 326L210 323L188 314L174 299Z" strokeDasharray="6 10" opacity=".9" />
          <path d="M199 257L233 255L264 242L282 223L319 210L354 210L381 219L405 236" opacity=".8" />
          <path d="M210 324L224 290L246 271L278 258L304 244L333 240L357 245L386 264" opacity=".7" />
          <path d="M270 208L278 182L298 164L326 158L354 167L369 188" opacity=".74" />
          <path d="M260 321L275 345L307 356L340 352L367 335L384 309" opacity=".74" />
          <path d="M326 160L342 122L368 95L398 82L430 79L455 92L470 118L468 147L451 171L426 188" opacity=".52" />
          <circle cx="199" cy="257" r="4" fill="var(--theme-accent)" />
          <circle cx="318" cy="210" r="4" fill="var(--theme-accent)" />
          <circle cx="386" cy="264" r="4" fill="var(--theme-accent)" />
          <circle cx="430" cy="79" r="3.5" fill="var(--theme-accent)" />
          <circle cx="231" cy="448" r="5" fill="var(--theme-accent)" />
        </g>
      </svg>
    </motion.div>
  )
}

function LoopingTypewriter({ text }: { text: string }) {
  return (
    <h1
      className="typewriter-loop"
      style={{
        margin: 0,
        fontFamily: "'Bitcount Grid Double', system-ui",
        fontWeight: 300,
        fontSize: 'clamp(1.9rem, 3.9vw, 3.72rem)',
        lineHeight: 1,
        letterSpacing: '.15em',
        color: '#fbfbfb',
        textTransform: 'uppercase',
        textShadow: '0 8px 26px rgba(0,0,0,.3)',
      }}
    >
      {text}
    </h1>
  )
}
