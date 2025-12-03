import { Metadata } from 'next'
import Link from 'next/link'
import { getStatePages, getSettings, getCityPagesByState } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Locations',
  description: 'Find a title loan location near you. We serve customers across multiple states with fast approval and same-day funding.',
}

export default async function LocationsPage() {
  const [statePages, settings] = await Promise.all([
    getStatePages(),
    getSettings(),
  ])

  const siteName = settings?.siteName || 'Title Loans'

  // Get city counts for each state
  const statesWithCounts = await Promise.all(
    statePages.map(async (state: any) => {
      const cities = await getCityPagesByState(state.slug)
      return {
        ...state,
        cityCount: cities.length,
      }
    })
  )

  // Sort states alphabetically
  const sortedStates = statesWithCounts.sort((a: any, b: any) =>
    a.state.localeCompare(b.state)
  )

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <h1 className="hero-title">Find a {siteName} Location Near You</h1>
          <p className="hero-subtitle">
            We proudly serve customers across {statePages.length} states. Select your state below to find a location near you.
          </p>
        </div>
      </section>

      {/* States Grid */}
      <section className="section">
        <div className="container">
          <div className="states-grid states-grid-full">
            {sortedStates.map((state: any) => (
              <Link
                key={state.id}
                href={`/locations/${state.slug}`}
                className="state-card"
              >
                <div className="state-card-content">
                  <h2 className="state-card-name">{state.state}</h2>
                  <span className="state-card-code">{state.stateCode}</span>
                  {state.cityCount > 0 && (
                    <span className="state-card-cities">
                      {state.cityCount} {state.cityCount === 1 ? 'city' : 'cities'}
                    </span>
                  )}
                </div>
                <span className="state-card-arrow">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Visit a {siteName} Location?</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="benefit-title">Same-Day Funding</h3>
              <p className="benefit-description">
                Get approved and receive your cash the same day you visit.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                </svg>
              </div>
              <h3 className="benefit-title">Personal Service</h3>
              <p className="benefit-description">
                Work with friendly loan specialists who will guide you through the process.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3 className="benefit-title">Flexible Options</h3>
              <p className="benefit-description">
                Discuss your needs in person and find the loan option that works best for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Can&apos;t Find Your Location?</h2>
            <p>Apply online and we will help you find the nearest location or assist you remotely.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Online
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
