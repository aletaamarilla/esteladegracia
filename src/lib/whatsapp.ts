import type { SiteSettings } from './sanityTypes'

const DEFAULT_NUMBER = '34681915123'
const DEFAULT_MESSAGE = 'Hola! Me gustaría agendar una cita.'

export function getWhatsappUrl(settings: SiteSettings | null | undefined, message?: string): string {
  const number = settings?.contactInfo?.whatsappNumber || DEFAULT_NUMBER
  const text = message ?? settings?.contactInfo?.whatsappDefaultMessage ?? DEFAULT_MESSAGE
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
