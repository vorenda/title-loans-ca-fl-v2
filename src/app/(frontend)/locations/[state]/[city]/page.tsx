import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStatePages,
  getStatePageBySlug,
  getCityPageBySlug,
  getCityPagesByState,
  getServices,
  getSettings,
} from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LocalProof, NAPSection } from '@/components/LocalProof'
import { InlineDisclaimer } from '@/components/ComplianceDisclaimer'
import { ServiceCardGrid } from '@/components/ServiceCard'
import { FAQ } from '@/components/FAQ'
import { LeadForm } from '@/components/LeadForm'

interface Props {
  params: Promise<{ state: string; city: string }>
}

export async function generateStaticParams() {
  const statePages = await getStatePages()
  const params: { state: string; city: string }[] = []

  for (const statePage of statePages) {
    const cityPages = await getCityPagesByState(statePage.slug)
    for (const cityPage of cityPages) {
      params.push({
        state: statePage.slug,
        city: cityPage.slug,
      })
    }
  }

  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city } = await params
  const cityPage = await getCityPageBySlug(city)

  if (!cityPage) {
    return {
      title: 'City Not Found',
    }
  }

  const location = cityPage.location as any
  const cityName = location?.city || cityPage.title?.replace(/Title Loans in /i, '').replace(/, [A-Z]{2}$/i, '')

  return {
    title: cityPage.metaTitle || `Title Loans in ${cityName}`,
    description:
      cityPage.metaDescription ||
      `Get fast title loans in ${cityName}. Apply online or visit our location. Quick approval, same-day funding.`,
  }
}

