import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { KineticHeading } from './KineticHeading'
import powerBankImg from '../../assets/5393ad0dba4df36833be88dcc7232ea71a261596.png'
import humanoidImg from '../../assets/30c6f712556867c796ca67d0bd98db40bfbf9b06.png'
import mk4Img from '../../assets/86f9f6cc1080bbf44f461828eabcda0d3323285b.png'
import bikeImg from '../../assets/bike.jpeg'
import bluetoothCarImg from '../../assets/bluetooth-car.jpg'
import lineFollowingCarImg from '../../assets/line-following-car.jpeg'
import powerStationImg from '../../assets/power-station.jpeg'
import thermoelectricRefrigeratorImg from '../../assets/thermoelectric-refrigerator.jpg'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  id: string
  num: string
  name: string
  tags: string[]
  image?: string
  accent: string
  desc: string
}

const PROJECTS: Project[] = [
  {
    id: 'p01',
    num: '01',
    name: 'POWER BANKS',
    tags: ['ELECTRONICS', 'ENERGY'],
    image: powerBankImg,
    accent: '#e4ff1a',
    desc: 'Portable power systems with battery management, voltage regulation, and compact field-ready charging.',
  },
  {
    id: 'p02',
    num: '02',
    name: 'POWER STATION',
    tags: ['ELECTRONICS', 'ENERGY'],
    image: powerStationImg,
    accent: '#e4ff1a',
    desc: 'High-capacity portable backup system with inverter integration and multi-device support.',
  },
  {
    id: 'p03',
    num: '03',
    name: 'THERMOELECTRIC REFRIGERATOR',
    tags: ['ELECTRONICS', 'THERMAL'],
    image: thermoelectricRefrigeratorImg,
    accent: '#ff6b35',
    desc: 'Thermoelectric cooling with focus on efficiency, heat dissipation, and compact packaging.',
  },
  {
    id: 'p04',
    num: '04',
    name: 'WIFI / BT SECURITY LAB',
    tags: ['NETWORKING', 'SECURITY'],
    accent: '#ff3864',
    desc: 'Signal spoofing and jamming research environment built for controlled educational testing.',
  },
  {
    id: 'p05',
    num: '05',
    name: 'SMART DUSTBIN',
    tags: ['IOT', 'AUTOMATION'],
    accent: '#36f9c5',
    desc: 'Sensor-triggered smart waste system with touchless operation and real-time actuation.',
  },
  {
    id: 'p06',
    num: '06',
    name: 'BLIND STICK',
    tags: ['ASSISTIVE TECH', 'IOT'],
    accent: '#36f9c5',
    desc: 'Obstacle-aware assistive stick with responsive alerts for safer movement.',
  },
  {
    id: 'p07',
    num: '07',
    name: 'DRONE',
    tags: ['ROBOTICS', 'AERIAL'],
    accent: '#7b61ff',
    desc: 'Stable multi-rotor platform with sensor fusion and remote navigation control.',
  },
  {
    id: 'p08',
    num: '08',
    name: 'BLUETOOTH CAR',
    tags: ['ROBOTICS', 'BT'],
    image: bluetoothCarImg,
    accent: '#7b61ff',
    desc: 'Bluetooth-driven mobile platform with motor control and responsive steering.',
  },
  {
    id: 'p09',
    num: '09',
    name: 'LINE FOLLOWER',
    tags: ['ROBOTICS', 'AUTOMATION'],
    image: lineFollowingCarImg,
    accent: '#7b61ff',
    desc: 'Autonomous path-tracking robot using sensor-guided control logic.',
  },
  {
    id: 'p10',
    num: '10',
    name: 'FINGERPRINT LOCK',
    tags: ['SECURITY', 'IOT'],
    accent: '#ff3864',
    desc: 'Biometric access control using fingerprint authentication and secure switching.',
  },
  {
    id: 'p11',
    num: '11',
    name: 'HOME AUTOMATION',
    tags: ['IOT', 'SMART HOME'],
    accent: '#36f9c5',
    desc: 'Wireless appliance control system designed for connected domestic environments.',
  },
  {
    id: 'p12',
    num: '12',
    name: '50CC BIKE',
    tags: ['MECHANICAL', 'AUTOMOTIVE'],
    image: bikeImg,
    accent: '#ff9d2e',
    desc: 'Custom 50cc bike build focused on compact performance, chassis integration, and aggressive visual identity.',
  },
  {
    id: 'p13',
    num: '13',
    name: 'ELEMENTORIUM',
    tags: ['RESEARCH', 'INNOVATION'],
    accent: '#e4ff1a',
    desc: 'Experimental engineering system built for multi-domain prototyping and innovation research.',
  },
  {
    id: 'p14',
    num: '14',
    name: '2 AI HUMANOIDS',
    tags: ['ROBOTICS', 'AI'],
    image: humanoidImg,
    accent: '#7b61ff',
    desc: 'Humanoid systems with speech, sensing, and decision-aware interaction loops.',
  },
  {
    id: 'p15',
    num: '15',
    name: 'MK 4 MERAKAVA',
    tags: ['COMPETITION', 'AUTONOMOUS'],
    image: mk4Img,
    accent: '#e4ff1a',
    desc: 'Tank bot with object detection and pick-and-drop capability built for robotics competition.',
  },
]

