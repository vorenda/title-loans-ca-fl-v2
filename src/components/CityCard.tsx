import Link from 'next/link'

interface CityCardProps {
  cityName: string
  stateCode: string
  stateSlug: string
  citySlug: string
  areaCode?: string
  population?: number
}

export function CityCard({
  cityName,
  stateCode,
  stateSlug,
  citySlug,
  areaCode,
  population,
}: CityCardProps) {
  const formatPopulation = (pop: number) => {
    if (pop >= 1000000) return `${(pop / 1000000).toFixed(1)}M`
    if (pop >= 1000) return `${(pop / 1000).toFixed(0)}K`
    return pop.toString()
  }

  return (
    <Link href={`/locations/${stateSlug}/${citySlug}`} className="city-card">
      <div className="city-card-content">
        <h3 className="city-card-name">
          {cityName}, {stateCode}
        </h3>
        <div className="city-card-meta">
          {areaCode && (
            <span className="city-card-area-code">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"/>
              </svg>
              ({areaCode})
            </span>
          )}
          {population && (
            <span className="city-card-population">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              {formatPopulation(population)}
            </span>
          )}
        </div>
      </div>
      <span className="city-card-arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="5" y1="12" x2="19" y2="12"/>
          <polyline points="12 5 19 12 12 19"/>
        </svg>
      </span>
    </Link>
  )
}

interface CityCardGridProps {
  cities: Array<{
    id: string
    city: string
    stateCode: string
    slug: string
    areaCode?: string
    population?: number
  }>
  stateSlug: string
}

export function CityCardGrid({ cities, stateSlug }: CityCardGridProps) {
  return (
    <div className="cities-grid">
      {cities.map((city) => (
        <CityCard
          key={city.id}
          cityName={city.city}
          stateCode={city.stateCode}
          stateSlug={stateSlug}
          citySlug={city.slug}
          areaCode={city.areaCode}
          population={city.population}
        />
      ))}
    </div>
  )
}

interface StateCardProps {
  stateName: string
  stateCode: string
  slug: string
  cityCount?: number
}

export function StateCard({ stateName, stateCode, slug, cityCount }: StateCardProps) {
  return (
    <Link href={`/locations/${slug}`} className="state-card">
      <div className="state-card-content">
        <h3 className="state-card-name">{stateName}</h3>
        <span className="state-card-code">{stateCode}</span>
        {cityCount !== undefined && cityCount > 0 && (
          <span className="state-card-cities">{cityCount} cities</span>
        )}
      </div>
      <span className="state-card-arrow">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </span>
    </Link>
  )
}

interface StateCardGridProps {
  states: Array<{
    id: string
    state: string
    stateCode: string
    slug: string
    cityCount?: number
  }>
}

export function StateCardGrid({ states }: StateCardGridProps) {
  return (
    <div className="states-grid">
      {states.map((state) => (
        <StateCard
          key={state.id}
          stateName={state.state}
          stateCode={state.stateCode}
          slug={state.slug}
          cityCount={state.cityCount}
        />
      ))}
    </div>
  )
}
