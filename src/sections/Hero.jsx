import {
  ShieldCheck,
  Zap,
  Smartphone,
  CheckCircle2,
  AppWindow,
  ArrowUpRight,
  Megaphone,
  Home,
  Search,
  Heart,
  User,
} from 'lucide-react'
import Button from '../components/Button'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__aurora" aria-hidden="true">
        <span className="hero__aurora-blob hero__aurora-blob--one" />
        <span className="hero__aurora-blob hero__aurora-blob--two" />
      </div>
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true">
              <Zap />
            </span>
            Modern technology, built for real business
          </span>

          <h1 id="hero-title" className="hero__title">
            Technology That Helps Your Business{' '}
            <span className="text-gradient">Grow.</span>
          </h1>

          <p className="hero__text">
            We build modern websites, applications, and digital solutions that help businesses
            work smarter, connect better, and grow faster.
          </p>

          <div className="hero__actions">
            <Button href="#contact" variant="primary" showArrow>
              Let&apos;s Discuss Your Project
            </Button>
            <Button href="#services" variant="ghost">
              Explore Our Services
            </Button>
          </div>

          <ul className="hero__trust">
            <li className="hero__trust-item">
              <CheckCircle2 aria-hidden="true" />
              Business-focused solutions
            </li>
            <li className="hero__trust-item">
              <ShieldCheck aria-hidden="true" />
              Reliable, ongoing support
            </li>
            <li className="hero__trust-item">
              <Smartphone aria-hidden="true" />
              Mobile-first by default
            </li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__glow" />
          <div className="hero__halo" />
          <span className="hero__spark hero__spark--one" />
          <span className="hero__spark hero__spark--two" />
          <span className="hero__spark hero__spark--three" />

          <div className="hero__float hero__float--tl">
            <span className="hero__float-icon">
              <CheckCircle2 />
            </span>
            <span>
              <strong>Product live</strong>
              <small>v1.0 shipped</small>
            </span>
          </div>

          <div className="hero__float hero__float--br">
            <span className="hero__float-icon">
              <Megaphone />
            </span>
            <span>
              <strong>Campaign live</strong>
              <small>Reach 48k</small>
            </span>
          </div>

          <div className="hero__phone">
            <div className="hero__phone-screen">
              <div className="hero__appbar">
                <span className="hero__app-logo">
                  <AppWindow />
                </span>
                <span className="hero__app-name">ravion.app</span>
                <span className="hero__app-menu">
                  <i />
                  <i />
                  <i />
                </span>
              </div>

              <div className="hero__app-hero">
                <span className="hero__app-tag">Digital product</span>
                <strong>Launch faster.</strong>
                <span className="hero__app-cta">
                  Get started <ArrowUpRight />
                </span>
              </div>

              <div className="hero__app-list">
                <div className="hero__app-item">
                  <span className="hero__app-thumb" />
                  <span className="hero__app-lines">
                    <i />
                    <i />
                  </span>
                  <span className="hero__app-status">Live</span>
                </div>
                <div className="hero__app-item">
                  <span className="hero__app-thumb" />
                  <span className="hero__app-lines">
                    <i />
                    <i />
                  </span>
                  <span className="hero__app-status hero__app-status--new">New</span>
                </div>
              </div>

              <div className="hero__app-nav">
                <Home />
                <Search />
                <Heart />
                <User />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
