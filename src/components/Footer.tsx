import Link from 'next/link'

interface Service {
  id: string
  name: string
  slug: string
  shortDescription?: string | null
}

interface State {
  id: string
  state: string
  stateCode: string
  slug: string
}

interface FooterProps {
  services: Service[]
  states: State[]
  siteName: string
  primaryPhone?: string | null
  primaryEmail?: string | null
  address?: {
    street?: string | null
    city?: string | null
    state?: string | null
    zip?: string | null
  } | null
  footerDisclaimer?: any
  businessHours?: string | null
}

export function Footer({
  services,
  states,
  siteName,
  primaryPhone,
  primaryEmail,
  address,
  footerDisclaimer,
  businessHours,
}: FooterProps) {
  const currentYear = new Date().getFullYear()

  // Extract text from rich text disclaimer
  const getDisclaimerText = (richText: any): string => {
    if (!richText) return ''
    if (typeof richText === 'string') return richText
    if (richText.root?.children) {
      return richText.root.children
        .map((node: any) => {
          if (node.children) {
            return node.children.map((child: any) => child.text || '').join('')
          }
          return node.text || ''
        })
        .join(' ')
    }
    return ''
  }

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section">
              <h3 className="footer-logo">{siteName}</h3>
              <p className="footer-tagline">
                Fast, reliable title loans when you need cash quickly. We serve customers across
                multiple states with transparent terms and excellent service.
              </p>
              {primaryPhone && (
                <a href={`tel:${primaryPhone.replace(/\D/g, '')}`} className="footer-phone">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  {primaryPhone}
                </a>
              )}
              {businessHours && (
                <p className="footer-hours">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {businessHours}
                </p>
              )}
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4 className="footer-heading">Our Services</h4>
              <ul className="footer-links">
                {services.slice(0, 6).map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </li>
                ))}
                {services.length > 6 && (
                  <li>
                    <Link href="/services" className="view-all-link">
                      View All Services
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            {/* Locations */}
            <div className="footer-section">
              <h4 className="footer-heading">Locations</h4>
              <ul className="footer-links footer-links-grid">
                {states.slice(0, 8).map((state) => (
                  <li key={state.id}>
                    <Link href={`/locations/${state.slug}`}>{state.state}</Link>
                  </li>
                ))}
              </ul>
              {states.length > 8 && (
                <Link href="/locations" className="view-all-link">
                  View All {states.length} States
                </Link>
              )}
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/apply">Apply Now</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms of Service</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      {footerDisclaimer && (
        <div className="footer-disclaimer">
          <div className="container">
            <p>{getDisclaimerText(footerDisclaimer)}</p>
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              &copy; {currentYear} {siteName}. All rights reserved.
            </p>
            <div className="footer-legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/sitemap.xml">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