const FEATURED_PROJECT_IDS = ['p15', 'p14', 'p02', 'p03'] as const
const FEATURED_PROJECTS = FEATURED_PROJECT_IDS.map(
  (id) => PROJECTS.find((project) => project.id === id)!
)

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const featuredRailRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [activeFeatured, setActiveFeatured] = useState(0)
  const hoveredProject = PROJECTS.find((project) => project.id === hoveredId) ?? null

  useEffect(() => {
    const section = sectionRef.current
    const rail = railRef.current
    if (!section || !rail) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail.children,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: rail,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, section)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const rail = featuredRailRef.current
    if (!rail) return

    const handleScroll = () => {
      const slideWidth = rail.clientWidth
      if (!slideWidth) return
      const nextIndex = Math.round(rail.scrollLeft / slideWidth)
      setActiveFeatured(Math.max(0, Math.min(FEATURED_PROJECTS.length - 1, nextIndex)))
    }

    handleScroll()
    rail.addEventListener('scroll', handleScroll, { passive: true })
    return () => rail.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollFeatured = (direction: -1 | 1) => {
    const rail = featuredRailRef.current
    if (!rail) return
    const nextIndex = (activeFeatured + direction + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    rail.scrollTo({ left: rail.clientWidth * nextIndex, behavior: 'smooth' })
    setActiveFeatured(nextIndex)
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{
        background: '#0a0a0a',
        padding: 'clamp(5rem, 9vw, 9rem) 0 clamp(3rem, 6vw, 6rem)',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(228,255,26,0.3), transparent)',
        }}
      />

      <div
        style={{
          padding: '0 clamp(1.5rem, 4vw, 2.5rem)',
          maxWidth: 1400,
          margin: '0 auto',
        }}
      >
        <FeaturedProjectsSlider
          railRef={featuredRailRef}
          activeIndex={activeFeatured}
          onPrev={() => scrollFeatured(-1)}
          onNext={() => scrollFeatured(1)}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'clamp(2.5rem, 5vw, 5rem)',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <KineticHeading
            lines={[
              { text: 'PROJECTS' },
              { text: 'BUILD', color: '#e4ff1a' },
            ]}
            waveAmt={12}
            waveDelay={2.6}
          />

          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.7rem',
              color: '#333',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              paddingBottom: '0.5rem',
            }}
          >
            {PROJECTS.length} Projects
          </span>
        </div>

        <div
          style={{
            height: 1,
            background: '#1a1a1a',
            marginBottom: '1.25rem',
          }}
        />

        <div
          ref={railRef}
          style={{
            display: 'grid',
            gridAutoFlow: 'column',
            gridAutoColumns: 'minmax(290px, 360px)',
            gap: '1rem',
            overflowX: 'auto',
            paddingBottom: '1rem',
            scrollbarWidth: 'thin',
          }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onEnter={() => setHoveredId(project.id)}
              onLeave={() => setHoveredId((current) => (current === project.id ? null : current))}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {hoveredProject ? <ProjectPreview project={hoveredProject} /> : null}
      </AnimatePresence>
    </section>
  )
}

