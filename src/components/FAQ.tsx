import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data/faqs'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const reduceMotion = useReducedMotion()
  return (
    <section className="section bg-[#F1F4F8]">
      <div className="container grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start"><p className="section-kicker eyebrow-line">Good to know</p><h2 className="section-title">A few things<br className="hidden sm:block" /> you might ask.</h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#64748B]">Still have questions? Get in touch and the Bismi Home Appliance Service team can help point you in the right direction.</p></div>
        <div className="divide-y divide-[#101D32]/10 border-y border-[#101D32]/10">
          {faqs.map((faq, i) => <div key={faq.question}>
            <button type="button" onClick={() => setOpen(open === i ? null : i)} className="faq-button flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6" aria-expanded={open === i}>
              <span className="font-[Poppins] text-[1rem] font-semibold leading-6 tracking-[-.02em] text-[#101D32] sm:text-[1.08rem]">{faq.question}</span>
              <span className="faq-icon grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#3478F6] transition-all"><Plus size={17} /></span>
            </button>
            <AnimatePresence initial={false}>{open === i && <motion.div initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .25 }} className="overflow-hidden"><p className="max-w-[680px] pb-6 pr-10 text-sm leading-7 text-[#64748B]">{faq.answer}</p></motion.div>}</AnimatePresence>
          </div>)}
        </div>
      </div>
    </section>
  )
}
