import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useSpring } from 'framer-motion'
import BrandLogo from './BrandLogo'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [openLocation, setOpenLocation] = useState<string | null>(null)
  const location = useLocation()
  const open = openLocation === location.key
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }
    const targetId = decodeURIComponent(location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.key, location.hash, location.pathname, reduceMotion])

  return (
    <>
      <motion.div aria-hidden="true" className="scroll-meter" style={{ scaleX: progress, ...(reduceMotion ? { transition: 'none' } : {}) }} />
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${solid ? 'border-[#101D32]/[.06] bg-white/95 shadow-[0_8px_30px_rgba(16,29,50,.08)] backdrop-blur-xl' : 'border-white/10 bg-[#0B1424]/15 backdrop-blur-[2px]'}`}>
        <div className="container flex h-[82px] items-center justify-between">
          <BrandLogo light={!solid} />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {links.map((link) => {
              const active = location.pathname === link.to || (link.to === '/#how-it-works' && location.hash === '#how-it-works')
              return <Link key={link.label} to={link.to} className={`relative py-2 text-[.84rem] font-bold no-underline transition-colors ${solid ? 'text-[#334258] hover:text-[#3478F6]' : 'text-white/85 hover:text-white'}`}>
                {link.label}{active && <motion.span layoutId="nav-indicator" className="absolute inset-x-0 -bottom-1 h-[2px] rounded bg-[#FF9D42]" />}
              </Link>
            })}
            <Link to="/contact" className="btn btn-orange !min-h-[46px] !px-5 text-[.82rem]">Book Now <ArrowUpRight size={16} /></Link>
          </nav>
          <button className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${solid ? 'border-[#101D32]/10 bg-white text-[#101D32]' : 'border-white/25 bg-white/10 text-white'}`} onClick={() => setOpenLocation(open ? null : location.key)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <AnimatePresence>
          {open && <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : .25 }} className="overflow-hidden border-t border-[#101D32]/[.06] bg-white lg:hidden">
            <div className="container flex flex-col py-3">
              {links.map((link) => <Link key={link.label} to={link.to} onClick={() => setOpenLocation(null)} className="mobile-link py-4 text-[.95rem] font-bold text-[#223149] no-underline">{link.label}</Link>)}
              <Link to="/contact" onClick={() => setOpenLocation(null)} className="btn btn-primary mt-4">Book a Repair <ArrowUpRight size={17} /></Link>
            </div>
          </motion.nav>}
        </AnimatePresence>
      </header>
    </>
  )
}
