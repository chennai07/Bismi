import { useState, type FormEvent } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CONTACT_EMAIL, CONTACT_PHONE } from '../config/contact'
import { createWhatsAppUrl, openWhatsAppInNewTab } from '../utils/whatsapp'

const applianceLabels: Record<string, string> = {
  refrigerator: 'Refrigerator',
  'washing-machine': 'Washing Machine',
  oven: 'Oven',
  'water-heater': 'Water Heater',
}

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const [appliance, setAppliance] = useState(searchParams.get('appliance') ?? '')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const applianceValue = String(data.get('appliance'))
    const message = [
      'Hello Bismi Home Appliance Service!',
      '',
      'I would like to book a repair service.',
      '',
      `Customer Name: ${data.get('name')}`,
      `Mobile: ${data.get('mobile')}`,
      `Appliance: ${applianceLabels[applianceValue] ?? applianceValue}`,
      `Brand: ${data.get('brand') || 'Not provided'}`,
      `Model: ${data.get('model') || 'Not provided'}`,
      `Problem: ${data.get('problem') || 'Not provided'}`,
      `Preferred Date: ${data.get('date')}`,
      `Preferred Time: ${data.get('time')}`,
      `Address: ${data.get('address')}`,
      '',
      'Please contact me to confirm my service appointment.',
    ].join('\n')
    openWhatsAppInNewTab(message)
  }

  return (
    <>
      <Navbar />
      <main className="bg-[#F7F9FC] pt-[82px]">
        <section className="section">
          <div className="container grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div className="rounded-[28px] bg-[#14243A] p-8 text-white md:p-10">
              <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#FF9D42]">Contact Bismi Home Appliance Service</p>
              <h1 className="mt-3 text-4xl leading-tight md:text-5xl">Your Appliance Deserves Expert Care.</h1>
              <div className="mt-8 space-y-5 text-sm text-white/70"><p className="flex gap-3"><MapPin className="shrink-0 text-[#FF9D42]" /> Chennai, Tamil Nadu, India</p><a href={`mailto:${CONTACT_EMAIL}`} className="flex gap-3 hover:text-white"><Mail className="shrink-0 text-[#FF9D42]" /> {CONTACT_EMAIL}</a><a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex gap-3 hover:text-white"><Phone className="shrink-0 text-[#FF9D42]" /> {CONTACT_PHONE}</a><a href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white"><MessageCircle className="shrink-0 text-[#FF9D42]" /> Chat on WhatsApp</a></div>
            </div>
            <form onSubmit={submit} className="soft-card rounded-[28px] p-6 md:p-10">
              <h2 className="text-2xl text-[#14243A]">Book a Service</h2>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">Share your repair details. WhatsApp will open with your message ready for you to review and send.</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-[#25364B]">Full name<input name="name" autoComplete="name" required maxLength={100} className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" placeholder="Your name" /></label><label className="text-sm font-bold text-[#25364B]">Mobile number<input name="mobile" autoComplete="tel-national" required type="tel" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" placeholder="10-digit mobile number" /></label></div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-[#25364B]">Appliance<select name="appliance" required value={appliance} onChange={(event) => setAppliance(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]"><option value="">Select appliance</option><option value="refrigerator">Refrigerator</option><option value="washing-machine">Washing Machine</option><option value="oven">Oven</option><option value="water-heater">Water Heater</option></select></label><label className="text-sm font-bold text-[#25364B]">Brand<input name="brand" maxLength={80} className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" placeholder="Appliance brand" /></label></div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-[#25364B]">Model<input name="model" maxLength={80} className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" placeholder="Model number (optional)" /></label><label className="text-sm font-bold text-[#25364B]">Preferred date<input name="date" required type="date" className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" /></label></div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold text-[#25364B]">Preferred time<select name="time" required defaultValue="" className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]"><option value="" disabled>Select a time</option><option>Morning (9 AM–12 PM)</option><option>Afternoon (12 PM–3 PM)</option><option>Evening (3 PM–6 PM)</option></select></label><label className="text-sm font-bold text-[#25364B]">Service address<input name="address" autoComplete="street-address" required maxLength={300} className="mt-2 h-12 w-full rounded-xl border border-[#14243A]/12 px-4 outline-none focus:border-[#2878E5]" placeholder="Your address in Chennai" /></label></div>
              <label className="mt-5 block text-sm font-bold text-[#25364B]">Describe the issue<textarea name="problem" required rows={4} maxLength={1000} className="mt-2 w-full resize-none rounded-xl border border-[#14243A]/12 p-4 outline-none focus:border-[#2878E5]" placeholder="Tell us what is happening" /></label>
              <button type="submit" className="btn mt-6 w-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,.22)] hover:bg-[#1fbe5b] sm:w-auto"><MessageCircle size={19} /> Continue Booking on WhatsApp</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
