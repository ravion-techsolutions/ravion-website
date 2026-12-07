import WhatsAppIcon from './WhatsAppIcon'
import { CONTACT, whatsappLink } from '../utils/whatsapp'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(CONTACT.phones[0].wa)}
      className="float-wa"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ravion Technologies on WhatsApp"
    >
      <span className="float-wa__pulse" aria-hidden="true" />
      <WhatsAppIcon />
      <span className="float-wa__tooltip">Chat with us</span>
    </a>
  )
}
