import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import { contact, navigation, services } from './content'
import Icon from './Icon'
import Tubes from './Tubes'
import beam from './assets/beam.jpg'
import windows from './assets/windows.jpg'
import wood from './assets/wood.jpg'
import mark from './assets/brand-mark.png'
import stairwell from './assets/stairwell-1280.webp'
import reception from '../images/WhatsApp Image 2026-12-17 at 10.48.23 AM.jpeg'
import terrace from '../images/WhatsApp Image 2026-12-17 at 10.48.30 AM.jpeg'
import lobby from '../images/WhatsApp Image 2026-12-17 at 10.48.28 AM.jpeg'
import aboutPhoto from './assets/about.webp'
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

// Banner photography sourced from https://www.pinterest.com/archdigest/living-rooms/
const slides = [
  { image: beam, position: 'center 64%', title: 'Built with care.', accent: 'Designed to last.', copy: 'We design and build interiors for homes, workplaces and shared spaces in Bengaluru.' },
  { image: windows, position: 'center 65%', title: 'Open views.', accent: 'Natural light.', copy: 'We plan seating, lighting and finishes around the way daylight moves through your space.' },
  { image: wood, position: 'center 69%', title: 'At home', accent: 'with timber.', copy: 'Warm wood, soft fabrics and custom joinery bring a sense of calm to everyday spaces.' },
]

function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const banner = useRef(null)
  const slide = slides[index]

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    function schedule() {
      window.clearInterval(timer)
      if (!paused && !hover && !motion.matches && !document.hidden) {
        timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 6500)
      }
    }
    let timer
    schedule()
    motion.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [paused, hover])

  useLayoutEffect(() => {
    const media = gsap.matchMedia(banner)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.slide-copy > *', { y: 22, opacity: 0, stagger: .09, duration: .7, ease: 'power3.out' })
    })
    return () => media.revert()
  }, [index])

  return (
    <section className="hero" ref={banner} aria-label="Featured interiors" onFocus={event => {
      if (event.target.matches(':focus-visible')) setPaused(true)
    }}>
      <div className="scenes">
        {slides.map((item, i) => <img key={item.title} style={{ objectPosition: item.position }} src={item.image} alt="" className={index === i ? 'current' : ''} />)}
      </div>
      <div className="wrap banner-inner">
        <div>
          <Eyebrow>Interior design &amp; build</Eyebrow>
          <div className="slide-copy" aria-live={paused ? 'polite' : 'off'}>
            <h1>{slide.title} <em>{slide.accent}</em></h1>
            <p>{slide.copy}</p>
          </div>
          <div className="hero-actions hero-enter">
            <Action href="#contact">Start a project</Action>
            <Action variant="text-action" href="#work" icon="down">Explore our work</Action>
          </div>
        </div>
        <div className="orbit" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {slides.map((item, i) => (
            <button className="preview" key={item.title} aria-label={item.title + ' ' + item.accent}
              aria-pressed={index === i} onClick={() => { setIndex(i); setPaused(true) }}>
              <img src={item.image} alt="" />
            </button>
          ))}
          <button className="playback" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
            {paused ? '▶' : 'Ⅱ'}
          </button>
        </div>
      </div>
      <nav className="wrap shortcut" aria-label="Explore services">
        {services.map(item => <a key={item.id} href={`#service-${item.id}`}><Icon name={item.icon} />{item.title}</a>)}
      </nav>
    </section>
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
              <a className="service-card" href={`#work-${service.id}`} onFocus={focusService}>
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

const alternateTitles = {
  residential: 'Stairwell detailing',
  corporate: 'Reception seating',
  hospitality: 'Terrace seating',
  common: 'Lobby finishes',
}

function Work() {
  const dialog = useRef(null)
  const [project, setProject] = useState(services[0])
  const [expanded, setExpanded] = useState(false)
  const photos = {
    residential: [services[0].image, stairwell, aboutPhoto],
    corporate: [services[1].image, reception],
    hospitality: [services[2].image, terrace],
    common: [services[3].image, lobby],
  }
  const [photo, setPhoto] = useState(0)

  useLayoutEffect(() => {
    ScrollTrigger.refresh()
  }, [expanded])

  function openProject(event, item, photoIndex) {
    const source = event.currentTarget.getBoundingClientRect()
    setProject(item)
    setPhoto(photoIndex)
    const panel = dialog.current
    panel.showModal()
    panel.scrollTop = 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = panel.getBoundingClientRect()
    gsap.fromTo(panel, {
      x: source.left - target.left, y: source.top - target.top,
      scaleX: source.width / target.width, scaleY: source.height / target.height,
    }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: .58, ease: 'power3.inOut', clearProps: 'transform' })
    gsap.from(panel.querySelector('.detail-copy'), { opacity: 0, y: 20, delay: .32, duration: .4, clearProps: 'all' })
  }

  return (
    <section className="work light" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="wrap">
        <div className="gallery-heading">
          <h2 id="work-title">Selected <em>work</em></h2>
          <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show fewer' : 'See all'}</button>
        </div>
        <div className="gallery">
          {services.flatMap(item => photos[item.id].slice(0, expanded ? 2 : 1).map((image, i) => ({ item, image, i })))
            .sort((a, b) => a.i - b.i).map(({ item, image, i }) => (
              <button key={image} id={i ? undefined : `work-${item.id}`} className="project" onClick={event => openProject(event, item, i)}>
                <img src={image} alt="" />
                <span>{item.title}</span>
                <strong>{i ? alternateTitles[item.id] : item.caption} <Icon name="upRight" /></strong>
              </button>
            ))}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="project-heading" onClick={event => {
        if (event.target === dialog.current) dialog.current.close()
      }}>
        <div className="detail">
          <button className="close" aria-label="Close project" onClick={() => dialog.current.close()}><Icon name="close" /></button>
          <div>
            <img className="feature" src={photos[project.id][photo]} alt={photo ? alternateTitles[project.id] : project.alt} />
            <div className="thumbnails">
              {photos[project.id].map((image, i) => <button key={image} aria-pressed={photo === i} aria-label={`Show photo ${i + 1}`} onClick={() => setPhoto(i)}><img src={image} alt="" /></button>)}
            </div>
          </div>
          <div className="detail-copy">
            <Eyebrow>{project.title}</Eyebrow>
            <h2 id="project-heading">{photo ? alternateTitles[project.id] : project.caption}</h2>
            <p>{project.description}</p>
            <a className="action" href="#contact" onClick={() => dialog.current.close()}>Start a project <Icon name="upRight" /></a>
          </div>
        </div>
      </dialog>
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
      gsap.from('.hero-enter', {
        y: 22, opacity: 0, duration: 0.85, stagger: 0.09, clearProps: 'opacity,transform', ease: 'power3.out',
      })
      gsap.to('.scenes', {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.from('.project', {
        y: 55, opacity: 0, stagger: .1, duration: .7, clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.gallery', start: 'top 95%', once: true },
      })

      gsap.utils.toArray('[data-reveal]', page.current).forEach((item) => {
        gsap.from(item, {
          y: 24, opacity: 0, duration: 0.72, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: item, start: 'top 96%', once: true },
        })
      })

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
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Expertise />
        <About />
      </main>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
