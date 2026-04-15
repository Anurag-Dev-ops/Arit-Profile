import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion, useInView } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { KineticHeading } from './KineticHeading'

gsap.registerPlugin(ScrollTrigger)

const WORKSHOPS = [
  { inst: 'IIT Bombay', type: 'WORKSHOP', color: '#e4ff1a' },
  { inst: 'DME', type: 'WORKSHOP', color: '#e4ff1a' },
  { inst: 'DCAC', type: 'WORKSHOP', color: '#e4ff1a' },
  { inst: 'Hansraj College', type: 'WORKSHOP', color: '#e4ff1a' },
  { inst: 'Kirori Mal', type: 'WORKSHOP', color: '#e4ff1a' },
  { inst: 'Robo Rangers', type: 'EVENT', color: '#7b61ff' },
  { inst: 'AI Flood', type: 'EVENT', color: '#7b61ff' },
]

const COMPETITION_GROUPS = [
  {
    title: 'secretariat:',
    accent: '#ff6b35',
    items: [
      "Debate4change Maiden Edition '25",
      "Mayoor Model United Nations'24",
      "Mayoor Model United Nations'25",
      "Trintetra Youth Forum'25",
      "The Generational youth summit'25",
    ],
  },
  {
    title: 'Delegation:',
    accent: '#7b61ff',
    items: [
      "Mayoor Model United Nations'21- UNEP",
      "Mayoor Model United Nations'22- UNEP",
      "Mayoor Model United Nations'23- UNCSW",
      "Altior Model United Nations'23-AISM",
      "Nomad Model United Nations'24-UNGA",
      "Enora Model United Nations'24-IP (SPECIAL MENTION)",
    ],
  },
  {
    title: 'Sports :-',
    accent: '#36f9c5',
    items: ['Nationals in table tennis and state equestrian(horse rider)'],
  },
  {
    title: 'TT:-',
    accent: '#e4ff1a',
    items: [
      "1st UP state ranking Sultanpur'22",
      "2nd UP state ranking Gautum budh nagar'22",
      "3rd UP state ranking ghaziabad'22",
      "UP state championship meerut'22",
      "District tt championship noida '22",
      "Ms Gandhi Trophy Billabong high international noida'23",
      "1st Delhi State ranking Swaroop Nagar'23",
      "Mount Caramel Delhi State Ranking'23",
      "Ping Pong 3rd Delhi State Ranking'23",
      "Neelgiri Safex Delhi State Ranking'23",
      "District tt tournament'23",
      "Neelgiri Stag Delhi State tt championship'23",
      "UTT national ranking tt championship hyderabad '23",
      "UTT National Ranking TT Ranking kerala'23",
      "UTT National Ranking Panchukla'23",
      "8th sk pandey interschool tt championship'24",
      "Safex Delhi State Ranking hansraj model'24",
      "Ping Pong Delhi State Rajendra Nagar'24",
      "Alight TT interchool tournament'24",
      "UTT national Ranking tt championship kangra'24",
      "School CBSE cluster firozabad'24",
      "Safex Delhi State Ranking tt tournament'25",
      "UTT national ranking tt chamionship Vadodara'25",
      "UTT national ranking tt championship Delhi'25",
      "school CBSE cluster Shahnjahanpur'25",
    ],
  },
  {
    title: 'Horse Riding',
    accent: '#36f9c5',
    items: [
      "Up horse show'23",
      'Escorted various chief guests in the school',
    ],
  },
]

