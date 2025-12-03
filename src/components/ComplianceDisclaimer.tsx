interface ComplianceDisclaimerProps {
  stateName: string
  stateCode: string
  maxLoanAmount?: number | null
  maxAPR?: number | null
  regulatoryBody?: string | null
  regulatoryContact?: string | null
  complianceInfo?: any // Rich text from CMS
  disclaimers?: any // Rich text from CMS
}

export function ComplianceDisclaimer({
  stateName,
  stateCode,
  maxLoanAmount,
  maxAPR,
  regulatoryBody,
  regulatoryContact,
  complianceInfo,
  disclaimers,
}: ComplianceDisclaimerProps) {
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

  const complianceText = extractText(complianceInfo)
  const disclaimerText = extractText(disclaimers)

  return (
    <section className="compliance-section">
      <h2 className="compliance-title">
        Understanding Title Loan Laws in {stateName}
      </h2>

      <div className="compliance-content">
        {complianceText && (
          <div className="compliance-info">
            <p>{complianceText}</p>
          </div>
        )}

        <div className="compliance-details">
          <h3>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            {stateName} Lending Regulations
          </h3>

          <ul className="compliance-list">
            {maxLoanAmount && (
              <li>
                <strong>Maximum Loan Amount:</strong> ${maxLoanAmount.toLocaleString()}
              </li>
            )}
            {maxAPR && (
              <li>
                <strong>Maximum APR:</strong> {maxAPR}%
              </li>
            )}
            {regulatoryBody && (
              <li>
                <strong>Regulatory Body:</strong> {regulatoryBody}
              </li>
            )}
            {regulatoryContact && (
              <li>
                <strong>Contact:</strong>{' '}
                {regulatoryContact.startsWith('http') ? (
                  <a href={regulatoryContact} target="_blank" rel="noopener noreferrer">
                    {regulatoryBody || 'Official Website'}
                  </a>
                ) : (
                  regulatoryContact
                )}
              </li>
            )}
          </ul>
        </div>

        {disclaimerText && (
          <div className="compliance-disclaimer">
            <p>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {disclaimerText}
            </p>
          </div>
        )}

        <div className="compliance-disclaimer compliance-disclaimer-default">
          <p>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <strong>Important Notice:</strong> This information is for general guidance only and may not
            reflect the most current legal developments. Consult with a licensed attorney or contact the{' '}
            {stateName} {regulatoryBody || 'regulatory authority'} for the most accurate and up-to-date
            information about title loan regulations in your area.
          </p>
        </div>
      </div>
    </section>
  )
}

// Compact inline disclaimer for city pages
interface InlineDisclaimerProps {
  stateName: string
  stateCode: string
  maxLoanAmount?: number | null
  maxAPR?: number | null
}

export function InlineDisclaimer({
  stateName,
  stateCode,
  maxLoanAmount,
  maxAPR,
}: InlineDisclaimerProps) {
  return (
    <div className="inline-disclaimer">
      <div className="inline-disclaimer-header">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <span>{stateName} ({stateCode}) Regulations</span>
      </div>
      <div className="inline-disclaimer-content">
        {maxLoanAmount && <span>Max Loan: ${maxLoanAmount.toLocaleString()}</span>}
        {maxAPR && <span>Max APR: {maxAPR}%</span>}
      </div>
    </div>
  )
}
