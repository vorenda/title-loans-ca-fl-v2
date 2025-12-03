import Link from 'next/link'

interface ServiceCardProps {
  name: string
  slug: string
  shortDescription?: string
  icon?: string
}

export function ServiceCard({ name, slug, shortDescription, icon }: ServiceCardProps) {
  return (
    <Link href={`/services/${slug}`} className="service-card">
      <div className="service-card-icon">
        {icon ? (
          <img src={icon} alt="" aria-hidden="true" />
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        )}
      </div>
      <h3 className="service-card-title">{name}</h3>
      {shortDescription && (
        <p className="service-card-description">{shortDescription}</p>
      )}
      <span className="service-card-link">
        Learn More
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </span>
    </Link>
  )
}

interface ServiceCardGridProps {
  services: Array<{
    id: string
    name: string
    slug: string
    shortDescription?: string
  }>
}

export function ServiceCardGrid({ services }: ServiceCardGridProps) {
  return (
    <div className="services-grid">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          name={service.name}
          slug={service.slug}
          shortDescription={service.shortDescription}
        />
      ))}
    </div>
  )
}