const OTHER_WORKS = [
  {
    title: 'Social Media Marketing',
    desc: 'Brand growth strategies, audience engagement, content scheduling, and analytics-driven campaigns across Instagram, YouTube, and LinkedIn.',
    icon: 'SM',
    color: '#e4ff1a',
  },
  {
    title: 'Graphic Designing',
    desc: 'Visual communication, branding, motion graphics and digital media production.',
    icon: 'GD',
    color: '#36f9c5',
  },
  {
    title: 'Content Creation',
    desc: 'Technical documentation, educational content, workshop material and media.',
    icon: 'CC',
    color: '#7b61ff',
  },
]

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const topBorderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        topBorderRef.current,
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      style={{
        background: '#0a0a0a',
        padding: 'clamp(4rem, 8vw, 8rem) 0',
        position: 'relative',
      }}
    >
      <div
        ref={topBorderRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(to right, transparent, rgba(123,97,255,0.3), transparent)',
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
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)' }}>
          <KineticHeading
            lines={[
              { text: 'EXPERIENCE &' },
              { text: 'ACHIEVEMENTS', color: '#7b61ff' },
            ]}
            fontSize="clamp(1.6rem, 4.2vw, 5rem)"
            waveAmt={11}
            waveDelay={2.8}
            entryStagger={0.02}
          />
        </div>

        <SubSection label="Workshops Conducted" accent="#e4ff1a">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 160px), 1fr))',
              gap: '0.85rem',
            }}
          >
            {WORKSHOPS.map((workshop, index) => (
              <WorkshopCard key={workshop.inst} {...workshop} index={index} />
            ))}
          </div>
        </SubSection>

        <SubSection label="Competitions Participated" accent="#ff6b35">
          <div
            style={{
              display: 'grid',
              gap: '1.25rem',
            }}
          >
            {COMPETITION_GROUPS.map((group, index) => (
              <CompetitionBlock key={group.title} {...group} index={index} />
            ))}
          </div>
        </SubSection>

        <SubSection label="Other Works" accent="#e4ff1a">
          <div style={{ position: 'relative' }}>
            <FloatingOrbs />
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
                gap: '1rem',
              }}
            >
              {OTHER_WORKS.map((role, index) => (
                <RoleCard key={role.title} {...role} index={index} />
              ))}
            </div>
          </div>
        </SubSection>
      </div>
    </section>
  )
}

function SubSection({
  label,
  accent,
  children,
}: {
  label: string
  accent: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <div ref={ref} style={{ marginBottom: 'clamp(3rem, 6vw, 6rem)', position: 'relative' }}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}
      >
        <span
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '0.68rem',
            color: accent,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            flexShrink: 0,
          }}
        >
          {label}
        </span>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          style={{ flex: 1, height: 1, background: '#1a1a1a', transformOrigin: 'left' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function WorkshopCard({
  inst,
  type,
  color,
  index,
}: {
  inst: string
  type: string
  color: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 32, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
          delay: index * 0.07,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [index])

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const rx = ((event.clientX - rect.left) / rect.width - 0.5) * 14
    const ry = ((event.clientY - rect.top) / rect.height - 0.5) * 14
    setTilt({ x: -ry, y: rx })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setTilt({ x: 0, y: 0 })
      }}
      data-cursor-hover
      data-cursor-text={type}
      style={{
        position: 'relative',
        background: '#0d0d0d',
        border: `1px solid ${hovered ? `${color}40` : '#191919'}`,
        padding: '1.35rem 1.1rem',
        borderRadius: 4,
        opacity: 0,
        transform: hovered
          ? `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-5px) scale(1.04)`
          : 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)',
        boxShadow: hovered
          ? `0 12px 40px rgba(0,0,0,0.5), 0 0 20px ${color}20, inset 0 0 0 1px ${color}15`
          : 'none',
        transition: 'border-color 0.3s, box-shadow 0.35s, transform 0.25s cubic-bezier(0.22,1,0.36,1)',
        willChange: 'transform',
      }}
    >
      <span
        style={{
          display: 'block',
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '0.52rem',
          color,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          marginBottom: 8,
          opacity: 0.8,
        }}
      >
        {type}
      </span>

      <span
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 600,
          fontSize: 'clamp(0.82rem, 1.4vw, 1.05rem)',
          color: hovered ? '#f0ede8' : '#c0bbb4',
          letterSpacing: '-0.01em',
          transition: 'color 0.3s',
          display: 'block',
        }}
      >
        {inst}
      </span>

      <div
        style={{
          marginTop: '0.9rem',
          height: 1,
          background: color,
          transformOrigin: 'left',
          transform: hovered ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
          opacity: 0.5,
        }}
      />
    </div>
  )
}

