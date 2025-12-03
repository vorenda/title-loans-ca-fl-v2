import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStatePages,
  getStatePageBySlug,
  getCityPagesByState,
  getServices,
  getSettings,
  getLocationsByState,
} from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ServiceCardGrid } from '@/components/ServiceCard'
import { ComplianceDisclaimer } from '@/components/ComplianceDisclaimer'
import { LeadForm } from '@/components/LeadForm'

interface Props {
  params: Promise<{ state: string }>
}

export async function generateStaticParams() {
  const statePages = await getStatePages()
  return statePages.map((state: any) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  const statePage = await getStatePageBySlug(state)

  if (!statePage) {
    return {
      title: 'State Not Found',
    }
  }

  return {
    title: statePage.metaTitle || `Title Loans in ${statePage.state}`,
    description:
      statePage.metaDescription ||
      `Find title loans in ${statePage.state}. Fast approval, competitive rates, and multiple locations across ${statePage.state}.`,
  }
}

export default async function StatePage({ params }: Props) {
  const { state } = await params
  const [statePage, cityPages, services, settings, locations] = await Promise.all([
    getStatePageBySlug(state),
    getCityPagesByState(state),
    getServices(),
    getSettings(),
    getLocationsByState(state.toUpperCase()),
  ])

  if (!statePage) {
    notFound()
  }

  const siteName = settings?.siteName || 'Title Loans'

  // Sort cities alphabetically
  const sortedCities = [...cityPages].sort((a: any, b: any) => {
    const cityA = a.location?.city || a.title || ''
    const cityB = b.location?.city || b.title || ''
    return cityA.localeCompare(cityB)
  })

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
          { label: statePage.state, href: `/locations/${statePage.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-state">
        <div className="container">
          <h1 className="hero-title">
            {statePage.heroTitle || `Title Loans in ${statePage.state}`}
          </h1>
          <p className="hero-subtitle">
            {statePage.heroDescription ||
              `Serving ${cityPages.length} cities across ${statePage.state} with fast, reliable title loan services.`}
          </p>
          <div className="hero-cta">
            <Link href="/apply" className="btn btn-primary btn-lg">
              Apply Now
            </Link>
            <a href="#cities" className="btn btn-outline btn-lg">
              Find Your City
            </a>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services in {statePage.state}</h2>
            <p className="section-subtitle">
              All services are available at every {statePage.state} location.
            </p>
          </div>
          <ServiceCardGrid services={services as any} />
        </div>
      </section>

      {/* State Compliance (YMYL) */}
      {(statePage.complianceInfo ||
        statePage.maxLoanAmount ||
        statePage.maxAPR ||
        statePage.regulatoryBody) && (
        <section className="section section-alt">
          <div className="container container-narrow">
            <ComplianceDisclaimer
              stateName={statePage.state}
              stateCode={statePage.stateCode}
              maxLoanAmount={statePage.maxLoanAmount}
              maxAPR={statePage.maxAPR}
              regulatoryBody={statePage.regulatoryBody}
              regulatoryContact={statePage.regulatoryContact}
              complianceInfo={statePage.complianceInfo}
              disclaimers={statePage.disclaimers}
            />
          </div>
        </section>
      )}

      {/* Cities Grid */}
      <section className="section" id="cities">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Cities We Serve in {statePage.state}</h2>
            <p className="section-subtitle">
              Select your city to learn more about our local services and get directions.
            </p>
          </div>

          {sortedCities.length > 0 ? (
            <div className="cities-grid cities-grid-full">
              {sortedCities.map((cityPage: any) => {
                const cityName = cityPage.location?.city || cityPage.title?.replace(/Title Loans in /i, '').replace(/, [A-Z]{2}$/i, '')
                return (
                  <Link
                    key={cityPage.id}
                    href={`/locations/${statePage.slug}/${cityPage.slug}`}
                    className="city-card"
                  >
                    <div className="city-card-content">
                      <h3 className="city-card-name">
                        {cityName}, {statePage.stateCode}
                      </h3>
                      {cityPage.location?.areaCode && (
                        <span className="city-card-area-code">
                          ({cityPage.location.areaCode})
                        </span>
                      )}
                    </div>
                    <span className="city-card-arrow">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </span>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="empty-state">
              <p>No city pages available yet. Check back soon or apply online.</p>
              <Link href="/apply" className="btn btn-primary">
                Apply Online
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Lead Form */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <div className="section-header">
            <h2 className="section-title">Apply for a Title Loan in {statePage.state}</h2>
            <p className="section-subtitle">
              Fill out our quick application to get started.
            </p>
          </div>
          <LeadForm state={statePage.state} source={`state-${statePage.slug}`} />
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Get Started in {statePage.state}?</h2>
            <p>Apply now and get the cash you need today.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              {settings?.primaryPhone && (
                <a
                  href={`tel:${settings.primaryPhone.replace(/\D/g, '')}`}
                  className="btn btn-outline btn-lg"
                >
                  Call {settings.primaryPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
