export const WHATSAPP_NUMBER = '919841953142'
export const WHATSAPP_DISPLAY_NUMBER = '+91 98419 53142'
export const CONTACT_PHONE = WHATSAPP_DISPLAY_NUMBER
export const CONTACT_EMAIL = 'contact@example.com'

export function isValidWhatsAppNumber(number: string): boolean {
  return /^\d{8,15}$/.test(number)
}