function CompetitionBlock({
  title,
  accent,
  items,
  index,
}: {
  title: string
  accent: string
  items: string[]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      data-cursor-text={title.toUpperCase()}
      style={{
        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      <div style={{ display: 'grid', gap: '1rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '0.1rem',
          }}
        >
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '0.68rem',
              color: accent,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              flexShrink: 0,
            }}
          >
            {title}
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: `linear-gradient(to right, ${accent}55, #1a1a1a)`,
            }}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            gap: '0.85rem',
          }}
        >
          {items.map((item, itemIndex) => (
            <CompetitionTile
              key={`${title}-${itemIndex}`}
              item={item}
              itemIndex={itemIndex}
              accent={accent}
              variant={index}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function CompetitionTile({
  item,
  itemIndex,
  accent,
  variant,
}: {
  item: string
  itemIndex: number
  accent: string
  variant: number
}) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const variantStyles = [
    {
      background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))',
      border: `1px solid ${accent}24`,
    },
    {
      background: `linear-gradient(135deg, ${accent}10 0%, rgba(255,255,255,0.02) 100%)`,
      border: `1px solid ${accent}30`,
    },
    {
      background: 'linear-gradient(180deg, rgba(255,255,255,0.015), rgba(0,0,0,0.18))',
      border: '1px solid #1c1c1c',
    },
    {
      background: `radial-gradient(circle at top right, ${accent}18 0%, transparent 35%), linear-gradient(180deg, rgba(255,255,255,0.025), rgba(255,255,255,0.01))`,
      border: `1px solid ${accent}1f`,
    },
  ]

  const tileStyle = variantStyles[variant % variantStyles.length]

  return (
    <div
      data-cursor-hover
      data-cursor-text="VIEW"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const rx = ((event.clientX - rect.left) / rect.width - 0.5) * 10
        const ry = ((event.clientY - rect.top) / rect.height - 0.5) * 10
        setTilt({ x: -ry, y: rx })
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setTilt({ x: 0, y: 0 })
      }}
      style={{
        minHeight: 132,
        borderRadius: 4,
        padding: '1rem 0.95rem',
        background: tileStyle.background,
        border: hovered ? `1px solid ${accent}52` : tileStyle.border,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        transform: hovered
          ? `perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-6px) scale(1.03)`
          : 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)',
        boxShadow: hovered
          ? `0 18px 40px rgba(0,0,0,0.42), 0 0 24px ${accent}24, inset 0 0 0 1px ${accent}18`
          : 'none',
        transition: 'transform 0.28s cubic-bezier(0.22,1,0.36,1), border-color 0.28s, box-shadow 0.32s',
        willChange: 'transform',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: hovered
            ? `radial-gradient(220px circle at 50% 22%, ${accent}16, transparent 62%)`
            : 'transparent',
          transition: 'background 0.18s ease',
          pointerEvents: 'none',
        }}
      />
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '0.52rem',
          color: accent,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          opacity: 0.85,
        }}
      >
        {String(itemIndex + 1).padStart(2, '0')}
      </span>

      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: "'Syne', sans-serif",
          fontWeight: 600,
          fontSize: 'clamp(0.84rem, 1.25vw, 1.02rem)',
          lineHeight: 1.35,
          color: '#c9c4bd',
          letterSpacing: '-0.01em',
        }}
      >
        {item}
      </span>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          marginTop: '0.85rem',
          height: 1,
          background: accent,
          opacity: hovered ? 0.72 : 0.3,
          transformOrigin: 'left',
          transform: hovered ? 'scaleX(1)' : 'scaleX(0.32)',
          transition: 'transform 0.32s cubic-bezier(0.22,1,0.36,1), opacity 0.28s',
        }}
      />
    </div>
  )
}