function FeaturedProjectsSlider({
  railRef,
  activeIndex,
  onPrev,
  onNext,
}: {
  railRef: RefObject<HTMLDivElement | null>
  activeIndex: number
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div
      style={{
        marginBottom: 'clamp(3rem, 6vw, 5rem)',
        display: 'grid',
        gap: '1.35rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '1.25rem 1.5rem',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            display: 'grid',
            gap: '0.9rem',
          }}
        >
          <KineticHeading
            lines={[
              { text: 'FEATURED' },
              { text: 'PROJECTS', color: '#e4ff1a' },
            ]}
            fontSize="clamp(1.6rem, 4.2vw, 4.5rem)"
            waveAmt={11}
            waveDelay={2.5}
            entryStagger={0.022}
          />
          <p
            style={{
              margin: 0,
              maxWidth: 640,
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(0.82rem, 1.2vw, 0.94rem)',
              lineHeight: 1.6,
              color: '#8f8f8f',
              textWrap: 'balance',
            }}
          >
            Horizontal showcase for key builds: Mk 4 Merakava, Humanoid, Power Station, and Thermoelectric Refrigerator.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '0.6rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.68rem',
              color: '#575757',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              minWidth: 72,
            }}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(FEATURED_PROJECTS.length).padStart(2, '0')}
          </span>
          <SliderButton onClick={onPrev} label="Previous featured project">
            <ChevronLeft size={18} strokeWidth={2.2} />
          </SliderButton>
          <SliderButton onClick={onNext} label="Next featured project">
            <ChevronRight size={18} strokeWidth={2.2} />
          </SliderButton>
        </div>
      </div>

      <div
        ref={railRef}
        style={{
          display: 'grid',
          gridAutoFlow: 'column',
          gridAutoColumns: '100%',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          borderRadius: 8,
        }}
      >
        {FEATURED_PROJECTS.map((project) => (
          <FeaturedProjectSlide key={project.id} project={project} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {FEATURED_PROJECTS.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => {
              const rail = railRef.current
              if (!rail) return
              rail.scrollTo({ left: rail.clientWidth * index, behavior: 'smooth' })
              setTimeout(() => setActiveFeatured(index), 120)
            }}
            style={{
              appearance: 'none',
              border: 'none',
              background: 'transparent',
              padding: 0,
              cursor: 'pointer',
              display: 'grid',
              gap: '0.35rem',
              minWidth: 'min(180px, 42vw)',
              textAlign: 'left',
            }}
          >
            <span
              style={{
                height: 2,
                width: '100%',
                background: index === activeIndex ? project.accent : '#1e1e1e',
                transition: 'background 160ms ease',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.62rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: index === activeIndex ? '#f0ede8' : '#5b5b5b',
              }}
            >
              {project.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function FeaturedProjectSlide({ project }: { project: Project }) {
  return (
    <article
      style={{
        position: 'relative',
        borderRadius: 8,
        overflow: 'hidden',
        border: `1px solid ${project.accent}33`,
        height: 'clamp(300px, 42vw, 470px)',
        background: '#050505',
        scrollSnapAlign: 'start',
      }}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.7) contrast(1.08)',
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 70% 28%, ${project.accent}30 0%, transparent 24%), linear-gradient(120deg, rgba(0,0,0,0.98) 15%, rgba(18,18,18,0.94) 48%, ${project.accent}16 100%)`,
          }}
        />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0.58) 56%, rgba(0,0,0,0.24) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 'clamp(1.2rem, 2.4vw, 2rem)',
          right: 'clamp(1.2rem, 2.4vw, 2rem)',
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2.6rem, 7vw, 6rem)',
          lineHeight: 0.9,
          letterSpacing: '-0.05em',
          textTransform: 'uppercase',
          color: `${project.accent}22`,
          textAlign: 'right',
          width: 'min(46vw, 520px)',
          pointerEvents: 'none',
        }}
      >
        {project.num}
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          maxWidth: 700,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.58rem',
            color: project.accent,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}
        >
          Featured Project | {project.tags.join(' / ')}
        </span>
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 4vw, 3rem)',
            color: '#f0ede8',
            letterSpacing: '-0.02em',
            margin: '0 0 0.9rem',
          }}
        >
          {project.name}
        </h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1rem' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.55rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: project.accent,
                border: `1px solid ${project.accent}3b`,
                background: `${project.accent}12`,
                padding: '4px 8px',
                borderRadius: 4,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(0.8rem, 1.25vw, 0.95rem)',
            color: '#b4b4b4',
            maxWidth: 520,
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {project.desc}
        </p>
      </div>
    </article>
  )
}

function SliderButton({
  children,
  onClick,
  label,
}: {
  children: ReactNode
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        width: 42,
        height: 42,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 999,
        border: '1px solid #232323',
        background: 'rgba(255,255,255,0.02)',
        color: '#f0ede8',
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  )
}

function ProjectCard({
  project,
  onEnter,
  onLeave,
}: {
  project: Project
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <motion.article
      whileHover={{ y: -8, borderColor: `${project.accent}55` }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      data-cursor-hover
      data-cursor-text="VIEW"
      style={{
        minHeight: 420,
        borderRadius: 8,
        overflow: 'hidden',
        border: '1px solid #171717',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))',
        display: 'flex',
        flexDirection: 'column',
        opacity: 0,
      }}
    >
      <div
        style={{
          height: 210,
          position: 'relative',
          background: project.image
            ? '#050505'
            : `linear-gradient(135deg, ${project.accent}22 0%, rgba(255,255,255,0.02) 100%)`,
          overflow: 'hidden',
        }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'grid',
              placeItems: 'center',
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: '1.1rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: project.accent,
              opacity: 0.44,
            }}
          >
            {project.name}
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            border: `1px solid ${project.accent}44`,
            background: 'rgba(0,0,0,0.62)',
            color: project.accent,
            padding: '0.35rem 0.55rem',
            borderRadius: 4,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.62rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
          }}
        >
          {project.num}
        </div>
      </div>

      <div
        style={{
          padding: '1rem 1rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.9rem',
          flex: 1,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
          }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.55rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                border: `1px solid ${project.accent}2e`,
                color: project.accent,
                padding: '3px 7px',
                borderRadius: 4,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h4
          style={{
            margin: 0,
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: '1.2rem',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: '#f0ede8',
            textTransform: 'uppercase',
          }}
        >
          {project.name}
        </h4>

        <p
          style={{
            margin: 0,
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.86rem',
            lineHeight: 1.65,
            color: '#9a9a9a',
          }}
        >
          {project.desc}
        </p>
      </div>
    </motion.article>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  const isFullscreenPreview = project.id === 'p03'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 140,
        pointerEvents: 'none',
        background: '#050505',
        overflow: 'hidden',
      }}
    >
      {project.image && isFullscreenPreview ? (
        <motion.img
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          src={project.image}
          alt={project.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
          filter: 'contrast(1.08) saturate(1.04)',
          }}
        />
      ) : null}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '68px 68px',
          opacity: 0.16,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isFullscreenPreview
            ? `linear-gradient(120deg, ${project.accent}16 0%, rgba(5,5,5,0.16) 24%, rgba(5,5,5,0.06) 52%, rgba(5,5,5,0.22) 100%)`
            : `linear-gradient(120deg, ${project.accent}14 0%, rgba(5,5,5,0) 30%, rgba(5,5,5,0) 100%)`,
        }}
      />

      {isFullscreenPreview ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.92) 24%, rgba(5,5,5,0.56) 46%, rgba(5,5,5,0.12) 72%, rgba(5,5,5,0.3) 100%)',
          }}
        />
      ) : (
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 'min(44vw, 640px)',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                opacity: 1,
                filter: 'contrast(1.08) saturate(1.02)',
              }}
            />
          ) : null}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(5,5,5,1) 0%, rgba(5,5,5,0.18) 34%, rgba(5,5,5,0.08) 58%, rgba(5,5,5,0.42) 100%)',
            }}
          />
        </motion.div>
      )}

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          maxWidth: 1400,
          margin: '0 auto',
          padding: 'clamp(5rem, 8vw, 7rem) clamp(1.5rem, 5vw, 4rem)',
          display: 'grid',
          alignContent: 'center',
        }}
      >
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.15rem' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '0.58rem',
                color: project.accent,
                border: `1px solid ${project.accent}3d`,
                background: `${project.accent}10`,
                padding: '4px 9px',
                borderRadius: 4,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.76rem',
            color: project.accent,
            letterSpacing: '0.2em',
            marginBottom: '1rem',
            textTransform: 'uppercase',
          }}
        >
          {project.num}
        </div>

        <div
          style={{
            position: 'absolute',
            right: 'clamp(1rem, 3vw, 2rem)',
            top: '50%',
            transform: 'translateY(-50%)',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(3rem, 7vw, 6.5rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            textTransform: 'uppercase',
            color: `${project.accent}18`,
            textAlign: 'right',
            width: 'min(42vw, 560px)',
          }}
        >
          {project.name}
        </div>

        <h3
          style={{
            margin: 0,
            maxWidth: 'min(72vw, 720px)',
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(2.4rem, 7vw, 6rem)',
            lineHeight: 0.9,
            letterSpacing: '-0.04em',
            textTransform: 'uppercase',
            color: '#f1ece5',
          }}
        >
          {project.name}
        </h3>

        <p
          style={{
            margin: '1.6rem 0 0',
            maxWidth: 560,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(1rem, 1.7vw, 1.35rem)',
            lineHeight: 1.6,
            color: '#a6a6a6',
          }}
        >
          {project.desc}
        </p>
      </div>
    </motion.div>
  )
}
