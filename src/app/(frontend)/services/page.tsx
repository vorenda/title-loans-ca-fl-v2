import { Metadata } from 'next'
import Link from 'next/link'
import { getServices, getSettings } from '@/lib/payload'
import { ServiceCardGrid } from '@/components/ServiceCard'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore our title loan services. We offer car title loans, motorcycle title loans, RV title loans, and more. Fast approval, competitive rates.',
}

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getServices(),
    getSettings(),
  ])

  const siteName = settings?.siteName || 'Title Loans'

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <h1 className="hero-title">Our Title Loan Services</h1>
          <p className="hero-subtitle">
            We offer a variety of title loan options to meet your financial needs.
            All services are available at every {siteName} location.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <ServiceCardGrid services={services as any} />
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How Our Process Works</h2>
            <p className="section-subtitle">
              Getting a title loan is quick and easy with {siteName}.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Apply</h3>
              <p className="step-description">
                Fill out our simple application online or at any of our locations.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Get Approved</h3>
              <p className="step-description">
                We will review your application and vehicle to determine your loan amount.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Get Cash</h3>
              <p className="step-description">
                Once approved, receive your funds the same day. Keep driving your vehicle!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Get Started?</h2>
            <p>Apply now and get the cash you need today.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              <Link href="/locations" className="btn btn-outline btn-lg">
                Find a Location
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