export default async function CityPage({ params }: Props) {
  const { state, city } = await params
  const [cityPage, statePage, allCityPages, services, settings] = await Promise.all([
    getCityPageBySlug(city),
    getStatePageBySlug(state),
    getCityPagesByState(state),
    getServices(),
    getSettings(),
  ])

  if (!cityPage || !statePage) {
    notFound()
  }

  const siteName = settings?.siteName || 'Title Loans'
  const location = cityPage.location as any
  const cityName = location?.city || cityPage.title?.replace(/Title Loans in /i, '').replace(/, [A-Z]{2}$/i, '')

  // Get nearby cities (same state, exclude current)
  const nearbyCities = allCityPages
    .filter((c: any) => c.slug !== city)
    .slice(0, 4)

  // Extract rich text content
  const extractText = (richText: any): string => {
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

  // Phone number - use local phone from city page or location
  const localPhone = cityPage.phoneNumber || location?.phone || settings?.primaryPhone

  // Build full address
  const fullAddress = location
    ? `${location.address || ''}, ${cityName}, ${statePage.stateCode} ${location.zip || ''}`
    : ''

  // Extract arrays from location data
  const landmarks = location?.landmarks?.map((l: any) => l.name || l) || []
  const highways = location?.majorHighways?.map((h: any) => h.name || h) || []

  // Extract local facts text from RichText
  const localFactsText = extractText(location?.localFacts)

  // Schema markup for local business
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `${siteName} ${cityName}`,
    image: location?.image?.url,
    '@id': `https://example.com/locations/${state}/${city}`,
    url: `https://example.com/locations/${state}/${city}`,
    telephone: localPhone,
    priceRange: '$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: location?.address,
      addressLocality: cityName,
      addressRegion: statePage.stateCode,
      postalCode: location?.zip,
      addressCountry: 'US',
    },
    geo: location?.latitude && location?.longitude ? {
      '@type': 'GeoCoordinates',
      latitude: location.latitude,
      longitude: location.longitude,
    } : undefined,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: siteName,
      url: 'https://example.com',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Locations', href: '/locations' },
          { label: statePage.state, href: `/locations/${statePage.slug}` },
          { label: cityName, href: `/locations/${statePage.slug}/${cityPage.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-city">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              {cityPage.heroHeadline || `Fast Title Loans in ${cityName}, ${statePage.stateCode}`}
            </h1>
            <p className="hero-subtitle">
              {cityPage.heroSubheadline ||
                `Get cash quickly at our ${cityName} location. Same-day approval and funding available.`}
            </p>
            <div className="hero-cta">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              {localPhone && (
                <a
                  href={`tel:${localPhone.replace(/\D/g, '')}`}
                  className="btn btn-outline btn-lg"
                >
                  Call {localPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Local Proof Section (Anti-Doorway) */}
      <section className="section">
        <div className="container">
          <LocalProof
            cityName={cityName}
            stateName={statePage.state}
            address={fullAddress}
            landmarks={landmarks}
            majorHighways={highways}
            localFacts={localFactsText}
            areaCode={location?.areaCode}
            phoneNumber={localPhone}
          />
        </div>
      </section>

      {/* Main Content */}
      {cityPage.mainContent && (
        <section className="section section-alt">
          <div className="container container-narrow">
            <div className="content-block">
              <p>{extractText(cityPage.mainContent)}</p>
            </div>
          </div>
        </section>
      )}

      {/* Services (Links UP to Pillar Pages) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Services Available in {cityName}</h2>
            <p className="section-subtitle">
              All of our title loan services are available at our {cityName} location.
            </p>
          </div>
          <ServiceCardGrid services={services as any} />
        </div>
      </section>

      {/* State Compliance Inline */}
      {(statePage.maxLoanAmount || statePage.maxAPR) && (
        <section className="section section-alt">
          <div className="container container-narrow">
            <InlineDisclaimer
              stateName={statePage.state}
              stateCode={statePage.stateCode}
              maxLoanAmount={statePage.maxLoanAmount}
              maxAPR={statePage.maxAPR}
            />
          </div>
        </section>
      )}

      {/* Lead Form */}
      <section className="section">
        <div className="container container-narrow">
          <div className="section-header">
            <h2 className="section-title">Apply for a Title Loan in {cityName}</h2>
            <p className="section-subtitle">
              Get started with our quick and easy application.
            </p>
          </div>
          <LeadForm
            city={cityName}
            state={statePage.state}
            source={`city-${cityPage.slug}`}
          />
        </div>
      </section>

      {/* FAQs */}
      {cityPage.faqs && cityPage.faqs.length > 0 && (
        <section className="section section-alt">
          <div className="container container-narrow">
            <FAQ
              faqs={cityPage.faqs}
              title={`${cityName} Title Loan FAQ`}
            />
          </div>
        </section>
      )}

      {/* Nearby Cities (Neural Mesh) */}
      {nearbyCities.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Also Serving Nearby Cities</h2>
              <p className="section-subtitle">
                Can&apos;t make it to our {cityName} location? We also serve these nearby {statePage.state} cities.
              </p>
            </div>
            <div className="nearby-cities-grid">
              {nearbyCities.map((nearby: any) => {
                const nearbyName = nearby.location?.city || nearby.title?.replace(/Title Loans in /i, '').replace(/, [A-Z]{2}$/i, '')
                return (
                  <Link
                    key={nearby.id}
                    href={`/locations/${statePage.slug}/${nearby.slug}`}
                    className="nearby-city-card"
                  >
                    <span className="nearby-city-name">{nearbyName}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                      <polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* NAP Section */}
      <section className="section section-alt">
        <div className="container container-narrow">
          <NAPSection
            businessName={siteName}
            cityName={cityName}
            stateName={statePage.state}
            stateCode={statePage.stateCode}
            address={location?.address}
            phoneNumber={localPhone}
            hours={settings?.businessHours}
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Get Cash in {cityName}?</h2>
            <p>Apply now or call us to get started. Same-day funding available.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              {localPhone && (
                <a
                  href={`tel:${localPhone.replace(/\D/g, '')}`}
                  className="btn btn-outline btn-lg"
                >
                  Call {localPhone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="mobile-sticky-cta">
        <Link href="/apply" className="btn btn-primary">
          Apply Now
        </Link>
        {localPhone && (
          <a href={`tel:${localPhone.replace(/\D/g, '')}`} className="btn btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Call
          </a>
        )}
      </div>
    </>
  )
}
