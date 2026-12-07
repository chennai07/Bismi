import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import { testimonials } from '../data/testimonials'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const move = (direction: number) => setIndex((value) => (value + direction + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = window.setInterval(() => move(1), 6000)
    return () => window.clearInterval(timer)
  }, [paused, reduceMotion])

  const review = testimonials[index]
  return (
    <section className="section overflow-hidden bg-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="container">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker eyebrow-line">Kind words</p><h2 className="section-title">A little love<br className="hidden sm:block" /> goes a long way.</h2></div>
          <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
            <span className="rounded-full bg-[#FFF2E5] px-3 py-1.5 text-[.68rem] font-bold uppercase tracking-[.1em] text-[#A95C16]">Demo reviews — not real testimonials</span>
            <div className="flex gap-2"><button onClick={() => move(-1)} aria-label="Previous testimonial" className="grid size-10 place-items-center rounded-full border border-[#101D32]/10 text-[#101D32] transition-colors hover:border-[#3478F6] hover:text-[#3478F6]"><ArrowLeft size={17} /></button><button onClick={() => move(1)} aria-label="Next testimonial" className="grid size-10 place-items-center rounded-full border border-[#101D32]/10 text-[#101D32] transition-colors hover:border-[#3478F6] hover:text-[#3478F6]"><ArrowRight size={17} /></button></div>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : .35 }} className="relative grid gap-8 rounded-[28px] bg-[#F1F4F8] p-7 sm:p-10 md:grid-cols-[.55fr_1.45fr] md:gap-14 md:p-14">
            <div className="flex items-start justify-between md:flex-col">
              <span className="grid size-14 place-items-center rounded-2xl bg-white text-[#3478F6] shadow-sm"><Quote size={25} /></span>
              <div className="flex gap-1 md:mt-8">{[1,2,3,4,5].map((star) => <Star key={star} size={16} fill="#FF9D42" stroke="#FF9D42" />)}</div>
            </div>
            <div>
              <blockquote className="font-[Poppins] text-[clamp(1.35rem,3vw,2.25rem)] font-medium leading-[1.4] tracking-[-.035em] text-[#101D32]">“{review.review}”</blockquote>
              <div className="mt-8 flex items-center gap-3 border-t border-[#101D32]/10 pt-5">
                <span className="grid size-11 place-items-center rounded-full bg-[#DCE7F7] font-[Poppins] text-sm font-bold text-[#3478F6]">FH</span>
                <div><p className="font-bold text-[#101D32]">{review.name}</p><p className="mt-0.5 text-xs text-[#64748B]">Placeholder profile · {review.location}</p></div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex justify-center gap-2">{testimonials.map((item, i) => <button key={item.name + i} onClick={() => setIndex(i)} aria-label={`Show demo review ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-8 bg-[#3478F6]' : 'w-2 bg-[#CBD5E1]'}`} />)}</div>
      </div>
    </section>
  )
}
