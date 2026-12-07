import { Globe2, Mail, MapPin, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo'
import { CONTACT_EMAIL } from '../config/contact'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#0B1424] text-white">
      <div className="container grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_.7fr_.85fr_1fr]">
        <div>
          <BrandLogo light />
          <p className="mt-5 max-w-[300px] text-sm leading-7 text-white/55">Thoughtful home appliance repair and maintenance for households across Chennai.</p>
          <div className="mt-6 flex items-center gap-2">
            <span aria-label="Social profiles can be configured" className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[.05] text-white/65"><Globe2 size={16} /></span>
            <span aria-label="Social profiles can be configured" className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[.05] text-white/65"><Share2 size={16} /></span>
            <span className="ml-1 text-[.68rem] text-white/40">Social links coming soon</span>
          </div>
        </div>
        <div><h3 className="text-sm font-bold text-white">Explore</h3><div className="mt-5 flex flex-col gap-3.5 text-sm text-white/55"><Link to="/" className="transition-colors hover:text-white">Home</Link><Link to="/services" className="transition-colors hover:text-white">Services</Link><Link to="/about" className="transition-colors hover:text-white">About Bismi</Link><Link to="/#how-it-works" className="transition-colors hover:text-white">How It Works</Link><Link to="/contact" className="transition-colors hover:text-white">Contact</Link></div></div>
        <div><h3 className="text-sm font-bold text-white">Repair Services</h3><div className="mt-5 flex flex-col gap-3.5 text-sm text-white/55"><Link to="/services#refrigerator" className="transition-colors hover:text-white">Refrigerator</Link><Link to="/services#washing-machine" className="transition-colors hover:text-white">Washing Machine</Link><Link to="/services#oven" className="transition-colors hover:text-white">Oven</Link><Link to="/services#water-heater" className="transition-colors hover:text-white">Water Heater</Link></div></div>
        <div><h3 className="text-sm font-bold text-white">Find Us</h3><div className="mt-5 space-y-4 text-sm text-white/55"><p className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-[#FF9D42]" size={17} /> Chennai, Tamil Nadu, India</p><a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 transition-colors hover:text-white"><Mail className="shrink-0 text-[#FF9D42]" size={17} /> {CONTACT_EMAIL}</a></div></div>
      </div>
      <div className="border-t border-white/[.09]">
        <div className="container flex flex-col justify-between gap-3 py-5 text-xs text-white/40 sm:flex-row sm:items-center"><p>© {currentYear} Bismi Home Appliance Service. All rights reserved.</p><div className="flex flex-wrap gap-x-5 gap-y-2"><a href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20Policy%20request`} className="transition-colors hover:text-white">Privacy Policy</a><a href={`mailto:${CONTACT_EMAIL}?subject=Terms%20and%20Conditions%20request`} className="transition-colors hover:text-white">Terms & Conditions</a></div></div>
      </div>
    </footer>
  )
}
