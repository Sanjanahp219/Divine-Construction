import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { contact, navigation, services } from './content'
import Icon from './Icon'
import Tubes from './Tubes'
import bannerOne from '../images/SldmplkVgH99L8QV8EpD-OU9Eq_x-wBRsJ0idEUphu5BBJeTDBCEPRh_lr5OtoFnHwrn5M0vpgnE6I3Lo3TRA2vhjO5dXc3HoZ0ua20ftihqUzQQuXL8tb3OvUe8OeBtGcpG5PCMJIK-CtFqT01uW6Jnb5tJF3DTnuljf9t5DctMpj6QZohMOHxNjd5tkZ4.jpg'
import bannerTwo from '../images/ca9wqP1GcBEXqCEr2QxWLepnyTWWpDsgXm1AYJ18SyK9C9_7e5l4hfEjg4rSkLB3IQiRN0G8s_1POs8m3WBhN41tUcpj4dK0eFWX6foHL4IlHQH9Q3SCxP2vZ0yk4dZpIaluNq_vu_40puFbqObFAj5V0o-lXWbLUtnqBXao9WzhMClxDF7dmcDfrXJyI7c.jpg'
import bannerThree from '../images/8YxvwoV6dLPN1z0vt8l90vs8Cp3xL0RntLF_TpLyNlrrLqUP4I1VdkJr9cyQ34AfZeZuzy2ORUHdLLvTrQcInSauCKkmqX-KflQhze4JySiJSqK3HeH_04e5rf1DT6qvBB8QSGNY4rKnxOZFwo4t85zKvkatFkmKuKt8YjAuGSMERy_jMbJgEbpl_89PNmT.jpg'
import bannerFour from '../images/3Yv0y3Hv3kLM2DnufsD0IvqEoCWV70FyRDSkH0kCrC-z9vKdThOUO0_Co5fFgaUPyOWujwAgNcRLm9yf04lg3a6hunSeSxbtPwYxrQGg2G-aOE6mszOQETuLGo4vkuCrdTomDUGbUnwdnQtk0sh9dsbSsOIq7ydq2i64tECrjTu4ncz5SjYAsUaUlrx0nE0.jpg'
import bannerFive from '../images/TZdnNwpW7IpnNfX4lTGfz_TarTQ8uRQ_BvIZeEmueUbADbXsNK6RvVaLfCRu_uZZQfDlqtiJjFTscpo9WVVlzH_cFpkQc7J2QtTPJvlnHTFa7nV_mHEdtKUelSCWJ_kAQTpoZOJCt5sRlG0fwZkhCyjPqPjsPDQdx1mLt8qexXk3-VuB-REixV04QlPny9d.jpg'
import bannerSix from '../images/XCYNTXiJQRYd9Sw4yJHbRj9dxqckOtOenNEyxPZj5Q56yi8mFqrh8YI5fIFFNnt0X2yWPQeVFISPBxZWpLUxWAzsjA79xwGcfwYXrEqPAiPF1BfCEKkoTzdrVrXfJTBntBMMrqInJueNp3w-wd1mp7me2D70D9t5XCpfvfEdsJT0YyloyCEH5DvS_X_ygLK6.jpg'
import mark from './assets/brand-mark.png'
import terrace from '../images/WhatsApp Image 2026-12-17 at 10.48.30 AM.jpeg'
import aboutPhoto from './assets/about.webp'
import woodPhoto from './assets/wood.jpg'
import './styles.css'

gsap.registerPlugin(ScrollTrigger)

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="The Divine Interiors, home">
      <img src={mark} width="145" height="176" alt="" />
      <span>THE DIVINE<br />INTERIORS</span>
    </a>
  )
}

function Action({ href, children, variant = '', icon = 'upRight' }) {
  return (
    <a className={`action ${variant}`} href={href}>
      {children}<span className="action-icon"><Icon name={icon} size={16} /></span>
    </a>
  )
}

function Eyebrow({ children, extra = '' }) {
  return <span className={`eyebrow ${extra}`}>{children}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function handleKey(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  function visit(event) {
    setOpen(false)
    // Focus the visible target before the clicked mobile link leaves the tab order.
    if (open) document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true })
  }

  return (
    <header className="site-header" onKeyDown={handleKey} onBlur={(event) => {
      if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap header-inner">
        <Brand />
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={23} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" id="site-navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href} onClick={visit}>{label}</a>)}
          <a className="mobile-contact" href="#contact" onClick={visit}>Start a project <Icon name="upRight" size={16} /></a>
        </nav>
        <Action variant="outline header-contact" href="#contact">Start a project</Action>
      </div>
    </header>
  )
}

