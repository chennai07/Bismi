import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarCheck, Mail, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT_PHONE } from '../config/contact'
import { createWhatsAppUrl } from '../utils/whatsapp'

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }
  const callLink = `tel:${CONTACT_PHONE.replace(/\s/g, '')}`

  return (
    <section id="contact" className="relative overflow-hidden bg-[#FAFBFD] py-20 md:py-28">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-[30px] bg-[#0B1424] px-6 py-12 text-white sm:px-10 sm:py-16 md:px-16 md:py-20">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_92%_4%,rgba(52,120,246,.4),transparent_44%),radial-gradient(ellipse_at_0%_100%,rgba(255,157,66,.15),transparent_38%)]" />
          <div className="absolute -right-20 top-0 -z-10 size-[30rem] rounded-full border border-white/[.07]" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_.7fr] lg:items-end">
            <div className="min-w-0">
              <p className="section-kicker !text-[#FFB46F]">Let's make it easy</p>
              <h2 className="max-w-[740px] font-[Poppins] text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[1.03] tracking-[-.065em] text-white">Let's Get Your Appliances Back To Their Best.</h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-orange"><CalendarCheck size={18} /> Book A Service</Link>
                <a href={callLink} className="btn btn-glass"><Phone size={17} /> Call Our Team</a>
                <a href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-glass"><MessageCircle size={17} /> WhatsApp Us</a>
              </div>
            </div>
            <div className="min-w-0 rounded-[22px] border border-white/[.12] bg-white/[.07] p-5 backdrop-blur-xl sm:p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-white/[.1] text-[#FFB46F]"><Mail size={18} /></span>
              <h3 className="mt-5 text-lg text-white">Stay in the know</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">Occasional home-care notes from Bismi Home Appliance Service.</p>
              <form onSubmit={submit} className="mt-5 flex gap-2">
                <label className="sr-only" htmlFor="newsletter-email">Your email</label>
                <input id="newsletter-email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/[.08] px-4 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/40" />
                <button aria-label="Join Bismi newsletter" type="submit" className="grid size-[50px] shrink-0 place-items-center rounded-full bg-[#3478F6] text-white transition-colors hover:bg-[#2365df]"><ArrowUpRight size={19} /></button>
              </form>
              <p aria-live="polite" className="mt-3 min-h-4 text-xs text-white/55">{submitted ? 'Newsletter signup is a demo; no email was collected.' : 'Newsletter signup is not connected yet.'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
