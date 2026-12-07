import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, Refrigerator, WashingMachine, Microwave, Heater } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { services } from '../data/services'

const icons = [Refrigerator, WashingMachine, Microwave, Heater]

export default function ServiceSearch() {
  const [selected, setSelected] = useState<string | null>(null)
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const appliance = services.find((service) => service.id === selected)

  return (
    <section className="relative overflow-hidden bg-[#F1F4F8] py-20 md:py-28">
      <div className="absolute -right-36 -top-32 size-[32rem] rounded-full border border-[#101D32]/[.04]" />
      <div className="container relative">
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <div><p className="section-kicker eyebrow-line">Service finder</p><h2 className="section-title">What Needs Fixing<br className="hidden sm:block" /> Today?</h2></div>
          <p className="max-w-sm text-base leading-7 text-[#64748B]">Choose an appliance to see common issues and find the right kind of help.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {services.map((service, index) => {
            const Icon = icons[index]
            const active = selected === service.id
            return <motion.button key={service.id} type="button" onClick={() => setSelected(active ? null : service.id)} whileHover={reduceMotion ? undefined : { y: -4 }} whileTap={reduceMotion ? undefined : { scale: .98 }} aria-pressed={active} className={`relative min-h-[142px] rounded-[22px] border p-5 text-left transition-colors sm:min-h-[174px] sm:p-6 ${active ? 'border-[#3478F6] bg-white shadow-[0_20px_45px_rgba(52,120,246,.13)]' : 'border-white bg-white/70 hover:border-[#101D32]/15 hover:bg-white'}`}>
              <span className={`mb-7 grid size-11 place-items-center rounded-[14px] transition-colors ${active ? 'bg-[#3478F6] text-white' : 'bg-[#F1F4F8] text-[#101D32]'}`}><Icon size={22} strokeWidth={1.8} /></span>
              <span className="block font-[Poppins] text-[.95rem] font-semibold leading-snug text-[#101D32] sm:text-lg">{service.shortName}</span>
              <span className={`absolute right-5 top-5 grid size-6 place-items-center rounded-full border ${active ? 'border-[#3478F6] bg-[#3478F6] text-white' : 'border-[#101D32]/15 text-transparent'}`}>{active && <Check size={14} />}</span>
            </motion.button>
          })}
        </div>
        <AnimatePresence mode="wait">
          {appliance && <motion.div key={appliance.id} initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : .3 }} className="overflow-hidden">
            <div className="mt-5 flex flex-col gap-6 rounded-[22px] border border-[#3478F6]/15 bg-white p-5 shadow-[0_12px_35px_rgba(16,29,50,.05)] sm:p-7 md:flex-row md:items-center md:justify-between">
              <div><p className="mb-3 text-xs font-extrabold uppercase tracking-[.14em] text-[#3478F6]">Common {appliance.shortName.toLowerCase()} issues</p><div className="flex flex-wrap gap-2">{appliance.issues.map((issue) => <span key={issue} className="rounded-full bg-[#F1F4F8] px-3 py-2 text-xs font-bold text-[#3B4B62] sm:text-sm">{issue}</span>)}</div></div>
              <button onClick={() => navigate(`/contact?appliance=${appliance.id}`)} className="btn btn-primary shrink-0">Continue <ArrowRight size={17} /></button>
            </div>
          </motion.div>}
        </AnimatePresence>
      </div>
    </section>
  )
}
