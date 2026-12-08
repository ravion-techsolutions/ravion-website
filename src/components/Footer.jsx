import { Link } from 'react-router-dom'
import { Phone, ArrowUpRight } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { CONTACT, telLink, whatsappLink } from '../utils/whatsapp'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const serviceLinks = [
  'Website Development',
  'E-commerce Development',
  'Mobile Applications',
  'Custom Software',
  'Business Automation',
  'UI/UX Design',
  'Digital Marketing',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link to="/#home" className="brand" aria-label="Ravion Technologies — home">
              <img src="/logo.png" alt="" className="brand__logo" aria-hidden="true" />
              <span className="brand__text">
                Ravion
                <small>Technologies</small>
              </span>
            </Link>
            <p className="footer__about">
              Helping businesses move forward with modern websites, applications, and digital
              solutions.
            </p>
            <div className="footer__social">
              <a
                href={whatsappLink(CONTACT.phones[0].wa)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
              <a href={telLink(CONTACT.phones[0].tel)} aria-label="Call Ravion Technologies">
                <Phone aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={`/${link.href}`}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            <ul>
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link to="/#services">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              {CONTACT.phones.map((phone) => (
                <li key={phone.tel} className="footer__contact-item">
                  <Phone aria-hidden="true" />
                  <a href={telLink(phone.tel)}>{phone.display}</a>
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink(CONTACT.phones[0].wa)}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__wa"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
              <ArrowUpRight aria-hidden="true" style={{ width: 14, height: 14 }} />
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Ravion Technologies. All rights reserved.</p>
          <div className="footer__legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
