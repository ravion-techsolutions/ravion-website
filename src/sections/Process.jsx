import { processSteps } from '../data/site'

export default function Process() {
  return (
    <section id="process" className="section section--subtle" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head section-head--center reveal">
          <span className="eyebrow eyebrow--center">How we work</span>
          <h2 id="process-title" className="section-title">
            From Idea to <span className="text-gradient">Implementation.</span>
          </h2>
          <p className="section-sub">
            A clear, five-step process that keeps your project focused, predictable, and aligned
            with your business goals.
          </p>
        </div>

        <ol className="process__track reveal-stagger">
          {processSteps.map(({ number, icon: Icon, title, description, tag }) => (
            <li key={number} className="process-step">
              <span className="process-step__marker" aria-hidden="true">
                {number}
              </span>

              <div className="process-step__body">
                <span className="process-step__icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="process-step__tag">{tag}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
