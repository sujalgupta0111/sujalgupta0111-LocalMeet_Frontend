import Button from '@/components/mycomponents/ui/Button'
import { benefits, features, metrics } from '@/constants/pagecostants'

export default function HomePage() {
  return (
    <main id="home" className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Enterprise-ready frontend foundation</p>
          <h1>Build ambitious products with a scalable React system.</h1>
          <p className="hero-text">
            This structure is designed for teams that want clarity, maintainability, and room to grow.
          </p>
          <div className="hero-actions">
            <Button href="#platform">Explore platform</Button>
            <Button as="a" variant="secondary" href="#about">
              See the approach
            </Button>
          </div>
        </div>

        <div className="hero-card" aria-label="Business highlights">
          <h2>Why this setup stands out</h2>
          <ul>
            {metrics.map((metric) => (
              <li key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="platform" className="content-section">
        <h2>Core pillars</h2>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="solutions" className="content-section split-section">
        <div>
          <p className="eyebrow">Operational excellence</p>
          <h2>Designed for teamwork and long-term growth.</h2>
          <p>
            Organizing the app into clear layers makes it easier to maintain, test, and expand as requirements evolve.
          </p>
        </div>
        <div className="insight-list">
          {benefits.map((benefit) => (
            <div key={benefit} className="insight-item">
              {benefit}
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="content-section">
        <h2>Ready for production conversations</h2>
        <p>
          This starter now reflects an industry-style structure with modular components, shared content, and a polished base UI.
        </p>
      </section>
    </main>
  )
}
