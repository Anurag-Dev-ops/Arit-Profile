import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#footer' },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 3.6 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: 'clamp(1rem, 2vw, 1.3rem) clamp(1.25rem, 2.2vw, 2rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(3,3,3,0.74)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
          transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
        }}
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            background: 'none',
            border: 'none',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 300,
            fontSize: '1rem',
            color: '#fbfbfb',
            letterSpacing: '0.45em',
            textTransform: 'uppercase',
            cursor: 'none',
          }}
        >
          AJ
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'clamp(1rem, 2vw, 2rem)',
          }}
        >
          <ul
            className="nav-desktop-links"
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              gap: 'clamp(1rem, 1.8vw, 2rem)',
              alignItems: 'center',
            }}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink label={link.label} onClick={() => scrollTo(link.href)} />
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation menu"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 5,
              padding: '4px 0 4px 8px',
              minWidth: 30,
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{
                  opacity: i === 1 && menuOpen ? 0 : 1,
                  rotate: i === 0 && menuOpen ? 45 : i === 2 && menuOpen ? -45 : 0,
                  y: i === 0 && menuOpen ? 11 : i === 2 && menuOpen ? -11 : 0,
                }}
                transition={{ duration: 0.25 }}
                style={{ display: 'block', width: 22, height: 1, background: '#f0ede8' }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -20 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'rgba(0,0,0,0.96)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '2rem',
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {NAV_LINKS.map((link, i) => (
            <motion.li
              key={link.label}
              initial={{ x: -30, opacity: 0 }}
              animate={menuOpen ? { x: 0, opacity: 1 } : { x: -30, opacity: 0 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
            >
              <button
                onClick={() => scrollTo(link.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 200,
                  fontSize: 'clamp(2.5rem, 10vw, 4.5rem)',
                  color: '#f0ede8',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'none',
                }}
              >
                {link.label}
              </button>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <style>{`
        .nav-desktop-links {
          display: flex;
        }

        @media (max-width: 820px) {
          .nav-desktop-links {
            display: none;
          }
        }
      `}</style>
    </>
  )
}

function NavLink({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'none',
        border: 'none',
        position: 'relative',
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 200,
        fontSize: '0.7rem',
        color: hovered ? '#f4f4f4' : 'rgba(232,232,232,0.72)',
        letterSpacing: '0.32em',
        textTransform: 'uppercase',
        cursor: 'none',
        padding: '4px 0',
        transition: 'color 0.3s',
      }}
    >
      {label}
      <motion.span
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background: '#f5f5f5',
          transformOrigin: 'left',
          display: 'block',
        }}
      />
    </button>
  )
}
