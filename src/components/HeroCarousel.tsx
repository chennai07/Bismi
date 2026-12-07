import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import ApplianceImage from './ApplianceImage'

const slides = [
  { label: 'Refrigerator Repair', image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=2200&q=88', alt: 'Modern refrigerator in a bright home kitchen', service: '01' },
  { label: 'Washing Machine Repair', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=2200&q=88', alt: 'Front-loading washing machine in a contemporary laundry', service: '02' },
  { label: 'Oven Repair', image: 'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?auto=format&fit=crop&w=2200&q=88', alt: 'Built-in oven in a modern kitchen', service: '03' },
  { label: 'Water Heater Repair', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=2200&q=88', alt: 'Modern home interior with kitchen appliances', service: '04' },
]

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()
  const slide = slides[index]

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused, reduceMotion])

  const move = (direction: number) => setIndex((value) => (value + direction + slides.length) % slides.length)
  const serviceSlug = slide.label.toLowerCase().replace(' repair', '').replaceAll(' ', '-')

  return (
    <section
      id="home"
      className="relative isolate min-h-[760px] overflow-hidden bg-[#0B1424] pt-[82px] text-white md:min-h-[min(900px,100svh)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null }}
      onTouchEnd={(event) => {
        const start = touchStart.current
        const end = event.changedTouches[0]?.clientX
        if (start !== null && end !== undefined && Math.abs(start - end) > 48) move(start > end ? 1 : -1)
        touchStart.current = null
      }}
    >
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false} mode="sync">
          <motion.div key={slide.image} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 1.05 }} className="absolute inset-0 overflow-hidden pt-[82px]">
            <motion.div initial={reduceMotion ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: reduceMotion ? 0 : 6.5, ease: 'linear' }} className="absolute inset-0">
              <ApplianceImage src={slide.image} alt={slide.alt} loading="eager" fetchPriority="high" className="h-full w-full" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,17,31,.91)_0%,rgba(8,17,31,.79)_38%,rgba(8,17,31,.38)_69%,rgba(8,17,31,.25)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,17,31,.58),transparent_35%)]" />
        <div className="absolute -right-36 top-28 size-[34rem] rounded-full border border-white/[.07]" />
        <div className="absolute -right-14 top-52 size-[24rem] rounded-full border border-white/[.06]" />
      </div>

      <div className="container relative flex min-h-[678px] flex-col justify-center pb-24 pt-16 md:min-h-[calc(min(900px,100svh)-82px)]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_.55fr]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reduceMotion ? 0 : .55, ease: [.22, 1, .36, 1] }} className="max-w-[810px]">
              <div className="mb-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[.08] px-4 py-2 text-[.72rem] font-bold tracking-wide text-white/90 backdrop-blur-md"><MapPin size={14} className="text-[#FF9D42]" /> Serving Chennai, Tamil Nadu</span>
                <span className="hidden items-center gap-2 text-xs font-semibold tracking-[.13em] text-white/60 sm:inline-flex"><span className="size-1.5 rounded-full bg-[#FF9D42]" /> {slide.service} — {slide.label}</span>
              </div>
              <h1 className="max-w-[790px] text-[clamp(3.2rem,7.2vw,6.8rem)] leading-[.99] font-extrabold tracking-[-.075em] text-white">
                Expert Care For Every <span className="text-white/55">Appliance</span> In Your Home.
              </h1>
              <p className="mt-7 max-w-[530px] text-[1.05rem] leading-8 text-white/72 md:text-lg">Reliable appliance repair. Professional service. Convenience at your doorstep.</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to={`/contact?appliance=${serviceSlug}`} className="btn btn-orange">Book A Repair <ArrowUpRight size={18} /></Link>
                <Link to="/services" className="btn btn-glass">Explore Our Services <ArrowDown size={17} /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : .45, duration: .7 }} className="hidden justify-self-end lg:block">
            <div className="w-[270px] rounded-[26px] border border-white/20 bg-white/[.1] p-5 shadow-[0_24px_70px_rgba(0,0,0,.2)] backdrop-blur-xl">
              <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.16em] text-white/65">The Bismi way</span><span className="grid size-9 place-items-center rounded-full bg-[#FF9D42] text-[#0B1424]"><ArrowUpRight size={17} /></span></div>
              <p className="mt-7 font-[Poppins] text-[1.45rem] font-semibold leading-snug tracking-[-.04em] text-white">Thoughtful care, right at home.</p>
              <div className="mt-7 flex items-end justify-between border-t border-white/15 pt-4"><span className="text-xs text-white/60">Now featuring</span><span className="text-sm font-bold text-white">{slide.label}</span></div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-20 left-0 right-0 sm:bottom-8">
          <div className="container flex items-end justify-between gap-6">
            <div className="flex flex-1 items-end gap-3 sm:gap-5">
              {slides.map((item, i) => <button key={item.service} onClick={() => setIndex(i)} aria-label={`Show ${item.label}`} aria-current={i === index} className="group min-w-0 flex-1 text-left">
                <div className="mb-3 flex items-center gap-2"><span className={`text-xs font-bold tabular-nums ${index === i ? 'text-[#FF9D42]' : 'text-white/40'}`}>{item.service}</span><span className={`hidden text-xs font-semibold sm:block ${index === i ? 'text-white' : 'text-white/45'}`}>{item.label}</span></div>
                <span className="block h-[2px] overflow-hidden rounded-full bg-white/25">
                  {index === i ? <motion.span key={`${i}-${paused}`} initial={{ scaleX: paused || reduceMotion ? 1 : 0 }} animate={{ scaleX: 1 }} transition={{ duration: paused || reduceMotion ? 0 : 5, ease: 'linear' }} className="block h-full origin-left bg-[#FF9D42]" /> : null}
                </span>
              </button>)}
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button onClick={() => move(-1)} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-white/25 bg-white/[.08] text-white transition-colors hover:bg-white/20"><ArrowLeft size={18} /></button>
              <button onClick={() => move(1)} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-white/25 bg-white/[.08] text-white transition-colors hover:bg-white/20"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
