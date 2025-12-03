import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="error-page">
      <div className="error-content">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-description">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <div className="error-actions">
          <Link href="/" className="btn btn-primary">
            Go to Homepage
          </Link>
          <Link href="/locations" className="btn btn-outline">
            Find Locations
          </Link>
        </div>
        <div className="error-links">
          <p>Looking for something specific?</p>
          <ul>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/apply">Apply Now</Link></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
