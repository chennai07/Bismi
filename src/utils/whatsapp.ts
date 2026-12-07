import { isValidWhatsAppNumber, WHATSAPP_NUMBER } from '../config/contact'

export { isValidWhatsAppNumber }

export function createWhatsAppUrl(message?: string): string {
  if (!isValidWhatsAppNumber(WHATSAPP_NUMBER)) {
    throw new Error('Bismi WhatsApp number must be a valid international number.')
  }

  const baseUrl = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl
}

export function openWhatsAppInNewTab(message: string): void {
  window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
}
