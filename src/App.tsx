import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Castle,
  ChevronRight,
  Coffee,
  Compass,
  Crown,
  Flower2,
  Heart,
  HeartHandshake,
  AtSign,
  MapPin,
  Menu,
  Minus,
  Plus,
  Send,
  Sparkles,
  Star,
  TentTree,
  Trees,
  TrendingUp,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/autoplay'

gsap.registerPlugin(ScrollTrigger)

/* -------------------------------------------------------------------------------------------
 * NOTE FOR PRODUCTION
 * Add the following to index.html <head> for best font performance (this file also carries a
 * CSS @import fallback so it renders correctly even if you forget):
 * <link rel="preconnect" href="https://fonts.googleapis.com">
 * <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
 * <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:wght@300;400;500;600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet">
 * ---------------------------------------------------------------------------------------- */

type Category = {
  title: string
  description: string
  icon: LucideIcon
  image: string
}

type Venue = {
  name: string
  location: string
  rating: string
  reviews: number
  price: string
  guests: string
  image: string
  verified: boolean
  available: boolean
}

type Testimonial = {
  name: string
  role: string
  quote: string
}

type PackageTier = {
  name: string
  price: string
  tagline: string
  features: string[]
  featured?: boolean
}

type FAQItem = {
  question: string
  answer: string
}

const categories: Category[] = [
  {
    title: 'Banquet Hall',
    description: 'Grand interiors, chandeliers, and seamless guest flow.',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Resort',
    description: 'A private retreat for destination weddings and weekend celebrations.',
    icon: Castle,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Restaurant',
    description: 'Signature tasting menus in sophisticated atmospheres.',
    icon: UtensilsCrossed,
    image:
      'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cafe',
    description: 'Intimate gatherings with rich textures and curated hospitality.',
    icon: Coffee,
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Lawn',
    description: 'Open-air elegance for candlelit evenings and garden soirées.',
    icon: TentTree,
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Villa',
    description: 'Private luxury estates designed for intimate indulgence.',
    icon: Trees,
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
  },
]

const venues: Venue[] = [
  {
    name: 'The Grand Aurelia',
    location: 'Jaipur, Rajasthan',
    rating: '4.9',
    reviews: 214,
    price: '₹4.2L',
    guests: '500+',
    image:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    verified: true,
    available: true,
  },
  {
    name: 'Velvet Terrace',
    location: 'Goa',
    rating: '4.8',
    reviews: 156,
    price: '₹3.6L',
    guests: '300+',
    image:
      'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=1200&q=80',
    verified: true,
    available: false,
  },
  {
    name: 'Monarch Estate',
    location: 'Udaipur',
    rating: '5.0',
    reviews: 98,
    price: '₹5.1L',
    guests: '600+',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    verified: true,
    available: true,
  },
]

const testimonials: Testimonial[] = [
  {
    name: 'Aarav & Meera',
    role: 'Wedding Celebration',
    quote:
      'Every detail felt effortless, intimate, and exceptionally curated. The experience was elevated beyond expectation.',
  },
  {
    name: 'Nisha Kapoor',
    role: 'Corporate Gala',
    quote:
      'The team translated our brief into an atmosphere that felt refined, warm, and astonishingly polished.',
  },
  {
    name: 'Rohit Bhatia',
    role: 'Private Soirée',
    quote:
      'Luxury without complexity. We felt supported from the first call to the final toast.',
  },
]

const packages: PackageTier[] = [
  {
    name: 'Essential',
    price: '₹1.8L',
    tagline: 'A polished celebration for intimate guest lists.',
    features: ['Venue shortlisting', 'Décor consultation', 'Day-of coordinator', 'Vendor introductions'],
  },
  {
    name: 'Signature',
    price: '₹4.5L',
    tagline: 'Our most requested tier — full concierge planning.',
    features: [
      'Dedicated planning team',
      'Custom décor & styling',
      'Full vendor management',
      'Guest experience design',
      'On-site production crew',
    ],
    featured: true,
  },
  {
    name: 'Bespoke',
    price: 'On request',
    tagline: 'An unrestricted canvas for destination-scale events.',
    features: [
      'Multi-day itinerary design',
      'International vendor sourcing',
      'Private chef & entertainment',
      'Guest travel concierge',
      'Unlimited design revisions',
    ],
  },
]

