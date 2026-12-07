import { Check, MessageSquareHeart } from 'lucide-react'
import { whyChooseUs } from '../data/site'

export default function WhyChooseUs() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="container why__layout">
        <div className="why__intro reveal">
          <span className="eyebrow">Why Ravion</span>
          <h2 id="why-title" className="section-title">
            Why Businesses Choose <span className="text-gradient">Ravion Technologies.</span>
          </h2>
          <p className="section-sub">
            We combine thoughtful design with dependable engineering, and we keep the process
            simple and transparent from the first conversation to launch and beyond.
          </p>

          <div className="why__signature">
            <span className="why__signature-icon" aria-hidden="true">
              <MessageSquareHeart />
            </span>
            <div>
              <strong>Clear communication, every step</strong>
              <span>You always know what is happening and what comes next.</span>
            </div>
          </div>
        </div>

        <ul className="why__list reveal-stagger">
          {whyChooseUs.map(({ icon: Icon, title, description }) => (
            <li key={title} className="why-card">
              <span className="why-card__icon" aria-hidden="true">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <Check className="why-card__check" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
