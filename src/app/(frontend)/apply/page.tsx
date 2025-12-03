import { Metadata } from 'next'
import Link from 'next/link'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LeadForm } from '@/components/LeadForm'

export const metadata: Metadata = {
  title: 'Apply for a Title Loan',
  description: 'Apply for a title loan online. Fast approval, same-day funding available. Get the cash you need in as little as 30 minutes.',
}

export default async function ApplyPage() {
  const settings = await getSettings()

  const siteName = settings?.siteName || 'Title Loans'
  const phone = settings?.primaryPhone

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Apply', href: '/apply' },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <h1 className="hero-title">Apply for a Title Loan</h1>
          <p className="hero-subtitle">
            Get started in minutes. Same-day funding available at most locations.
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="section">
        <div className="container container-narrow">
          <div className="apply-content">
            <div className="apply-steps">
              <h2>How It Works</h2>
              <ol className="apply-steps-list">
                <li>
                  <span className="step-number">1</span>
                  <div>
                    <strong>Fill Out the Form</strong>
                    <p>Provide your contact information and vehicle details below.</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">2</span>
                  <div>
                    <strong>We Contact You</strong>
                    <p>A loan specialist will call you to discuss your options.</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">3</span>
                  <div>
                    <strong>Vehicle Appraisal</strong>
                    <p>Bring your vehicle to a location for a quick, free appraisal.</p>
                  </div>
                </li>
                <li>
                  <span className="step-number">4</span>
                  <div>
                    <strong>Get Your Cash</strong>
                    <p>Once approved, receive your funds the same day!</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="apply-form">
              <LeadForm source="apply-page" />
            </div>
          </div>
        </div>
      </section>

      {/* What You Need */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What You&apos;ll Need</h2>
            <p className="section-subtitle">
              Have these items ready to speed up your application.
            </p>
          </div>
          <div className="requirements-grid">
            <div className="requirement-card">
              <div className="requirement-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3>Clear Vehicle Title</h3>
              <p>Your vehicle title must be in your name with no liens.</p>
            </div>
            <div className="requirement-card">
              <div className="requirement-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="5" width="20" height="14" rx="2"/>
                  <line x1="2" y1="10" x2="22" y2="10"/>
                </svg>
              </div>
              <h3>Government ID</h3>
              <p>Valid driver&apos;s license or state-issued ID.</p>
            </div>
            <div className="requirement-card">
              <div className="requirement-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3>Proof of Income</h3>
              <p>Recent pay stubs, bank statements, or other income documentation.</p>
            </div>
            <div className="requirement-card">
              <div className="requirement-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
              <h3>Proof of Residence</h3>
              <p>Recent utility bill or bank statement showing your address.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container container-narrow">
          <div className="section-header">
            <h2 className="section-title">Application FAQ</h2>
          </div>
          <div className="faq-list">
            <div className="faq-item faq-item-open">
              <div className="faq-question">
                <span>How long does the application take?</span>
              </div>
              <div className="faq-answer">
                <p>
                  The online application takes just a few minutes. Once submitted, a loan specialist
                  will contact you shortly to discuss your options and schedule a vehicle appraisal.
                </p>
              </div>
            </div>
            <div className="faq-item faq-item-open">
              <div className="faq-question">
                <span>Will applying affect my credit score?</span>
              </div>
              <div className="faq-answer">
                <p>
                  No, submitting this application does not affect your credit score. Title loans
                  are secured by your vehicle, not your credit history.
                </p>
              </div>
            </div>
            <div className="faq-item faq-item-open">
              <div className="faq-question">
                <span>How soon can I get my money?</span>
              </div>
              <div className="faq-answer">
                <p>
                  Many customers receive their funds the same day they apply. After your vehicle
                  is appraised and your loan is approved, you can receive your cash immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Prefer to Talk to Someone?</h2>
            <p>Our friendly loan specialists are standing by to help you through the process.</p>
            <div className="cta-buttons">
              {phone && (
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn btn-primary btn-lg">
                  Call {phone}
                </a>
              )}
              <Link href="/locations" className="btn btn-outline btn-lg">
                Visit a Location
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
