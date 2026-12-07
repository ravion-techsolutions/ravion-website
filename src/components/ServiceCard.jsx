import { ArrowRight } from 'lucide-react'

export default function ServiceCard({ icon: Icon, title, description }) {
  const handleSelect = () => {
    window.dispatchEvent(new CustomEvent('ravion:select-service', { detail: title }))
  }

  return (
    <article className="service-card">
      <span className="service-card__icon" aria-hidden="true">
        <Icon />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href="#contact" className="service-card__link" onClick={handleSelect}>
        Learn More
        <ArrowRight aria-hidden="true" />
        <span className="sr-only"> about {title}</span>
      </a>
    </article>
  )
}
