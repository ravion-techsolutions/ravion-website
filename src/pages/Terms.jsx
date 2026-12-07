import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { CONTACT, telLink } from '../utils/whatsapp'

export default function Terms() {
  return (
    <main id="main-content" className="legal">
      <div className="container">
        <div className="legal__inner">
          <Link to="/" className="legal__back">
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Link>

          <h1>Terms and Conditions</h1>
          <p className="legal__updated">Last updated: January 2026</p>

          <p>
            These terms outline the general basis on which Ravion Technologies provides its
            services and operates this website.
          </p>

          <h2>Use of this website</h2>
          <p>
            This website is provided for general information about our services. You agree to use
            it lawfully and not to misuse its content or functionality.
          </p>

          <h2>Project engagements</h2>
          <p>
            Enquiring through this website does not create a contract. Each project is discussed
            individually, and its scope, timeline, pricing, and deliverables are agreed separately
            before work begins.
          </p>

          <h2>Intellectual property</h2>
          <p>
            The design and content of this website belong to Ravion Technologies unless otherwise
            stated. Ownership of project deliverables is defined in the relevant project agreement.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            We aim to keep information on this website accurate and up to date, but we do not
            warrant that it is complete or error-free. We are not liable for decisions made solely
            on the basis of this website&apos;s content.
          </p>

          <h2>Contact</h2>
          <p>
            For any questions about these terms, contact us at{' '}
            <a href={telLink(CONTACT.phones[0].tel)}>{CONTACT.phones[0].display}</a> or{' '}
            <a href={telLink(CONTACT.phones[1].tel)}>{CONTACT.phones[1].display}</a>.
          </p>
        </div>
      </div>
    </main>
  )
}
