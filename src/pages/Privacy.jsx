import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CONTACT, telLink } from '../utils/whatsapp'

export default function Privacy() {
  return (
    <main id="main-content" className="legal">
      <div className="container">
        <div className="legal__inner">
          <Link to="/" className="legal__back">
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Link>

          <h1>Privacy Policy</h1>
          <p className="legal__updated">Last updated: January 2026</p>

          <p>
            Ravion Technologies respects your privacy. This policy explains what information we
            collect through this website and how it is used.
          </p>

          <h2>Information you provide</h2>
          <p>
            When you contact us by phone, WhatsApp, or the enquiry form, you may share your name,
            phone number, email address, and project details. We use this information only to
            respond to your enquiry and discuss your project.
          </p>

          <h2>How the contact form works</h2>
          <p>
            This is a static website with no backend database. The contact form does not store or
            transmit your data to a server. Instead, it composes a WhatsApp message on your device
            that you choose whether to send.
          </p>

          <h2>Cookies and analytics</h2>
          <p>
            This website does not use advertising cookies. Your theme preference (light or dark) is
            stored locally in your browser using localStorage. It never leaves your device.
          </p>

          <h2>Third-party links</h2>
          <p>
            Our website links to WhatsApp. When you use those links, WhatsApp&apos;s own privacy
            policy applies to that conversation.
          </p>

          <h2>Contact us</h2>
          <p>
            If you have questions about this policy, reach us at{' '}
            <a href={telLink(CONTACT.phones[0].tel)}>{CONTACT.phones[0].display}</a> or{' '}
            <a href={telLink(CONTACT.phones[1].tel)}>{CONTACT.phones[1].display}</a>.
          </p>
        </div>
      </div>
    </main>
  )
}
