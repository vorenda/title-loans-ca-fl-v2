import Link from 'next/link'
import { getServices, getStatePages, getSettings } from '@/lib/payload'
import { ServiceCardGrid } from '@/components/ServiceCard'
import { StateCardGrid } from '@/components/CityCard'
import { TrustBadges, TrustSignals } from '@/components/TrustBadges'
import { LeadForm } from '@/components/LeadForm'
import { FAQ } from '@/components/FAQ'

export default async function HomePage() {
  const [services, statePages, settings] = await Promise.all([
    getServices(),
    getStatePages(),
    getSettings(),
  ])

  const siteName = settings?.siteName || 'Title Loans'

  // Default FAQs for homepage
  const homepageFAQs = [
    {
      question: 'How do title loans work?',
      answer: 'A title loan uses your vehicle as collateral to secure a loan. You keep driving your car while repaying the loan. Once the loan is paid off, your title is returned to you free and clear.',
    },
    {
      question: 'How much can I borrow with a title loan?',
      answer: 'The amount you can borrow depends on the value of your vehicle and your ability to repay. Most title loans range from $1,000 to $25,000, with some loans going higher for more valuable vehicles.',
    },
    {
      question: 'How fast can I get approved?',
      answer: 'Our approval process is fast and simple. Many customers are approved within 30 minutes and can receive their funds the same day they apply.',
    },
    {
      question: 'What do I need to apply for a title loan?',
      answer: 'You will need a clear vehicle title in your name, a valid government-issued ID, proof of income, and proof of residence. The vehicle will also need to be inspected.',
    },
    {
      question: 'Can I still drive my car with a title loan?',
      answer: 'Yes! You keep your keys and continue driving your vehicle as normal while making your loan payments. We only hold the title as collateral.',
    },
    {
      question: 'What if I have bad credit?',
      answer: 'Title loans are secured by your vehicle, so your credit score is not the primary factor in approval. We focus on the value of your vehicle and your ability to repay the loan.',
    },
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero hero-home">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Fast Title Loans When You Need Cash</h1>
            <p className="hero-subtitle">
              Get approved in as little as 30 minutes. Keep driving your car while you pay.
              Competitive rates and flexible terms at {statePages.length}+ locations.
            </p>
            <div className="hero-cta">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </Link>
              <Link href="/locations" className="btn btn-outline btn-lg">
                Find a Location
              </Link>
            </div>
            <TrustBadges badges={settings?.trustBadges as any} />
          </div>
          <div className="hero-form">
            <LeadForm variant="hero" source="homepage" />
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="section section-trust">
        <div className="container">
          <TrustSignals />
        </div>
      </section>

      {/* Services Section */}
      <section className="section section-services" id="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Title Loan Services</h2>
            <p className="section-subtitle">
              We offer a variety of title loan options to meet your financial needs.
              All services are available at every location.
            </p>
          </div>
          <ServiceCardGrid services={services as any} />
          <div className="section-cta">
            <Link href="/services" className="btn btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-how-it-works">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Getting a title loan is quick and easy. Follow these simple steps.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3 className="step-title">Apply Online or Visit Us</h3>
              <p className="step-description">
                Fill out our simple online application or visit one of our locations. The process takes just minutes.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3 className="step-title">Get Your Vehicle Appraised</h3>
              <p className="step-description">
                We will assess your vehicle value to determine how much you can borrow. This is quick and free.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3 className="step-title">Review Your Loan Terms</h3>
              <p className="step-description">
                We will present you with clear, transparent loan terms. No hidden fees or surprises.
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3 className="step-title">Get Your Cash</h3>
              <p className="step-description">
                Once approved, you can receive your funds the same day. Keep driving your car!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="section section-locations" id="locations">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Find a Location Near You</h2>
            <p className="section-subtitle">
              We proudly serve customers across {statePages.length} states. Select your state to find a location near you.
            </p>
          </div>
          <StateCardGrid states={statePages.slice(0, 12) as any} />
          {statePages.length > 12 && (
            <div className="section-cta">
              <Link href="/locations" className="btn btn-secondary">
                View All {statePages.length} States
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-benefits">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose {siteName}?</h2>
            <p className="section-subtitle">
              We are committed to providing you with the best title loan experience.
            </p>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h3 className="benefit-title">Fast Approval</h3>
              <p className="benefit-description">
                Get approved in as little as 30 minutes. Same-day funding available at most locations.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <h3 className="benefit-title">Competitive Rates</h3>
              <p className="benefit-description">
                We offer some of the most competitive rates in the industry with no hidden fees.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Secure Process</h3>
              <p className="benefit-description">
                Your information is protected with bank-level encryption and security measures.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3 className="benefit-title">Expert Support</h3>
              <p className="benefit-description">
                Our friendly loan specialists are here to guide you through every step of the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section-faq">
        <div className="container container-narrow">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Get answers to the most common questions about title loans.
            </p>
          </div>
          <FAQ faqs={homepageFAQs} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Get Started?</h2>
            <p>Apply now and get the cash you need today. Fast approval, competitive rates, and friendly service.</p>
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
