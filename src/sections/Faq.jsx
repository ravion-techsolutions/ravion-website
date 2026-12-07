import { Phone } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import FAQ from '../components/FAQ'
import { faqs } from '../data/site'
import { CONTACT, telLink, whatsappLink } from '../utils/whatsapp'

export default function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container faq__layout">
        <div className="faq__aside reveal">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="section-title">
            Questions, <span className="text-gradient">Answered.</span>
          </h2>
          <p className="section-sub">
            A few things people usually ask before starting a project. If your question is not
            here, just reach out — we are happy to help.
          </p>

          <div className="faq__contact">
            <h3>Still have a question?</h3>
            <p>Talk to us directly and we will point you in the right direction.</p>
            <div className="faq__contact-links">
              <a
                href={whatsappLink(CONTACT.phones[0].wa)}
                className="btn-wa"
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp us
              </a>
              <a href={telLink(CONTACT.phones[0].tel)} className="btn-wa btn-wa--outline">
                <Phone aria-hidden="true" />
                {CONTACT.phones[0].display}
              </a>
            </div>
          </div>
        </div>

        <div className="reveal">
          <FAQ items={faqs} />
        </div>
      </div>
    </section>
  )
}
