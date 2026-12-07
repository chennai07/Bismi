import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Send, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import WhatsAppServiceOptions from './WhatsAppServiceOptions'
import { openWhatsAppInNewTab } from '../utils/whatsapp'

type WhatsAppWidgetProps = {
  minimized: boolean
  onClose: () => void
  onMinimize: () => void
  onRestore: () => void
}

function WhatsAppMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0"
    >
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

export default function WhatsAppWidget({
  minimized,
  onClose,
  onMinimize,
  onRestore,
}: WhatsAppWidgetProps) {
  const [message, setMessage] = useState('')
  const [validationMessage, setValidationMessage] = useState('')
  const reduceMotion = useReducedMotion()

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedMessage = message.trim()

    if (!trimmedMessage) {
      setValidationMessage('Please enter a message before continuing.')
      return
    }

    setValidationMessage('')
    openWhatsAppInNewTab(trimmedMessage)
  }

  return (
    <AnimatePresence mode="wait">
      {minimized ? (
        <motion.button
          key="minimized"
          type="button"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
          onClick={onRestore}
          className="absolute bottom-[calc(100%+12px)] right-0 flex w-[min(340px,calc(100vw-36px))] items-center justify-between rounded-2xl bg-white p-4 text-left shadow-[0_20px_60px_rgba(16,29,50,.2)] ring-1 ring-[#14243A]/[.08]"
        >
          <span className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-[#25D366] text-white">
              <WhatsAppMark />
            </span>
            <span>
              <span className="block text-sm font-bold text-[#14243A]">
                Bismi Support
              </span>
              <span className="block text-xs text-[#64748B]">Chat is minimized</span>
            </span>
          </span>
          <span className="text-xs font-bold text-[#25D366]">Open</span>
        </motion.button>
      ) : (
        <motion.aside
          key="widget"
          role="dialog"
          aria-label="Chat with Bismi Home Appliance Service on WhatsApp"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 18, scale: 0.97, transformOrigin: 'bottom right' }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduceMotion
              ? undefined
              : { opacity: 0, y: 14, scale: 0.97, transformOrigin: 'bottom right' }
          }
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
          className="absolute bottom-[calc(100%+12px)] right-0 flex max-h-[min(680px,calc(100dvh-120px))] w-[min(390px,calc(100vw-36px))] flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_24px_70px_rgba(16,29,50,.24)] ring-1 ring-[#14243A]/[.08]"
        >
          <header className="flex items-center justify-between gap-3 bg-[#14243A] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <BrandLogo compact />
              <div className="min-w-0 border-l border-white/15 pl-3">
                <p className="truncate text-sm font-bold">Bismi Support</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[.68rem] text-white/65">
                  <WhatsAppMark size={14} />
                  Continue in WhatsApp
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                aria-label="Minimize chat"
                onClick={onMinimize}
                className="grid size-9 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <Minus size={18} />
              </button>
              <button
                type="button"
                aria-label="Close chat"
                onClick={onClose}
                className="grid size-9 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto bg-[#F5F8F6] px-4 py-4">
            <p className="mb-3 text-center text-[.67rem] font-semibold text-[#64748B]">
              Bismi Home Appliance Service · Chennai, Tamil Nadu
            </p>
            <div className="max-w-[94%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[.78rem] leading-5 text-[#334155] shadow-sm">
              <p>Hello! Welcome to Bismi Home Appliance Service.</p>
              <p className="mt-2">
                We provide professional refrigerator, washing machine, oven and
                water heater repair services in Chennai.
              </p>
              <p className="mt-2">How can we help you today?</p>
            </div>
            <p className="mb-2 mt-4 text-[.68rem] font-bold uppercase tracking-[.12em] text-[#64748B]">
              Choose a service
            </p>
            <WhatsAppServiceOptions />
          </div>

          <form onSubmit={sendMessage} className="border-t border-[#14243A]/[.08] bg-white p-3">
            <label htmlFor="whatsapp-message" className="sr-only">
              Write a message
            </label>
            <div className="flex items-end gap-2">
              <textarea
                id="whatsapp-message"
                rows={2}
                maxLength={1000}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value)
                  if (validationMessage) setValidationMessage('')
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault()
                    event.currentTarget.form?.requestSubmit()
                  }
                }}
                aria-invalid={Boolean(validationMessage)}
                aria-describedby={validationMessage ? 'whatsapp-message-error' : undefined}
                placeholder="Write a message..."
                className="max-h-24 min-h-11 flex-1 resize-none rounded-2xl border border-[#14243A]/10 bg-[#F8FAFC] px-3 py-2.5 text-xs leading-5 text-[#14243A] outline-none placeholder:text-[#94A3B8] focus:border-[#25D366]"
              />
              <motion.button
                type="submit"
                disabled={!message.trim()}
                whileHover={reduceMotion || !message.trim() ? undefined : { scale: 1.05 }}
                whileTap={reduceMotion || !message.trim() ? undefined : { scale: 0.95 }}
                aria-label="Continue to WhatsApp"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_16px_rgba(37,211,102,.25)] transition-colors hover:bg-[#1fbe5b] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:shadow-none"
              >
                <Send size={17} />
              </motion.button>
            </div>
            {validationMessage && (
              <p
                id="whatsapp-message-error"
                role="alert"
                className="mt-1.5 px-2 text-xs font-semibold text-rose-600"
              >
                {validationMessage}
              </p>
            )}
            <p className="mt-2 text-center text-[.65rem] text-[#64748B]">
              Your message opens in WhatsApp for you to review and send.
            </p>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
