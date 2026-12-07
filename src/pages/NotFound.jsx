import { Link } from 'react-router-dom'
import { ArrowLeft, Home as HomeIcon } from 'lucide-react'

export default function NotFound() {
  return (
    <main id="main-content" className="notfound">
      <div>
        <div className="notfound__code" aria-hidden="true">404</div>
        <h1>This page took a wrong turn.</h1>
        <p>
          The page you are looking for does not exist or may have moved. Let&apos;s get you back to
          where you need to be.
        </p>
        <div className="notfound__actions">
          <Link to="/" className="btn btn--primary">
            <HomeIcon aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link to="/#contact" className="btn btn--ghost">
            <ArrowLeft aria-hidden="true" />
            <span>Contact us</span>
          </Link>
        </div>
      </div>
    </main>
  )
}
