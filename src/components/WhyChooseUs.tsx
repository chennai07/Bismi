import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, House, ShieldCheck, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import ApplianceImage from './ApplianceImage'

const features = [
  { icon: Wrench, title: 'Skilled Professionals', text: 'Thoughtful diagnosis and repair from service professionals.' },
  { icon: House, title: 'Convenient Home Service', text: 'Get appliance support at your doorstep in Chennai.' },
  { icon: ShieldCheck, title: 'Transparent Estimates', text: 'Understand the work and estimate before repairs begin.' },
  { icon: BadgeCheck, title: 'Quality Workmanship', text: 'Careful attention to your home and appliances.' },
]

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="overflow-hidden bg-[#101D32] py-20 text-white md:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-20">
        <motion.div initial={reduceMotion ? false : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }} className="relative">
          <div className="relative min-h-[420px] overflow-hidden rounded-[28px] sm:min-h-[570px]">
            <ApplianceImage src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85" alt="Technician providing careful service in a customer's home" fill />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1424]/50 via-transparent to-transparent" />
            <span className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-white/25 bg-[#0B1424]/25 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-md"><span className="size-2 rounded-full bg-[#FF9D42]" /> Care that comes to you</span>
          </div>
          <div className="absolute -bottom-5 -right-3 hidden size-32 rounded-full border border-[#FF9D42]/35 sm:block" />
        </motion.div>
        <div>
          <p className="section-kicker !text-[#FF9D42]">The Bismi difference</p>
          <h2 className="section-title !text-white">Reliable Repairs.<br /><span className="text-white/55">Exceptional Care.</span></h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/60">A little more clarity, a little less hassle. We make arranging appliance repair feel straightforward from the first request.</p>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            {features.map((feature, i) => <motion.div key={feature.title} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reduceMotion ? 0 : i * .08 }} className="rounded-[18px] border border-white/[.09] bg-white/[.045] p-5 transition-colors hover:border-white/20 hover:bg-white/[.07]">
              <span className="mb-4 grid size-10 place-items-center rounded-xl bg-[#3478F6]/20 text-[#8DB4FF]"><feature.icon size={20} /></span>
              <h3 className="text-[.98rem] font-semibold">{feature.title}</h3><p className="mt-2 text-sm leading-6 text-white/55">{feature.text}</p>
            </motion.div>)}
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white no-underline transition-colors hover:text-[#FF9D42]">A little about us <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  )
}
