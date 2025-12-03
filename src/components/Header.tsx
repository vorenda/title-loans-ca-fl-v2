'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

interface Service {
  id: string
  name: string
  slug: string
  shortDescription?: string | null
}

interface State {
  id: string
  state: string
  stateCode: string
  slug: string
}

interface HeaderProps {
  services: Service[]
  states: State[]
  siteName: string
  primaryPhone?: string | null
}

export function Header({ services, states, siteName, primaryPhone }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
    document.body.style.overflow = !mobileMenuOpen ? 'hidden' : ''
  }

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link href="/" className="logo">
          {siteName}
        </Link>

        <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link href="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item has-dropdown">
              <Link href="/services" className="nav-link">
                Services
              </Link>
              <div className="dropdown">
                <div className="dropdown-content">
                  {services.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="dropdown-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="dropdown-link dropdown-view-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    View All Services
                  </Link>
                </div>
              </div>
            </li>
            <li className="nav-item has-dropdown">
              <Link href="/locations" className="nav-link">
                Locations
              </Link>
              <div className="dropdown dropdown-wide">
                <div className="dropdown-content dropdown-grid">
                  {states.slice(0, 12).map((state) => (
                    <Link
                      key={state.id}
                      href={`/locations/${state.slug}`}
                      className="dropdown-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {state.state}
                    </Link>
                  ))}
                  {states.length > 12 && (
                    <Link
                      href="/locations"
                      className="dropdown-link dropdown-view-all"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      View All {states.length} States
                    </Link>
                  )}
                </div>
              </div>
            </li>
            <li className="nav-item">
              <Link href="/about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
          {primaryPhone && (
            <a href={`tel:${primaryPhone.replace(/\D/g, '')}`} className="nav-phone">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              {primaryPhone}
            </a>
          )}
        </nav>

        <div className="header-actions">
          {primaryPhone && (
            <a href={`tel:${primaryPhone.replace(/\D/g, '')}`} className="header-phone">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>{primaryPhone}</span>
            </a>
          )}
          <Link href="/apply" className="btn btn-primary btn-sm">
            Apply Now
          </Link>
          <button
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
