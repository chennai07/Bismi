import { motion, useReducedMotion } from 'framer-motion'
import { Heater, Microwave, Refrigerator, WashingMachine } from 'lucide-react'
import { createWhatsAppUrl } from '../utils/whatsapp'

const serviceOptions = [
  {
    label: 'Refrigerator Repair',
    icon: Refrigerator,
    message:
      'Hello Bismi Home Appliance Service! I need refrigerator repair service in Chennai. Please contact me.',
  },
  {
    label: 'Washing Machine Repair',
    icon: WashingMachine,
    message:
      'Hello Bismi Home Appliance Service! I need washing machine repair service in Chennai. Please help me with washing machine repair.',
  },
  {
    label: 'Oven Repair',
    icon: Microwave,
    message:
      'Hello Bismi Home Appliance Service! I need oven repair service in Chennai. Please share the service details.',
  },
  {
    label: 'Water Heater Repair',
    icon: Heater,
    message:
      'Hello Bismi Home Appliance Service! I need water heater repair service in Chennai. Please assist me.',
  },
]

export default function WhatsAppServiceOptions() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
      {serviceOptions.map(({ label, icon: Icon, message }) => (
        <motion.a
          key={label}
          href={createWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          className="flex min-h-11 items-center gap-2 rounded-xl border border-[#14243A]/10 bg-white px-3 py-2 text-left text-xs font-semibold text-[#14243A] transition-colors hover:border-[#25D366]/50 hover:bg-[#F2FFF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <Icon size={16} className="shrink-0 text-[#25D366]" />
          {label}
        </motion.a>
      ))}
    </div>
  )
}
