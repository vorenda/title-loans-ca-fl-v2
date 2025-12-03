import { getServices, getStatePages, getSettings } from './payload'

export interface NavigationData {
  services: Array<{
    id: string
    name: string
    slug: string
    shortDescription?: string | null
  }>
  states: Array<{
    id: string
    state: string
    stateCode: string
    slug: string
  }>
  settings: {
    siteName: string
    primaryPhone?: string | null
    primaryEmail?: string | null
    businessHours?: string | null
    address?: {
      street?: string | null
      city?: string | null
      state?: string | null
      zip?: string | null
    } | null
    footerDisclaimer?: any
    trustBadges?: any
  }
}

export async function getNavigationData(): Promise<NavigationData> {
  try {
    const [services, statePages, settings] = await Promise.all([
      getServices(),
      getStatePages(),
      getSettings(),
    ])

    return {
      services: services.map((s: any) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        shortDescription: s.shortDescription,
      })),
      states: statePages.map((s: any) => ({
        id: s.id,
        state: s.state,
        stateCode: s.stateCode,
        slug: s.slug,
      })),
      settings: {
        siteName: settings?.siteName || 'Title Loans',
        primaryPhone: settings?.primaryPhone,
        primaryEmail: settings?.primaryEmail,
        businessHours: settings?.businessHours,
        address: settings?.address,
        footerDisclaimer: settings?.footerDisclaimer,
        trustBadges: settings?.trustBadges,
      },
    }
  } catch (error) {
    console.error('Error fetching navigation data:', error)
    return {
      services: [],
      states: [],
      settings: {
        siteName: 'Title Loans',
      },
    }
  }
}
