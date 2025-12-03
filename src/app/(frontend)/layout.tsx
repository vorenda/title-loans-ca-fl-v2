import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getNavigationData } from '@/lib/navigation'
import './styles.css'

export const metadata = {
  title: {
    default: 'Title Loans - Fast Cash When You Need It',
    template: '%s | Title Loans',
  },
  description: 'Get fast title loans with competitive rates. Apply online or visit one of our locations. Approved in as little as 30 minutes.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  let navData
  try {
    navData = await getNavigationData()
  } catch (error) {
    console.error('Failed to fetch navigation data:', error)
    navData = {
      services: [],
      states: [],
      settings: { siteName: 'Title Loans' },
    }
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header
          services={navData.services}
          states={navData.states}
          siteName={navData.settings.siteName}
          primaryPhone={navData.settings.primaryPhone}
        />
        <main>{children}</main>
        <Footer
          services={navData.services}
          states={navData.states}
          siteName={navData.settings.siteName}
          primaryPhone={navData.settings.primaryPhone}
          primaryEmail={navData.settings.primaryEmail}
          address={navData.settings.address}
          footerDisclaimer={navData.settings.footerDisclaimer}
          businessHours={navData.settings.businessHours}
        />
      </body>
    </html>
  )
}
