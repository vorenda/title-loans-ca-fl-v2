interface LocalProofProps {
  cityName: string
  stateName: string
  address?: string
  landmarks?: string[]
  majorHighways?: string[]
  localFacts?: string
  areaCode?: string
  phoneNumber?: string
}

export function LocalProof({
  cityName,
  stateName,
  address,
  landmarks,
  majorHighways,
  localFacts,
  areaCode,
  phoneNumber,
}: LocalProofProps) {
  return (
    <section className="local-proof">
      <h2 className="local-proof-title">Where to Find Us in {cityName}</h2>

      <div className="local-proof-content">
        {/* Address and Directions */}
        <div className="local-proof-location">
          {address && (
            <div className="local-proof-address">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <div>
                <strong>Our {cityName} Location</strong>
                <p>{address}</p>
              </div>
            </div>
          )}

          {phoneNumber && (
            <div className="local-proof-phone">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <div>
                <strong>Call Us Directly</strong>
                <a href={`tel:${phoneNumber.replace(/\D/g, '')}`} className="local-phone-link">
                  {phoneNumber}
                </a>
                {areaCode && <span className="area-code-note">Local {areaCode} area code</span>}
              </div>
            </div>
          )}
        </div>

        {/* Local Landmarks */}
        {landmarks && landmarks.length > 0 && (
          <div className="local-proof-landmarks">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              Near Local Landmarks
            </h3>
            <p>
              We are conveniently located near {landmarks.slice(0, 3).join(', ')}
              {landmarks.length > 3 && ` and other popular ${cityName} destinations`}.
            </p>
          </div>
        )}

        {/* Highways */}
        {majorHighways && majorHighways.length > 0 && (
          <div className="local-proof-highways">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
              </svg>
              Easy Highway Access
            </h3>
            <p>
              Quick access from {majorHighways.slice(0, 3).join(', ')}.
              {majorHighways.length > 0 && ` Serving all of ${cityName} and surrounding ${stateName} communities.`}
            </p>
          </div>
        )}

        {/* Local Facts */}
        {localFacts && (
          <div className="local-proof-facts">
            <h3>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              About Our {cityName} Service
            </h3>
            <p>{localFacts}</p>
          </div>
        )}
      </div>
    </section>
  )
}

// NAP (Name, Address, Phone) section for schema compliance
interface NAPSectionProps {
  businessName: string
  cityName: string
  stateName: string
  stateCode: string
  address?: string | null
  phoneNumber?: string | null
  hours?: string | null
}

export function NAPSection({
  businessName,
  cityName,
  stateName,
  stateCode,
  address,
  phoneNumber,
  hours,
}: NAPSectionProps) {
  return (
    <div className="nap-section">
      <h3 className="nap-title">{businessName} of {cityName}</h3>

      <div className="nap-details">
        {address && (
          <div className="nap-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>{address}, {cityName}, {stateCode}</span>
          </div>
        )}

        {phoneNumber && (
          <div className="nap-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <a href={`tel:${phoneNumber.replace(/\D/g, '')}`}>{phoneNumber}</a>
          </div>
        )}

        {hours && (
          <div className="nap-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>{hours}</span>
          </div>
        )}
      </div>
    </div>
  )
}