// Banner slides use the interior photos from the project images folder.
const slides = [
  { image: bannerOne, position: 'center 58%', title: 'Make room', accent: 'for better living.', copy: 'We design and build interiors for homes, workplaces and shared spaces in Bengaluru.' },
  { image: bannerTwo, position: 'center 58%', title: 'Spaces that', accent: 'feel like home.', copy: 'Thoughtful layouts and rich materials bring comfort to the center of everyday life.' },
  { image: bannerThree, position: 'center 58%', title: 'A softer side', accent: 'of modern.', copy: 'Warm textures, natural light and custom details make a space your own.' },
  { image: bannerFour, position: 'center 58%', title: 'Light, lines', accent: 'and lasting detail.', copy: 'We bring materials, lighting and furniture together in a considered design.' },
  { image: bannerFive, position: 'center 58%', title: 'Made for', accent: 'everyday living.', copy: 'Comfortable spaces shaped around the way you spend time at home.' },
  { image: bannerSix, position: 'center 58%', title: 'Designed to', accent: 'bring us together.', copy: 'From the first plan to the finishing touches, we build spaces to live in fully.' },
]

function Hero() {
  const [index, setIndex] = useState(0)
  const banner = useRef(null)
  const progress = useRef(null)
  const trigger = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const element = banner.current
    let timer

    function pause() {
      window.clearTimeout(timer)
      setPaused(true)
    }

    function schedule() {
      window.clearTimeout(timer)
      if (motion.matches || document.hidden) return
      timer = window.setTimeout(() => {
        const pin = trigger.current
        if (!pin || window.scrollY < pin.start || window.scrollY >= pin.end) return
        const next = (index + 1) % slides.length
        goToSlide(next)
      }, 2000)
    }

    function onKey(event) {
      if (event.key === ' ' && event.target.closest('.hero-playback')) return
      if (['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) pause()
    }

    function onPointer(event) {
      if (!event.target.closest('.hero-playback')) pause()
    }

    schedule()
    motion.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    window.addEventListener('wheel', pause, { passive: true })
    window.addEventListener('keydown', onKey)
    element.addEventListener('pointerdown', onPointer)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
      window.removeEventListener('wheel', pause)
      window.removeEventListener('keydown', onKey)
      element.removeEventListener('pointerdown', onPointer)
    }
  }, [index, paused])

  useLayoutEffect(() => {
    const element = banner.current
    // Give both end slides a full scroll interval before releasing the pin.
    function sync(self) {
      const position = self.progress * slides.length
      setIndex(Math.min(slides.length - 1, Math.floor(position)))
      progress.current.style.transform = 'scaleX(' + self.progress + ')'
    }

    const pin = ScrollTrigger.create({
      trigger: element,
      pin: true,
      start: 'top top',
      end: () => '+=' + Math.round(Math.max(440, element.offsetHeight * .85) * slides.length),
      onUpdate: sync,
      onRefresh: sync,
    })
    trigger.current = pin
    sync(pin)

    function navigate(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          (event.target !== document.body && !element.contains(event.target))) return
      if (event.target.closest('input, textarea, select, [contenteditable], .site-nav.is-open')) return
      if (event.key === ' ' && event.target.closest('button, a')) return
      const offset = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1,
        ArrowLeft: -1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[event.key]
      if (!offset || window.scrollY < pin.start || window.scrollY > pin.end) return
      const next = Math.min(slides.length - 1, Math.floor(pin.progress * slides.length)) + offset
      if (next < 0 || next >= slides.length) return
      event.preventDefault()
      if (!event.repeat) goToSlide(next)
    }
    window.addEventListener('keydown', navigate)
    return () => {
      window.removeEventListener('keydown', navigate)
      pin.kill()
      trigger.current = null
    }
  }, [])

  function goToSlide(i) {
    const pin = trigger.current
    if (!pin) return
    // Move directly to the selected interval so intermediate slides never flash.
    const fraction = i === 0 ? 0 : (i + .5) / slides.length
    window.scrollTo({ top: pin.start + fraction * (pin.end - pin.start), behavior: 'instant' })
  }

  useLayoutEffect(() => {
    const media = gsap.matchMedia(banner)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.slide-copy.active > *, .hero-actions', {
        y: 14, opacity: 0, stagger: .065, duration: .55, ease: 'power3.out',
        clearProps: 'opacity,transform',
      })
    })
    return () => media.revert()
  }, [index])

  return (
    <div className="hero-frame" ref={banner}>
      <Header />
      <section id="featured" tabIndex={-1} className="hero" aria-label="Featured interiors" aria-roledescription="carousel">
        <div className="scenes">
          {slides.map((item, i) => (
            <img key={item.title} style={{ objectPosition: item.position }} src={item.image}
              fetchPriority={i === 0 ? 'high' : 'auto'} alt=""
              className={i === index ? 'current' : i < index ? 'behind' : ''} />
          ))}
        </div>
        <div className="hero-gradients" aria-hidden="true" />
        <div className="wrap banner-inner">
          <div className="hero-content">
            <Eyebrow>Interior design &amp; build</Eyebrow>
            <div className="slide-stack" aria-live={paused ? "polite" : "off"} aria-atomic="true">
              {slides.map((slide, i) => (
                <div key={slide.title} className={i === index ? 'slide-copy active' : 'slide-copy'} aria-hidden={i !== index}>
                  <h1>{slide.title} <em>{slide.accent}</em></h1>
                  <p>{slide.copy}</p>
                </div>
              ))}
            </div>
            <div className="hero-actions">
              <Action href="#contact">Start a project</Action>
              <Action variant="text-action" href="#work" icon="down">Explore our work</Action>
            </div>
          </div>
          <div className="orbit" role="group" aria-label="Choose an interior">
            {slides.map((item, i) => (
              <button className="preview" key={item.title} aria-label={item.title + ' ' + item.accent}
                aria-pressed={index === i} onClick={() => goToSlide(i)}>
                <img src={item.image} alt="" />
              </button>
            ))}
            <div className="hero-status">
              <button type="button" className="hero-playback" onClick={() => setPaused(value => !value)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
                {paused ? '▶' : 'Ⅱ'}
              </button>
              <span className="slide-count" aria-hidden="true">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
        <nav className="wrap shortcut" aria-label="Explore services">
          {services.map(item => <a key={item.id} href={`#service-${item.id}`}><Icon name={item.icon} />{item.title}</a>)}
        </nav>
        <div className="hero-progress" aria-hidden="true"><div ref={progress} /></div>
      </section>
    </div>
  )
}

