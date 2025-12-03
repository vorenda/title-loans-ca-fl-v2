import { Metadata } from 'next'
import Link from 'next/link'
import { getSettings, getStatePages } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { TrustSignals } from '@/components/TrustBadges'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our title loan company. We have been helping customers get fast cash with competitive rates for over 15 years.',
}

export default async function AboutPage() {
  const [settings, statePages] = await Promise.all([
    getSettings(),
    getStatePages(),
  ])

  const siteName = settings?.siteName || 'Title Loans'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <h1 className="hero-title">About {siteName}</h1>
          <p className="hero-subtitle">
            Helping customers get the cash they need, when they need it most.
          </p>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="section">
        <div className="container">
          <TrustSignals />
        </div>
      </section>

      {/* Our Story */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <div className="content-block">
            <h2>Our Story</h2>
            <p>
              For over 15 years, {siteName} has been helping customers across the country
              get access to fast, reliable title loans. We understand that life can throw
              unexpected challenges your way, and sometimes you need cash quickly to handle
              emergencies, pay bills, or take care of your family.
            </p>
            <p>
              That&apos;s why we&apos;ve built a company focused on making the title loan process
              as simple, fast, and transparent as possible. We believe everyone deserves
              access to fair financial services, regardless of their credit history.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Transparency</h3>
              <p className="benefit-description">
                No hidden fees or surprises. We clearly explain all terms and conditions before you sign.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                </svg>
              </div>
              <h3 className="benefit-title">Respect</h3>
              <p className="benefit-description">
                We treat every customer with dignity and respect, understanding that financial needs vary.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="benefit-title">Speed</h3>
              <p className="benefit-description">
                We know time matters. Our streamlined process gets you cash as quickly as possible.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3 className="benefit-title">Fairness</h3>
              <p className="benefit-description">
                Competitive rates and flexible terms designed to work with your budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Reach */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <div className="content-block text-center">
            <h2>Serving Customers Nationwide</h2>
            <p>
              With locations across {statePages.length} states, we&apos;re proud to serve
              communities throughout the country. Our local teams understand the unique
              needs of each community we serve.
            </p>
            <Link href="/locations" className="btn btn-secondary">
              Find a Location
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Get Started?</h2>
            <p>Apply now and experience the {siteName} difference.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              <Link href="/contact" className="btn btn-outline btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
