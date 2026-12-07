import { technologies } from '../data/site'

export default function Technologies() {
  return (
    <section id="technologies" className="section tech" aria-labelledby="tech-title">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow eyebrow--center">Our stack</span>
          <h2 id="tech-title" className="section-title">
            Built With <span className="text-gradient">Modern Technologies.</span>
          </h2>
          <p className="section-sub">
            We choose reliable, well-supported tools that keep your product fast, secure, and easy
            to maintain.
          </p>
        </div>

        <div className="tech__grid reveal-stagger">
          {technologies.map(({ name, icon: Icon }) => (
            <div key={name} className="tech-item">
              <span className="tech-item__icon" aria-hidden="true">
                <Icon />
              </span>
              <span>{name}</span>
            </div>
          ))}
        </div>

        <p className="tech__caption">
          Selected based on what each project genuinely needs — never for the sake of complexity.
        </p>
      </div>
    </section>
  )
}
