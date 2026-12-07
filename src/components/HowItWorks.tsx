import { motion, useReducedMotion } from 'framer-motion'
import { CalendarDays, ClipboardList, Wrench } from 'lucide-react'

const steps = [
  { icon: ClipboardList, title: 'Choose Your Service', text: 'Tell us which appliance needs attention and what is happening.' },
  { icon: CalendarDays, title: 'Schedule Your Appointment', text: 'Share a convenient time and our team will confirm the visit.' },
  { icon: Wrench, title: 'Get Your Appliance Repaired', text: 'A technician visits your home to inspect the appliance.' },
]

export default function HowItWorks() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="how-it-works" className="section overflow-hidden bg-white">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-5 md:mb-20 md:flex-row md:items-end">
          <div><p className="section-kicker eyebrow-line">A simple process</p><h2 className="section-title">From first click<br className="hidden sm:block" /> to fixed.</h2></div>
          <p className="max-w-sm text-base leading-7 text-[#64748B]">A clear, considered journey for getting the essentials at home back in working order.</p>
        </div>
        <div className="relative grid gap-8 md:grid-cols-3 md:gap-7">
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .5 }} transition={{ duration: reduceMotion ? 0 : .9, ease: [.22, 1, .36, 1] }} className="absolute left-[13%] right-[13%] top-[35px] hidden h-px origin-left bg-[#D9E1EC] md:block" />
          {steps.map((step, i) => <motion.article key={step.title} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: reduceMotion ? 0 : i * .12, duration: .45 }} className="relative">
            <div className="flex items-center gap-4 md:block">
              <span className="relative z-10 grid size-[72px] shrink-0 place-items-center rounded-full border-[7px] border-white bg-[#F1F4F8] text-[#3478F6] shadow-[0_0_0_1px_#D9E1EC]"><step.icon size={25} strokeWidth={1.7} /></span>
              <span className="font-[Poppins] text-sm font-bold tracking-[.08em] text-[#A4AFC0] md:mt-6 md:block">STEP 0{i + 1}</span>
            </div>
            <h3 className="mt-4 text-xl tracking-[-.03em] text-[#101D32]">{step.title}</h3>
            <p className="mt-3 max-w-[330px] text-sm leading-7 text-[#64748B]">{step.text}</p>
          </motion.article>)}
        </div>
      </div>
    </section>
  )
}
