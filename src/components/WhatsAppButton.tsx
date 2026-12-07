import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import WhatsAppWidget from './WhatsAppWidget'

function WhatsAppMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-7">
      <path
        d="M20.3 11.7a8.3 8.3 0 0 1-12.3 7.3L4 20l1.1-3.8A8.3 8.3 0 1 1 20.3 11.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.6c-.2.2-.2.4-.1.6.5.8 1.2 1.5 2 2 .2.1.4.1.6-.1l.7-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.5-1.2.7-1.9.5-1.2-.3-2.5-.9-3.8-2.2-1.1-1.1-1.8-2.4-2-3.4-.2-.9.1-1.6.7-2.3Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const reduceMotion = useReducedMotion()

  const openWidget = () => {
    setIsOpen(true)
    setIsMinimized(false)
  }

  const closeWidget = () => {
    setIsOpen(false)
    setIsMinimized(false)
  }

  return (
    <div className="fixed bottom-[18px] right-[18px] z-[90] md:bottom-[25px] md:right-[25px]">
      {isOpen && (
        <WhatsAppWidget
          minimized={isMinimized}
          onClose={closeWidget}
          onMinimize={() => setIsMinimized(true)}
          onRestore={() => setIsMinimized(false)}
        />
      )}
      <div className="group relative">
        <span
          role="tooltip"
          className="pointer-events-none absolute bottom-1/2 right-[calc(100%+12px)] translate-y-1/2 whitespace-nowrap rounded-lg bg-[#14243A] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          Chat with Bismi Home Appliance Service
        </span>
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]"
            animate={{ scale: [1, 1.3, 1.3], opacity: [0.35, 0, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
        <motion.button
          type="button"
          aria-label={isOpen && !isMinimized ? 'Close Bismi WhatsApp chat' : 'Chat with Bismi Home Appliance Service'}
          aria-expanded={isOpen && !isMinimized}
          onClick={() => {
            if (isOpen && !isMinimized) closeWidget()
            else openWidget()
          }}
          whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          className="relative grid size-[58px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_35px_rgba(37,211,102,.38)] transition-shadow hover:shadow-[0_18px_42px_rgba(37,211,102,.48)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen && !isMinimized ? (
              <motion.span
                key="close"
                initial={reduceMotion ? false : { opacity: 0, rotate: -35 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, rotate: 35 }}
              >
                <span className="sr-only">Close chat</span>
                <X aria-hidden="true" size={24} />
              </motion.span>
            ) : (
              <motion.span
                key="whatsapp"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
              >
                <WhatsAppMark />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  )
}
