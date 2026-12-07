import { Link } from 'react-router-dom'
import bismiLogo from '../assets/bismi-appliance-logo.png'

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="Bismi Home Appliance Service home" className="inline-flex shrink-0 items-center no-underline">
      <img
        src={bismiLogo}
        alt=""
        className={`h-auto rounded-md bg-white object-contain ${compact ? 'w-28' : 'w-48 max-w-[44vw]'}`}
      />
    </Link>
  )
}
