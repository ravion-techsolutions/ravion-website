import { Globe, Smartphone, Workflow, ArrowUpRight } from 'lucide-react'
import Button from '../components/Button'
import { values } from '../data/site'

const visualRows = [
  { icon: Globe, title: 'Website', meta: 'Design & development', status: 'Live' },
  { icon: Smartphone, title: 'Mobile App', meta: 'Cross-device experience', status: 'Ready' },
  { icon: Workflow, title: 'Automation', meta: 'Smarter workflows', status: 'Active' },
]

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__content reveal">
          <span className="eyebrow">About Ravion</span>
          <h2 id="about-title" className="section-title">
            Your Digital <span className="text-gradient">Growth Partner.</span>
          </h2>
          <p className="section-sub">
            Ravion Technologies is a digital solutions company focused on helping businesses
            build their online presence and simplify their operations through modern technology.
            From professional websites to custom applications and business automation, we turn
            ideas into practical digital solutions.
          </p>

          <ul className="about__values">
            {values.map(({ icon: Icon, title, description }) => (
              <li key={title} className="value-item">
                <span className="value-item__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: '2rem' }}>
            <Button href="#process" variant="ghost" showArrow>
              See how we work
            </Button>
          </div>
        </div>

        <div className="about__visual reveal">
          <div className="about__visual-card">
            <div className="about__visual-head">
              <span>Solutions built around you</span>
            </div>

            <div className="about__visual-rows">
              {visualRows.map(({ icon: Icon, title, meta, status }) => (
                <div key={title} className="about__visual-row">
                  <span className="about__visual-row-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <strong>{title}</strong>
                    <small>{meta}</small>
                  </div>
                  <span className="about__visual-row-status">{status}</span>
                </div>
              ))}
            </div>

            <div style={{ position: 'relative', zIndex: 1, marginTop: '1.6rem' }}>
              <a href="#contact" className="btn btn--light btn--sm">
                Start a conversation
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
