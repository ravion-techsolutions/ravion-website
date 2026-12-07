export const CONTACT = {
  phones: [
    { display: '+91 8129786948', tel: '+918129786948', wa: '918129786948' },
    { display: '+91 8606559112', tel: '+918606559112', wa: '918606559112' },
  ],
  defaultMessage: 'Hello Ravion Technologies, I would like to discuss a project.',
}

export function whatsappLink(number, message = CONTACT.defaultMessage) {
  const digits = String(number).replace(/[^\d]/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function telLink(number) {
  return `tel:${String(number).replace(/[^\d+]/g, '')}`
}