function focusService(event) {
  const card = event.currentTarget
  const layer = card.parentElement
  if (!card.matches(':focus-visible') || window.getComputedStyle(layer).position !== 'sticky') return
  const stack = layer.parentElement
  const index = Array.from(stack.children).indexOf(layer)
  window.scrollBy({
    top: stack.getBoundingClientRect().top + index * layer.offsetHeight - parseFloat(window.getComputedStyle(layer).top),
    behavior: 'instant',
  })
}

function Expertise() {
  return (
    <section className="expertise light section" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
      <div className="wrap">
        <div className="section-intro" data-reveal>
          <div>
            <Eyebrow>Our expertise</Eyebrow>
            <h2 id="expertise-title">Spaces with <em>purpose.</em></h2>
          </div>
          <p>Design, execution, and finishing under one roof. Our services cover the details that make a space work day to day.</p>
        </div>
        <div className="service-stack">
          {services.map((service, index) => (
            <div className="service-layer" id={`service-${service.id}`} key={service.id}>
              <a className="service-card" href="#work" onFocus={focusService}>
                <img src={service.image} alt="" loading="lazy" />
                <div className="service-copy">
                  <div className="service-index">
                    <Icon name={service.icon} size={26} />
                    {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-link">View work <Icon name="upRight" size={16} /></span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const galleryPhotos = [
  { src: bannerOne, label: 'Warm lounge seating and marble feature wall' },
  { src: terrace, label: 'Covered terrace lounge with architectural lattice' },
  { src: bannerThree, label: 'Double-height living room with sculptural ring chandelier' },
  { src: bannerFour, label: 'Marble fireplace living space with brass accents' },
  { src: bannerFive, label: 'Mezzanine living and dining interior' },
  { src: bannerSix, label: 'Contemporary dark timber living room' },
]

function LuxuryGallery() {
  const [paused, setPaused] = useState(false)
  const [activePhoto, setActivePhoto] = useState(null)
  const modalRef = useRef(null)
  const frameRef = useRef(null)
  const closeRef = useRef(null)
  const originRect = useRef(null)
  const openerRef = useRef(null)

  function closePhoto() {
    setActivePhoto(null)
    originRect.current = null
    openerRef.current?.focus({ preventScroll: true })
    openerRef.current = null
  }

  useEffect(() => {
    if (!activePhoto) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') closePhoto()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activePhoto])

  useLayoutEffect(() => {
    const modal = modalRef.current
    const frame = frameRef.current
    if (!activePhoto || !modal || !frame) return
    closeRef.current?.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const source = originRect.current
    const target = frame.getBoundingClientRect()
    if (!source || !target.width || !target.height) return
    const context = gsap.context(() => {
      gsap.from(modal, {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.out',
        clearProps: 'opacity',
      })
      gsap.fromTo(
        frame,
        {
          x: source.left + source.width / 2 - (target.left + target.width / 2),
          y: source.top + source.height / 2 - (target.top + target.height / 2),
          scaleX: source.width / target.width,
          scaleY: source.height / target.height,
          opacity: 0.65,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.56,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
      gsap.from('.luxury-close', {
        scale: 0.6,
        opacity: 0,
        delay: 0.22,
        duration: 0.28,
        ease: 'back.out(1.7)',
        clearProps: 'all',
      })
    }, modal)
    return () => context.revert()
  }, [activePhoto])

  function openPhoto(event, photo) {
    openerRef.current = event.currentTarget
    originRect.current = event.currentTarget.getBoundingClientRect()
    setActivePhoto(photo)
  }

  return (
    <section className="luxury" id="work" tabIndex={-1} aria-labelledby="luxury-title">
      <img className="luxury-bg" src={bannerTwo} alt="" aria-hidden="true" loading="lazy" />
      <div className="luxury-glaze" aria-hidden="true" />
      <div className="wrap">
        <h2 id="luxury-title">A world where luxury meets meaning</h2>
      </div>
      <div className={`luxury-track ${paused || activePhoto ? 'is-paused' : ''}`}>
        {[0, 1].map(copy => (
          <div className="luxury-row" key={copy} aria-hidden={copy === 1}>
            {galleryPhotos.map((photo, i) => (
              <button
                type="button"
                className="luxury-card"
                key={`${copy}-${photo.src}`}
                tabIndex={copy === 1 ? -1 : undefined}
                aria-label={`View larger: ${photo.label}`}
                onClick={event => openPhoto(event, photo)}
              >
                <img src={photo.src} alt={copy === 0 ? photo.label : ''} loading={i < 4 ? 'eager' : 'lazy'} />
              </button>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="luxury-toggle"
        aria-label={paused ? 'Play gallery' : 'Pause gallery'}
        onClick={() => setPaused(!paused)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2v12l10-6z' : 'M4 2h3v12H4zM9 2h3v12H9z'} />
        </svg>
      </button>
      {activePhoto && createPortal(
        <div
          ref={modalRef}
          className="luxury-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={event => {
            if (event.target === modalRef.current) closePhoto()
          }}
        >
          <img className="luxury-modal-bg" src={activePhoto.src} alt="" aria-hidden="true" />
          <div ref={frameRef} className="luxury-lightbox-frame">
            <button
              ref={closeRef}
              type="button"
              className="close luxury-close"
              aria-label="Close image"
              onClick={closePhoto}
            >
              <Icon name="close" />
            </button>
            <img src={activePhoto.src} alt={activePhoto.label} />
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}

function About() {
  return (
    <section className="about section light" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="wrap about-inner">
        <div className="about-image" data-reveal>
          <Tubes />
          <img src={aboutPhoto} width="1000" height="563" alt="Interior with a stairway, built-in shelving and layered ceiling lighting" loading="lazy" />
        </div>
        <div className="about-copy" data-reveal>
          <Eyebrow>About The Divine Interiors</Eyebrow>
          <h2 id="about-title">One team, <em>from concept to finish.</em></h2>
          <p>We’re a Bengaluru-based interior design and build team. We bring planning, site work, and finishing together to create functional spaces that reflect how you live and work.</p>
          <p>From custom joinery to lighting and surface finishes, our team coordinates the details through every stage of the build.</p>
          <Action href="#contact" variant="dark-action">Talk to our team</Action>
        </div>
      </div>
    </section>
  )
}

const workPillars = [
  {
    title: 'Residential Living',
    copy: 'Homes, renovations, and warm personal retreats built around daily life.',
  },
  {
    title: 'Workplace & Corporate',
    copy: 'Receptions, studios, and acoustic offices designed for focused teams.',
  },
  {
    title: 'Hospitality Spaces',
    copy: 'Lounges, dining rooms, and guest areas layered with light and texture.',
  },
  {
    title: 'Custom Joinery',
    copy: 'Bespoke cabinetry, panelling, and built-in millwork crafted to exact tolerances.',
  },
  {
    title: 'Concept to Finish',
    copy: 'Single-team coordination from layout and lighting through final handover.',
  },
]

function WorkPillars() {
  return (
    <section className="pillars" id="pillars" tabIndex={-1} aria-labelledby="pillars-title">
      <img className="pillars-bg" src={woodPhoto} alt="" aria-hidden="true" loading="lazy" />
      <div className="pillars-scrim" aria-hidden="true" />
      <div className="wrap pillars-grid">
        <h2 id="pillars-title" className="sr-only">Our design and build pillars</h2>
        <article className="pillar-card pillar-intro">
          <h3>Our Philosophy</h3>
          <p>Spaces shaped around how you live, gather, and work — crafted end to end in Bengaluru.</p>
          <span className="pillar-num" aria-hidden="true">✦</span>
        </article>
        {workPillars.map((pillar, index) => (
          <article className="pillar-card" key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
            <span className="pillar-num" aria-hidden="true">({index + 1})</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap">
        <div className="footer-main" data-reveal>
          <div>
            <Eyebrow>Get in touch</Eyebrow>
            <h2 id="contact-title">Let’s build <em>something.</em></h2>
            <Action href={`mailto:${contact.email}`}>Email us</Action>
          </div>
          <address className="footer-contact">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <div className="phone-links">
              {contact.phone.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
            </div>
            <p>{contact.address}</p>
          </address>
        </div>
        <div className="footer-bottom">
          <Brand />
          <small>© {new Date().getFullYear()} {contact.name}</small>
          <Action variant="text-action" href="#top" icon="up">Back to top</Action>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const page = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia(page)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]', page.current).forEach((item) => {
        gsap.from(item, {
          y: 24, opacity: 0, duration: 0.72, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: item, start: 'top 96%', once: true },
        })
      })

      const pillarsGrid = page.current.querySelector('.pillars-grid')
      const cards = pillarsGrid ? gsap.utils.toArray('.pillar-card', pillarsGrid) : []
      if (pillarsGrid && cards.length) {
        const tilts = [28, -28, 0, 24, 0, -24]
        const getPetalOffset = (card) => {
          const gridRect = pillarsGrid.getBoundingClientRect()
          const cardRect = card.getBoundingClientRect()
          return {
            dx: gridRect.left + gridRect.width / 2 - (cardRect.left + cardRect.width / 2),
            dy: gridRect.top + gridRect.height / 2 - (cardRect.top + cardRect.height / 2),
          }
        }
        gsap.from(cards, {
          x: (_, card) => getPetalOffset(card).dx * 0.82,
          y: (_, card) => getPetalOffset(card).dy * 0.82,
          rotation: index => tilts[index % tilts.length],
          scale: 0.58,
          opacity: 0.8,
          stagger: { amount: 0.2, from: 'center' },
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: pillarsGrid,
            start: 'top 65%',
            end: 'bottom 92%',
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        })
      }

      const stack = page.current.querySelector('.service-stack')
      const layers = Array.from(stack.children)
      // Allow tall cards to scroll fully into view before they stick.
      const sizeObserver = new ResizeObserver(() => {
        stack.style.setProperty('--layer-height', layers[0].offsetHeight + 'px')
        ScrollTrigger.refresh()
      })
      sizeObserver.observe(layers[0])
      layers.slice(0, -1).forEach((layer, index) => {
        gsap.to(layer.firstElementChild, {
          scale: 0.945,
          filter: 'brightness(0.42)',
          ease: 'none',
          scrollTrigger: {
            trigger: stack,
            start: () => `top+=${index * layer.offsetHeight} ${window.getComputedStyle(layer).top}`,
            end: () => `+=${layer.offsetHeight}`,
            scrub: true,
          },
        })
      })

      const hover = gsap.matchMedia(page)
      hover.add('(hover: hover) and (pointer: fine)', () => {
        const cleanup = gsap.utils.toArray('.action', page.current).map((action) => {
          const icon = action.querySelector('.action-icon')
          const nudge = gsap.to(icon, { x: 3, y: -2, duration: 0.26, ease: 'power2.out', paused: true })
          function enter() { nudge.play() }
          function leave() { nudge.reverse() }
          action.addEventListener('pointerenter', enter)
          action.addEventListener('pointerleave', leave)
          return () => {
            action.removeEventListener('pointerenter', enter)
            action.removeEventListener('pointerleave', leave)
          }
        })
        return () => cleanup.forEach((remove) => remove())
      })
      return () => {
        sizeObserver.disconnect()
        hover.revert()
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={page} id="top" tabIndex={-1}>
      <a className="skip-link" href="#featured">Skip to content</a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Expertise />
        <LuxuryGallery />
        <About />
        <WorkPillars />
      </main>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
