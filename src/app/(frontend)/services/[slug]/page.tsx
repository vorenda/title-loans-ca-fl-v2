import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServices, getServiceBySlug, getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FAQ } from '@/components/FAQ'
import { LeadForm } from '@/components/LeadForm'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service: any) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: service.metaTitle || service.name,
    description: service.metaDescription || service.shortDescription,
  }
}

export default async function ServicePillarPage({ params }: Props) {
  const { slug } = await params
  const [service, services, settings] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSettings(),
  ])

  if (!service) {
    notFound()
  }

  const siteName = settings?.siteName || 'Title Loans'

  // Get related services (exclude current)
  const relatedServices = services.filter((s: any) => s.slug !== slug).slice(0, 3)

  // Extract text from rich text content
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

  // Format loan amounts
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">{service.name}</h1>
            {service.shortDescription && (
              <p className="hero-subtitle">{service.shortDescription}</p>
            )}
            <div className="hero-cta">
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

      {/* Main Content */}
      <section className="section">
        <div className="container">
          <div className="service-content-grid">
            <div className="service-main">
              {/* Description */}
              {service.longDescription && (
                <div className="service-description">
                  <h2>What is {service.name}?</h2>
                  <p>{extractText(service.longDescription)}</p>
                </div>
              )}

              {/* Loan Details */}
              {(service.loanAmountMin || service.loanAmountMax || service.termMin || service.termMax) && (
                <div className="service-details">
                  <h2>Loan Details</h2>
                  <div className="details-grid">
                    {(service.loanAmountMin || service.loanAmountMax) && (
                      <div className="detail-item">
                        <span className="detail-label">Loan Amount</span>
                        <span className="detail-value">
                          {service.loanAmountMin && service.loanAmountMax
                            ? `${formatCurrency(service.loanAmountMin)} - ${formatCurrency(service.loanAmountMax)}`
                            : service.loanAmountMin
                            ? `From ${formatCurrency(service.loanAmountMin)}`
                            : service.loanAmountMax
                            ? `Up to ${formatCurrency(service.loanAmountMax)}`
                            : ''}
                        </span>
                      </div>
                    )}
                    {(service.termMin || service.termMax) && (
                      <div className="detail-item">
                        <span className="detail-label">Loan Term</span>
                        <span className="detail-value">
                          {service.termMin && service.termMax
                            ? `${service.termMin} - ${service.termMax} months`
                            : service.termMin
                            ? `From ${service.termMin} months`
                            : `Up to ${service.termMax} months`}
                        </span>
                      </div>
                    )}
                    {(service.aprMin || service.aprMax) && (
                      <div className="detail-item">
                        <span className="detail-label">APR Range</span>
                        <span className="detail-value">
                          {service.aprMin && service.aprMax
                            ? `${service.aprMin}% - ${service.aprMax}%`
                            : service.aprMin
                            ? `From ${service.aprMin}%`
                            : `Up to ${service.aprMax}%`}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Benefits */}
              {service.benefits && service.benefits.length > 0 && (
                <div className="service-benefits">
                  <h2>Benefits of {service.name}</h2>
                  <ul className="benefits-list">
                    {service.benefits.map((benefit: any, index: number) => (
                      <li key={index}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {benefit.benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Eligibility */}
              {service.eligibility && service.eligibility.length > 0 && (
                <div className="service-eligibility">
                  <h2>Eligibility Requirements</h2>
                  <ul className="eligibility-list">
                    {service.eligibility.map((item: any, index: number) => (
                      <li key={index}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <line x1="12" y1="8" x2="12" y2="12"/>
                          <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                        {item.requirement}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Required Documents */}
              {service.requiredDocuments && service.requiredDocuments.length > 0 && (
                <div className="service-documents">
                  <h2>Required Documents</h2>
                  <ul className="documents-list">
                    {service.requiredDocuments.map((doc: any, index: number) => (
                      <li key={index}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                          <polyline points="14 2 14 8 20 8"/>
                          <line x1="16" y1="13" x2="8" y2="13"/>
                          <line x1="16" y1="17" x2="8" y2="17"/>
                          <polyline points="10 9 9 9 8 9"/>
                        </svg>
                        {doc.document}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="service-faqs">
                  <FAQ
                    faqs={service.faqs}
                    title={`${service.name} FAQ`}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="service-sidebar">
              <div className="sidebar-form">
                <LeadForm source={`service-${service.slug}`} variant="compact" />
              </div>

              {/* Related Services */}
              {relatedServices.length > 0 && (
                <div className="related-services">
                  <h3>Related Services</h3>
                  <ul>
                    {relatedServices.map((related: any) => (
                      <li key={related.id}>
                        <Link href={`/services/${related.slug}`}>
                          {related.name}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6"/>
                          </svg>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Find Location CTA */}
              <div className="sidebar-cta">
                <h3>Find a Location</h3>
                <p>Visit one of our locations to apply in person and get same-day funding.</p>
                <Link href="/locations" className="btn btn-secondary btn-block">
                  View All Locations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Apply for {service.name}?</h2>
            <p>Get started today and receive your funds quickly.</p>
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