const faqs: FAQItem[] = [
  {
    question: 'How far in advance should we book a venue?',
    answer:
      'For weddings and large celebrations, we recommend beginning six to nine months ahead, especially for peak season dates in Jaipur, Goa, and Udaipur. Smaller events can move faster with four to six weeks notice.',
  },
  {
    question: 'Do you handle vendors outside your curated network?',
    answer:
      'Yes. We are happy to coordinate with a vendor of your choosing and will manage contracts, logistics, and on-site scheduling on your behalf.',
  },
  {
    question: 'Is a site visit included before booking?',
    answer:
      'Every shortlisted venue includes a guided walkthrough with your planner, covering layout, lighting, catering logistics, and guest flow.',
  },
  {
    question: 'What is included in concierge coordination?',
    answer:
      'Your planner manages timelines, vendor communication, budget tracking, and on-the-day execution, so you can stay present for the celebration itself.',
  },
]

const awards = [
  'Awwwards — Site of the Day',
  'Vogue Wedding Awards',
  'Condé Nast Traveller',
  'Wedding Sutra Editor\u2019s Pick',
  'Elle Décor Feature',
]

const instagramShots = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
]

/* -------------------------------------------------------------------------------------------
 * Reusable: Magnetic Button — cursor-attraction micro-interaction for primary CTAs
 * ---------------------------------------------------------------------------------------- */
