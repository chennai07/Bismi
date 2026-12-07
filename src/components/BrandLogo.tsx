import { House, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="Bismi Home Appliance Service home" className="inline-flex items-center gap-3 no-underline">
      <span className="logo-mark relative"><House size={24} strokeWidth={2.2} /><Wrench size={14} strokeWidth={2.6} /></span>
      <span className="flex flex-col gap-1 leading-none">
        <span className={`font-[Poppins] text-[1.15rem] font-extrabold tracking-[-.04em] ${light ? 'text-white' : 'text-[#101D32]'}`}>Bismi</span>
        <span className={`whitespace-nowrap text-[.52rem] font-bold uppercase tracking-[.13em] ${light ? 'text-white/70' : 'text-[#53647B]'}`}>Home Appliance Service</span>
      </span>
    </Link>
  )
}
