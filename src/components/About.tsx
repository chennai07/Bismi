import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import ApplianceImage from './ApplianceImage'

export default function About() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="about" className="relative overflow-hidden bg-[#F1F4F8] py-20 md:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_.95fr] lg:gap-20">
        <motion.div initial={reduceMotion ? false : { opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }}>
          <p className="section-kicker eyebrow-line">Our story</p>
          <h2 className="section-title">Making Appliance<br className="hidden sm:block" /> Care Effortless.</h2>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-8 text-[#53647B]">Bismi Home Appliance Service is here to make home appliance repair and maintenance feel more convenient for Chennai households. From the first service request through the home visit, our focus is on clear communication and thoughtful care.</p>
          <div className="mt-7 flex items-start gap-4 border-t border-[#101D32]/10 pt-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#3478F6] shadow-sm"><MapPin size={19} /></span>
            <div><p className="font-[Poppins] text-sm font-semibold text-[#101D32]">Rooted in Chennai</p><p className="mt-1 text-sm leading-6 text-[#64748B]">Serving households across Chennai, Tamil Nadu.</p></div>
          </div>
          <Link to="/about" className="btn btn-primary mt-8">Get to know Bismi <ArrowUpRight size={17} /></Link>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} className="relative">
          <div className="relative min-h-[420px] overflow-hidden rounded-[28px] sm:min-h-[570px]">
            <ApplianceImage src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85" alt="Warm modern home interior with thoughtfully arranged appliances" fill />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/45 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-[18px] border border-white/20 bg-white/[.13] p-5 text-white backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7 sm:p-6">
              <p className="text-[.65rem] font-bold uppercase tracking-[.17em] text-white/65">The Bismi commitment</p>
              <p className="mt-2 max-w-md font-[Poppins] text-xl font-semibold leading-snug tracking-[-.025em]">More care for the things that make a house feel like home.</p>
            </div>
          </div>
          <span className="absolute -right-4 -top-4 -z-0 size-24 rounded-full bg-[#FF9D42]/25 blur-2xl" />
        </motion.div>
      </div>
    </section>
  )
}