function MagneticButton({
  children,
  href,
  variant = 'dark',
  className = '',
}: {
  children: React.ReactNode
  href: string
  variant?: 'dark' | 'light' | 'gold'
  className?: string
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = event.clientX - rect.left - rect.width / 2
    const relY = event.clientY - rect.top - rect.height / 2
    x.set(relX * 0.35)
    y.set(relY * 0.35)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const styles: Record<string, string> = {
    dark: 'bg-[#111111] text-white hover:bg-[#C8A96A] hover:text-[#111111]',
    light: 'border border-white/25 bg-white/10 text-white backdrop-blur hover:border-[#C8A96A] hover:text-[#C8A96A]',
    gold: 'bg-[#C8A96A] text-[#111111] hover:bg-[#E8D4A6]',
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-medium tracking-wide transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2 font-['Manrope']">{children}</span>
    </motion.a>
  )
}

/* -------------------------------------------------------------------------------------------
 * Reusable: Reveal wrapper for scroll-triggered fade/rise
 * ---------------------------------------------------------------------------------------- */
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({})
  const [newsletterSent, setNewsletterSent] = useState(false)

  const heroRef = useRef<HTMLElement>(null)
  const heroMouseX = useMotionValue(0)
  const heroMouseY = useMotionValue(0)
  const heroSpringX = useSpring(heroMouseX, { stiffness: 60, damping: 20 })
  const heroSpringY = useSpring(heroMouseY, { stiffness: 60, damping: 20 })
  const parallaxA = useTransform(heroSpringX, [-1, 1], [-24, 24])
  const parallaxB = useTransform(heroSpringY, [-1, 1], [-16, 16])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2200)
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    const onScroll = () => setNavScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)

    const ctx = gsap.context(() => {
      gsap.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.9, delay: 2.3, ease: 'power3.out' })
      gsap.from('.hero-title-line', {
        y: 90,
        opacity: 0,
        duration: 1.1,
        delay: 2.4,
        stagger: 0.08,
        ease: 'power4.out',
      })
      gsap.from('.hero-copy', { y: 30, opacity: 0, duration: 1, delay: 2.75, ease: 'power3.out' })
      gsap.from('.hero-actions', { y: 20, opacity: 0, duration: 0.9, delay: 2.9, ease: 'power3.out' })
      gsap.from('.hero-panel', { y: 40, opacity: 0, duration: 1, delay: 3.05, ease: 'power3.out' })

      gsap.to('.hero-bg', {
        scale: 1.15,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })

      gsap.utils.toArray<HTMLElement>('.counter').forEach((el) => {
        const value = el.dataset.value ?? '0'
        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: Number(value),
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: { trigger: el, start: 'top 90%' },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.marquee-track').forEach((track) => {
        const width = track.scrollWidth / 2
        gsap.to(track, { x: -width, duration: 22, ease: 'none', repeat: -1 })
      })
    })

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      lenis.destroy()
      ctx.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    heroMouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    heroMouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const toggleWishlist = (name: string) => {
    setWishlist((prev) => ({ ...prev, [name]: !prev[name] }))
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] [font-family:'Poppins',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:wght@300;400;500;600&family=Manrope:wght@500;600;700&display=swap');
        .font-display { font-family: 'Playfair Display', serif; }
        .shine::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.35) 48%, transparent 66%);
          transform: translateX(-120%);
          transition: transform 0.9s ease;
          pointer-events: none;
        }
        .shine:hover::before { transform: translateX(120%); }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
        }
      `}</style>

      {/* ---------------------------------------------------------------- LOADING SCREEN ---- */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111111] text-white"
          >
            <div className="w-full max-w-md px-6 text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, letterSpacing: '0.6em' }}
                animate={{ opacity: 1, scale: 1, letterSpacing: '0.3em' }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="mb-8 flex items-center justify-center gap-3 font-display text-3xl uppercase"
              >
                <Crown className="h-6 w-6 text-[#C8A96A]" />
                Eventor
              </motion.div>
              <div className="relative mx-auto mb-6 h-px w-56 overflow-hidden bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent"
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="text-[11px] uppercase tracking-[0.4em] text-white/70"
              >
                Curating exceptional moments
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --------------------------------------------------------------------- NAVBAR ---- */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          navScrolled ? 'border-b border-black/5 bg-white/75 py-3 shadow-[0_10px_40px_rgba(17,17,17,0.05)] backdrop-blur-2xl' : 'border-b border-transparent bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#home" className={`flex items-center gap-3 font-display text-lg tracking-[0.2em] uppercase transition-colors ${navScrolled ? 'text-[#111111]' : 'text-white'}`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A96A]/40 bg-[#C8A96A]/10 text-[#C8A96A]">
              <Crown className="h-5 w-5" />
            </span>
            Eventor
          </a>
          <nav className={`hidden items-center gap-8 text-sm font-medium md:flex ${navScrolled ? 'text-black/70' : 'text-white/80'}`}>
            {['Home', 'Venues', 'Vendors', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="relative py-1 transition hover:text-[#C8A96A] [&:hover>span]:scale-x-100">
                {item}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#C8A96A] transition-transform duration-300" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#" className={`hidden rounded-full border px-4 py-2 text-sm font-medium transition sm:inline-flex ${navScrolled ? 'border-black/10 hover:border-[#C8A96A] hover:text-[#C8A96A]' : 'border-white/25 text-white hover:border-[#C8A96A] hover:text-[#C8A96A]'}`}>
              Login
            </a>
            <MagneticButton href="#contact" variant={navScrolled ? 'dark' : 'gold'} className="!px-5 !py-2.5 text-sm">
              Plan an Event
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
            <button
              onClick={() => setMobileNavOpen(true)}
              className={`rounded-full border p-2 md:hidden ${navScrolled ? 'border-black/10 text-black' : 'border-white/25 text-white'}`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------------------- MOBILE NAV ---- */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#111111]/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="flex items-center gap-3 font-display text-lg uppercase tracking-[0.2em] text-white">
                <Crown className="h-5 w-5 text-[#C8A96A]" /> Eventor
              </span>
              <button onClick={() => setMobileNavOpen(false)} className="rounded-full border border-white/20 p-2 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-10 flex flex-col items-center gap-8">
              {['Home', 'Venues', 'Vendors', 'About', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.06 }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileNavOpen(false)}
                  className="font-display text-3xl text-white/90 hover:text-[#C8A96A]"
                >
                  {item}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="home">
        {/* --------------------------------------------------------------------- HERO ---- */}
        <section
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
          className="relative isolate overflow-hidden bg-[#111111] text-white"
        >
          <div className="hero-bg absolute inset-0 h-full w-full">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=80"
              alt="Luxury celebration setting"
              className="h-full w-full object-cover opacity-45"
            />
          </div>

          <motion.div
            style={{ x: parallaxA, y: parallaxB }}
            className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-[#C8A96A]/25 blur-[100px]"
          />
          <motion.div
            style={{ x: useTransform(parallaxA, (v) => -v), y: useTransform(parallaxB, (v) => -v) }}
            className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[#E85D75]/15 blur-[120px]"
          />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,169,106,0.28),transparent_38%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/78 to-[#111111]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

          <div className="relative mx-auto flex min-h-[100vh] max-w-7xl flex-col justify-center px-6 pt-28 pb-20 lg:px-8">
            <div className="max-w-3xl">
              <div className="hero-eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#E8D4A6]">
                <Sparkles className="h-4 w-4" />
                Luxury event planning, reimagined
              </div>
              <h1 className="font-display text-[13vw] font-medium leading-[0.92] sm:text-6xl lg:text-8xl">
                <span className="hero-title-line block overflow-hidden">Crafting</span>
                <span className="hero-title-line block overflow-hidden italic text-[#C8A96A]">Unforgettable</span>
                <span className="hero-title-line block overflow-hidden">Celebrations</span>
              </h1>
              <p className="hero-copy mt-7 max-w-xl text-lg text-white/75 sm:text-xl">
                Discover premium venues and trusted event professionals for every celebration — from intimate soirées to grand destination weddings.
              </p>
              <div className="hero-actions mt-10 flex flex-wrap gap-4">
                <MagneticButton href="#venues" variant="gold">
                  Explore Venues
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
                <MagneticButton href="#contact" variant="light">
                  Book Event
                </MagneticButton>
              </div>
            </div>

            <div className="hero-panel mt-14 rounded-[28px] border border-white/15 bg-white/10 p-4 shadow-[0_20px_120px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:rounded-[32px]">
              <div className="grid gap-3 sm:gap-4 md:grid-cols-4">
                {[
                  { label: 'Location', value: 'Jaipur / Goa / Udaipur' },
                  { label: 'Event Type', value: 'Wedding / Gala / Party' },
                  { label: 'Guests', value: '120 – 800+' },
                  { label: 'Date', value: 'Select preferred date' },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="group rounded-2xl border border-white/10 bg-[#111111]/70 p-4 transition hover:border-[#C8A96A]/50"
                  >
                    <p className="text-[10px] uppercase tracking-[0.28em] text-white/50">{field.label}</p>
                    <p className="mt-2 text-sm font-medium text-white">{field.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FAFAFA] px-4 py-3 text-[#111111]">
                <p className="text-sm text-black/70">Tailored luxury sourcing with concierge-level coordination.</p>
                <MagneticButton href="#venues" variant="dark" className="!px-5 !py-2.5 text-sm">
                  Search
                </MagneticButton>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-12 flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/60"
            >
              <span className="h-px w-10 bg-white/30" />
              Scroll to explore
            </motion.div>
          </div>
        </section>

        {/* -------------------------------------------------------------- LOGO MARQUEE ---- */}
        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal className="overflow-hidden rounded-[28px] border border-black/5 bg-white/80 px-6 py-8 shadow-[0_20px_60px_rgba(17,17,17,0.04)] backdrop-blur">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-black/40">
              Trusted by 250+ luxury brands
            </p>
            <div className="mt-6 overflow-hidden">
              <div className="marquee-track flex w-max gap-4">
                {[...['Aurelia', 'Maison', 'Northstar', 'Velora', 'Crest', 'Lumière'], ...['Aurelia', 'Maison', 'Northstar', 'Velora', 'Crest', 'Lumière']].map(
                  (brand, index) => (
                    <div
                      key={`${brand}-${index}`}
                      className="flex min-w-[160px] items-center justify-center rounded-full border border-black/5 bg-[#FAFAFA] px-6 py-3 text-lg font-semibold text-black/40 font-display"
                    >
                      {brand}
                    </div>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ------------------------------------------------------------------ CATEGORIES ---- */}
        <section id="categories" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Event categories</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">Venue styles refined for every celebration</h2>
            </div>
            <p className="max-w-xl text-base text-[#666666]">
              Browse elegant spaces aligned with your vision, guest count, and hospitality expectations.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8 }}
                  className="shine group relative overflow-hidden rounded-[30px] border border-[#ECECEC] bg-white shadow-[0_24px_60px_rgba(17,17,17,0.06)] transition-shadow duration-500 hover:shadow-[0_36px_90px_rgba(200,169,106,0.22)]"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#C8A96A] shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl">{category.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#666666]">{category.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#111111] transition-colors group-hover:text-[#C8A96A]">
                      Discover
                      <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </div>
        </section>

        {/* -------------------------------------------------------------- FEATURED VENUES ---- */}
        <section id="venues" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Featured venues</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">Curated spaces with timeless character</h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C8A96A]">
              View all venues
              <ChevronRight className="h-4 w-4" />
            </a>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {venues.map((venue, index) => (
              <motion.article
                key={venue.name}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[32px] border border-[#ECECEC] bg-white shadow-[0_24px_60px_rgba(17,17,17,0.06)] transition-shadow duration-500 hover:shadow-[0_36px_90px_rgba(17,17,17,0.12)]"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-[#111111]">
                    {venue.price}
                  </div>
                  <button
                    onClick={() => toggleWishlist(venue.name)}
                    aria-label="Toggle wishlist"
                    className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111111] transition hover:scale-110"
                  >
                    <Heart className={`h-4 w-4 transition-colors ${wishlist[venue.name] ? 'fill-[#E85D75] text-[#E85D75]' : ''}`} />
                  </button>
                  {venue.available ? (
                    <div className="absolute bottom-5 left-5 rounded-full bg-[#111111]/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[#C8A96A] backdrop-blur">
                      Available
                    </div>
                  ) : (
                    <div className="absolute bottom-5 left-5 rounded-full bg-[#111111]/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-white/70 backdrop-blur">
                      Limited dates
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-1.5 font-display text-xl">
                      {venue.name}
                      {venue.verified && <BadgeCheck className="h-4 w-4 text-[#C8A96A]" />}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-[#C8A96A]">
                      <Star className="h-4 w-4 fill-current" />
                      {venue.rating}
                      <span className="text-[#666666]">({venue.reviews})</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm text-[#666666]">
                    <MapPin className="h-4 w-4 text-[#C8A96A]" />
                    {venue.location}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#ECECEC] pt-5 text-sm">
                    <span className="inline-flex items-center gap-2 text-[#666666]">
                      <Users className="h-4 w-4 text-[#C8A96A]" />
                      {venue.guests} guests
                    </span>
                    <div className="flex items-center gap-4">
                      <a href="#" className="font-semibold text-[#111111] transition hover:text-[#C8A96A]">
                        View Details
                      </a>
                      <a href="#" className="rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#C8A96A] hover:text-[#111111]">
                        Book
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* -------------------------------------------------------------- WHY CHOOSE US ---- */}
        <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="rounded-[36px] border border-[#ECECEC] bg-white p-8 shadow-[0_24px_70px_rgba(17,17,17,0.05)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Why choose us</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">The kind of luxury experience clients remember</h2>
              <div className="mt-8 space-y-5">
                {[
                  { title: 'Concierge planning', text: 'A dedicated team designing each detail with calm precision.', icon: HeartHandshake },
                  { title: 'Trusted vendors', text: 'An extensive network of florists, photographers, and entertainment partners.', icon: Compass },
                  { title: 'Seamless execution', text: 'From sourcing to on-site management, we keep every moment effortless.', icon: TrendingUp },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 rounded-2xl border border-[#ECECEC] bg-[#FAFAFA] p-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C8A96A]/15 text-[#C8A96A]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#666666]">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="rounded-[36px] border border-[#ECECEC] bg-gradient-to-br from-[#111111] to-[#2b241d] p-8 text-white shadow-[0_24px_70px_rgba(17,17,17,0.12)] sm:p-10">
              <div className="grid gap-6 sm:grid-cols-3">
                {[
                  { value: '2500', suffix: '+', label: 'Events' },
                  { value: '500', suffix: '+', label: 'Venues' },
                  { value: '10000', suffix: '+', label: 'Happy Customers' },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center backdrop-blur">
                    <p className="font-display text-3xl">
                      <span className="counter" data-value={item.value}>0</span>
                      {item.suffix}
                    </p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/70">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[28px] border border-white/10 bg-white/10 p-6">
                <p className="text-sm uppercase tracking-[0.35em] text-[#E8D4A6]">Signature service</p>
                <p className="mt-4 font-display text-2xl leading-tight">
                  From conception to celebration, every detail is reflected with grace.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------------ WEDDING PACKAGES ---- */}
        <section id="packages" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Featured packages</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">Choose the scale of your celebration</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className={`relative flex flex-col rounded-[32px] border p-8 ${
                  tier.featured
                    ? 'border-[#C8A96A] bg-[#111111] text-white shadow-[0_30px_90px_rgba(200,169,106,0.25)]'
                    : 'border-[#ECECEC] bg-white shadow-[0_24px_60px_rgba(17,17,17,0.05)]'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-[#C8A96A] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#111111]">
                    Most loved
                  </span>
                )}
                <h3 className="font-display text-2xl">{tier.name}</h3>
                <p className={`mt-2 text-sm ${tier.featured ? 'text-white/70' : 'text-[#666666]'}`}>{tier.tagline}</p>
                <p className="mt-6 font-display text-4xl">{tier.price}</p>
                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${tier.featured ? 'bg-[#C8A96A]' : 'bg-[#C8A96A]'}`} />
                      <span className={tier.featured ? 'text-white/85' : 'text-[#111111]/80'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition ${
                    tier.featured
                      ? 'bg-[#C8A96A] text-[#111111] hover:bg-[#E8D4A6]'
                      : 'bg-[#111111] text-white hover:bg-[#C8A96A] hover:text-[#111111]'
                  }`}
                >
                  Enquire now
                  <ArrowRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------------------- GALLERY ---- */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Gallery</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">Moments shaped with timeless elegance</h2>
            </div>
            <p className="max-w-xl text-base text-[#666666]">
              A visual tapestry of refined styling, architectural beauty, and unforgettable atmospheres.
            </p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=900&q=80',
              'https://images.unsplash.com/photo-1507038732509-8b1a0f8d6f6a?auto=format&fit=crop&w=900&q=80',
            ].map((image, index) => (
              <motion.div
                key={image}
                initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 }}
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`overflow-hidden rounded-[28px] ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img
                  src={image}
                  alt="Luxury celebration"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------------- INSTAGRAM ---- */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">@eventor.city</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl">Follow along for real celebrations</h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-[#111111] hover:text-[#C8A96A]">
              <AtSign className="h-4 w-4" /> View profile
            </a>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {instagramShots.map((image, index) => (
              <motion.a
                key={image}
                href="#"
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.04 }}
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <img src={image} alt="Instagram post" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center bg-[#111111]/0 transition group-hover:bg-[#111111]/40">
                  <AtSign className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------------- TESTIMONIALS ---- */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <Reveal className="rounded-[36px] border border-[#ECECEC] bg-white p-8 shadow-[0_24px_70px_rgba(17,17,17,0.05)] sm:p-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Testimonials</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">Hearts and headlines from our clients</h2>
              </div>
              <p className="max-w-xl text-base text-[#666666]">A calm, highly curated experience that makes celebration feel effortless.</p>
            </div>

            <div className="mt-8">
              <Swiper modules={[Autoplay]} autoplay={{ delay: 3500, disableOnInteraction: false }} loop className="!pb-4">
                {testimonials.map((item) => (
                  <SwiperSlide key={item.name}>
                    <div className="rounded-[28px] border border-[#ECECEC] bg-[#FAFAFA] p-7 shadow-sm">
                      <div className="flex items-center gap-1 text-[#C8A96A]">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star key={index} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 font-display text-lg italic leading-8 text-black/80">&ldquo;{item.quote}&rdquo;</p>
                      <div className="mt-6 flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-sm font-semibold text-white">
                          {item.name.split(' ').map((part) => part[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-[#666666]">{item.role}</p>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </Reveal>
        </section>

        {/* -------------------------------------------------------------------- AWARDS ---- */}
        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <Reveal className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-[28px] border border-[#ECECEC] bg-white/80 px-6 py-8 text-center">
            {awards.map((award) => (
              <span key={award} className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-black/50">
                <Sparkles className="h-3.5 w-3.5 text-[#C8A96A]" />
                {award}
              </span>
            ))}
          </Reveal>
        </section>

        {/* ----------------------------------------------------------------------- FAQ ---- */}
        <section id="faq" className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
          <Reveal className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#C8A96A]">Questions, answered</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Everything you need to know</h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index
              return (
                <div key={item.question} className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-medium">{item.question}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FAFAFA] text-[#C8A96A]">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm leading-7 text-[#666666]">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </section>

        {/* ------------------------------------------------------------------------- CTA ---- */}
        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          <Reveal className="overflow-hidden rounded-[40px] border border-black/5 bg-[radial-gradient(circle_at_top_left,rgba(200,169,106,0.2),transparent_35%),linear-gradient(135deg,#111111_0%,#1f1710_100%)] p-8 text-white shadow-[0_30px_90px_rgba(17,17,17,0.16)] sm:p-10 lg:p-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#E8D4A6]">Ready to begin</p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">Let us craft your next signature celebration.</h2>
                <p className="mt-4 text-base text-white/70">From venue sourcing to final styling, our team designs hospitality with precision and warmth.</p>
              </div>
              <MagneticButton href="#contact" variant="gold">
                Book a Consultation
              </MagneticButton>
            </div>
          </Reveal>
        </section>
      </main>

      {/* -------------------------------------------------------------------------- FOOTER ---- */}
      <footer id="contact" className="border-t border-[#ECECEC] bg-white/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 pt-14 lg:px-8">
          <Reveal className="mb-14 rounded-[32px] border border-[#ECECEC] bg-[#111111] p-8 text-white sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">Stay inspired</p>
                <h3 className="mt-2 font-display text-2xl">Join our newsletter for venue drops & styling notes.</h3>
              </div>
              {newsletterSent ? (
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm text-[#E8D4A6]">
                  <BadgeCheck className="h-4 w-4" /> You&apos;re on the list.
                </p>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault()
                    setNewsletterSent(true)
                  }}
                  className="flex w-full max-w-md items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 pl-5"
                >
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-2 rounded-full bg-[#C8A96A] px-5 py-2.5 text-sm font-medium text-[#111111] transition hover:bg-[#E8D4A6]"
                  >
                    Subscribe
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3 font-display text-lg uppercase tracking-[0.2em]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A96A]/40 bg-[#C8A96A]/10 text-[#C8A96A]">
                <Crown className="h-5 w-5" />
              </span>
              Eventor
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#666666]">
              Premium event planning with an eye for atmosphere, detail, and effortless guest delight.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#666666]">
              <li><a href="#home" className="transition hover:text-[#111111]">Home</a></li>
              <li><a href="#venues" className="transition hover:text-[#111111]">Venues</a></li>
              <li><a href="#faq" className="transition hover:text-[#111111]">FAQ</a></li>
              <li><a href="#contact" className="transition hover:text-[#111111]">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#666666]">
              <li>hello@eventor.com</li>
              <li>+91 98765 43210</li>
              <li>New Delhi, India</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">Social</h3>
            <div className="mt-4 flex gap-3">
              {[AtSign, Flower2, CalendarDays].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#ECECEC] bg-[#FAFAFA] transition hover:-translate-y-1 hover:border-[#C8A96A] hover:text-[#C8A96A]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[#ECECEC] px-6 py-6 text-center text-xs text-[#666666] lg:px-8">
          © {new Date().getFullYear()} Eventor City. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App