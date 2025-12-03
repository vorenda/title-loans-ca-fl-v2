interface TrustBadge {
  name: string
  image?: {
    url: string
    alt?: string
  } | number | null
  imageUrl?: string | null
}

interface TrustBadgesProps {
  badges?: TrustBadge[] | null
}

export function TrustBadges({ badges }: TrustBadgesProps) {
  // Default badges if none provided
  const defaultBadges = [
    { name: 'BBB Accredited', icon: 'shield' },
    { name: 'Secure & Encrypted', icon: 'lock' },
    { name: '4.8/5 Rating', icon: 'star' },
    { name: 'Fast Approval', icon: 'clock' },
  ]

  if (!badges || badges.length === 0) {
    return (
      <div className="trust-badges">
        {defaultBadges.map((badge, index) => (
          <div key={index} className="trust-badge">
            <div className="trust-badge-icon">
              {badge.icon === 'shield' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              )}
              {badge.icon === 'lock' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              )}
              {badge.icon === 'star' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              )}
              {badge.icon === 'clock' && (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              )}
            </div>
            <span className="trust-badge-text">{badge.name}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="trust-badges">
      {badges.map((badge, index) => {
        const imageObj = typeof badge.image === 'object' && badge.image !== null ? badge.image : null
        const imageUrl = imageObj?.url || badge.imageUrl
        const imageAlt = imageObj?.alt || badge.name
        return (
          <div key={index} className="trust-badge">
            {imageUrl && (
              <img
                src={imageUrl}
                alt={imageAlt}
                className="trust-badge-image"
              />
            )}
            <span className="trust-badge-text">{badge.name}</span>
          </div>
        )
      })}
    </div>
  )
}

export function TrustSignals() {
  const signals = [
    {
      number: '10K+',
      label: 'Happy Customers',
      icon: 'users',
    },
    {
      number: '15+',
      label: 'Years Experience',
      icon: 'calendar',
    },
    {
      number: '50+',
      label: 'Locations',
      icon: 'map-pin',
    },
    {
      number: '30min',
      label: 'Avg. Approval Time',
      icon: 'clock',
    },
  ]

  return (
    <div className="trust-signals">
      {signals.map((signal, index) => (
        <div key={index} className="trust-signal">
          <div className="trust-signal-icon">
            {signal.icon === 'users' && (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            )}
            {signal.icon === 'calendar' && (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            )}
            {signal.icon === 'map-pin' && (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            )}
            {signal.icon === 'clock' && (
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            )}
          </div>
          <div className="trust-signal-content">
            <span className="trust-signal-number">{signal.number}</span>
            <span className="trust-signal-label">{signal.label}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