function FloatingOrbs() {
  const containerRef = useRef<HTMLDivElement>(null)

  const ORBS = [
    { size: 140, color: '#e4ff1a', top: '5%', left: '5%' },
    { size: 200, color: '#36f9c5', top: '35%', left: '55%' },
    { size: 110, color: '#7b61ff', top: '65%', left: '22%' },
    { size: 90, color: '#ff6b35', top: '15%', left: '82%' },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const orbs = containerRef.current?.querySelectorAll<HTMLDivElement>('.float-orb')
      if (!orbs) return

      orbs.forEach((orb, index) => {
        const direction = index % 2 === 0 ? 1 : -1
        gsap.to(orb, {
          y: -(22 + index * 6),
          x: direction * (12 + index * 4),
          duration: 3.2 + index * 0.7,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: index * 0.55,
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {ORBS.map((orb, index) => (
        <div
          key={index}
          className="float-orb"
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color}09, transparent 70%)`,
            top: orb.top,
            left: orb.left,
            filter: 'blur(32px)',
          }}
        />
      ))}
    </div>
  )
}

function RoleCard({
  title,
  desc,
  icon,
  color,
  index,
}: {
  title: string
  desc: string
  icon: string
  color: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)
  const [mouse, setMouse] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 38, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          delay: index * 0.14,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [index])

  useEffect(() => {
    const iconElement = iconRef.current
    if (!iconElement) return

    if (hovered) {
      gsap.to(iconElement, { scale: 1.2, rotate: 10, duration: 0.35, ease: 'back.out(1.7)' })
      return
    }

    gsap.to(iconElement, { scale: 1, rotate: 0, duration: 0.3, ease: 'power2.out' })
  }, [hovered])

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setMouse({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      style={{
        position: 'relative',
        background: '#0d0d0d',
        border: `1px solid ${hovered ? `${color}30` : '#191919'}`,
        padding: 'clamp(1.5rem, 3vw, 2.5rem)',
        borderRadius: 4,
        overflow: 'hidden',
        opacity: 0,
        transform: hovered ? 'translateY(-9px) scale(1.02)' : 'translateY(0) scale(1)',
        boxShadow: hovered
          ? `0 22px 60px rgba(0,0,0,0.55), 0 0 40px ${color}18, inset 0 0 0 1px ${color}18`
          : 'none',
        transition: 'border-color 0.3s, transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s',
        willChange: 'transform, box-shadow',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: hovered
            ? `radial-gradient(220px circle at ${mouse.x}% ${mouse.y}%, ${color}16, transparent 65%)`
            : 'transparent',
          transition: 'background 0.08s linear',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: hovered ? 60 : 0,
          height: 1,
          background: `linear-gradient(to right, ${color}, transparent)`,
          transition: 'width 0.5s cubic-bezier(0.22,1,0.36,1)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1,
          height: hovered ? 60 : 0,
          background: `linear-gradient(to bottom, ${color}, transparent)`,
          transition: 'height 0.5s cubic-bezier(0.22,1,0.36,1)',
        }}
      />

      <div
        ref={iconRef}
        style={{
          width: 42,
          height: 42,
          background: `${color}10`,
          border: `1px solid ${hovered ? `${color}50` : `${color}20`}`,
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
          color,
          fontSize: '0.8rem',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          position: 'relative',
          zIndex: 1,
          boxShadow: hovered ? `0 0 24px ${color}35` : 'none',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          fontSize: 'clamp(1rem, 2vw, 1.4rem)',
          color: hovered ? '#f0ede8' : '#c8c2bc',
          letterSpacing: '-0.01em',
          margin: '0 0 0.75rem',
          position: 'relative',
          zIndex: 1,
          transition: 'color 0.3s',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 300,
          fontSize: '0.82rem',
          color: '#484848',
          lineHeight: 1.65,
          margin: 0,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {desc}
      </p>
    </div>
  )
}
