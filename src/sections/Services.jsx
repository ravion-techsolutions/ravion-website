import ServiceCard from '../components/ServiceCard'
import { services } from '../data/site'
import { ArrowUpRight } from 'lucide-react'

export default function Services() {
  return (
    <section id="services" className="section section--subtle" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow eyebrow--center">What we do</span>
          <h2 id="services-title" className="section-title">
            Solutions Designed for <span className="text-gradient">Your Business.</span>
          </h2>
          <p className="section-sub">
            Practical, modern, and affordable technology services built to help your business
            establish a strong digital presence and operate more efficiently.
          </p>
        </div>

        <div className="services__grid reveal-stagger">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <div className="section-head--center" style={{ marginTop: '3rem' }}>
          <a href="#contact" className="btn btn--primary">
            Discuss your project
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
