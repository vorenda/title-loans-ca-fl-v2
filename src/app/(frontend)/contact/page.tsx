import { Metadata } from 'next'
import Link from 'next/link'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact our title loan team. Call us, email us, or visit one of our locations. We are here to help with your financial needs.',
}

export default async function ContactPage() {
  const settings = await getSettings()

  const siteName = settings?.siteName || 'Title Loans'
  const phone = settings?.primaryPhone
  const email = settings?.primaryEmail
  const hours = settings?.businessHours
  const address = settings?.address

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us', href: '/contact' },
        ]}
      />

      {/* Hero Section */}
      <section className="hero hero-service">
        <div className="container">
          <h1 className="hero-title">Contact {siteName}</h1>
          <p className="hero-subtitle">
            We&apos;re here to help. Reach out to us with any questions about our title loan services.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Methods */}
            <div className="contact-methods">
              <h2>Get in Touch</h2>

              {phone && (
                <div className="contact-method">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Call Us</h3>
                    <a href={`tel:${phone.replace(/\D/g, '')}`} className="contact-link">
                      {phone}
                    </a>
                    <p>Speak directly with a loan specialist</p>
                  </div>
                </div>
              )}

              {email && (
                <div className="contact-method">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Email Us</h3>
                    <a href={`mailto:${email}`} className="contact-link">
                      {email}
                    </a>
                    <p>We&apos;ll respond within 24 hours</p>
                  </div>
                </div>
              )}

              {hours && (
                <div className="contact-method">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Business Hours</h3>
                    <p className="contact-hours">{hours}</p>
                  </div>
                </div>
              )}

              {address && (address.street || address.city) && (
                <div className="contact-method">
                  <div className="contact-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Headquarters</h3>
                    <p>
                      {address.street && <>{address.street}<br /></>}
                      {address.city && address.state && (
                        <>{address.city}, {address.state} {address.zip}</>
                      )}
                    </p>
                  </div>
                </div>
              )}

              <div className="contact-method">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <h3>Find a Location</h3>
                  <p>Visit one of our many locations across the country.</p>
                  <Link href="/locations" className="btn btn-secondary btn-sm">
                    View All Locations
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Send Us a Message</h2>
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input type="text" id="name" name="name" required placeholder="John Smith" />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="(555) 123-4567" />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select id="subject" name="subject" required>
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="application">Application Question</option>
                    <option value="existing-loan">Existing Loan</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group form-group-full">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-block">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-cta-final">
        <div className="container">
          <div className="cta-card">
            <h2>Need Cash Fast?</h2>
            <p>Skip the wait and apply for a title loan now. Get approved in as little as 30 minutes.</p>
            <div className="cta-buttons">
              <Link href="/apply" className="btn btn-primary btn-lg">
                Apply Now
              </Link>
              {phone && (
                <a href={`tel:${phone.replace(/\D/g, '')}`} className="btn btn-outline btn-lg">
                  Call {phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
