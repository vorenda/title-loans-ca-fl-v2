/**
 * Payload CMS Data Fetching Utilities
 *
 * Use these functions in NextJS App Router pages and components
 * to fetch data from Payload CMS.
 */

import { getPayload as getPayloadCMS } from 'payload'
import config from '@payload-config'

// Get Payload instance (works in dev and production)
export async function getPayload() {
  return await getPayloadCMS({ config })
}

// ============ SERVICES ============

export async function getServices() {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    where: {
      status: { equals: 'published' },
    },
    limit: 100,
  })

  return services.docs
}

export async function getServiceBySlug(slug: string) {
  const payload = await getPayload()

  const services = await payload.find({
    collection: 'services',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
  })

  return services.docs[0] || null
}

// ============ LOCATIONS ============

export async function getLocations() {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      status: { equals: 'published' },
    },
    limit: 500,
  })

  return locations.docs
}

export async function getLocationBySlug(slug: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
  })

  return locations.docs[0] || null
}

export async function getLocationsByState(stateCode: string) {
  const payload = await getPayload()

  const locations = await payload.find({
    collection: 'locations',
    where: {
      stateCode: { equals: stateCode },
      status: { equals: 'published' },
    },
    limit: 100,
  })

  return locations.docs
}

// ============ STATE PAGES ============

export async function getStatePages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'state-pages',
    where: {
      status: { equals: 'published' },
    },
    limit: 60, // All US states + territories
  })

  return pages.docs
}

export async function getStatePageBySlug(slug: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'state-pages',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
  })

  return pages.docs[0] || null
}

// ============ CITY PAGES ============

export async function getCityPages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'city-pages',
    where: {
      status: { equals: 'published' },
    },
    depth: 2, // Include related location and statePage
    limit: 1000,
  })

  return pages.docs
}

export async function getCityPageBySlug(slug: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'city-pages',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    depth: 2,
  })

  return pages.docs[0] || null
}

export async function getCityPagesByState(stateSlug: string) {
  const payload = await getPayload()

  // First get the state page to get its ID
  const statePage = await getStatePageBySlug(stateSlug)
  if (!statePage) return []

  const pages = await payload.find({
    collection: 'city-pages',
    where: {
      statePage: { equals: statePage.id },
      status: { equals: 'published' },
    },
    depth: 2,
    limit: 200,
  })

  return pages.docs
}

// ============ PILLAR PAGES ============

export async function getPillarPages() {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'pillar-pages',
    where: {
      status: { equals: 'published' },
    },
    depth: 2,
    limit: 50,
  })

  return pages.docs
}

export async function getPillarPageBySlug(slug: string) {
  const payload = await getPayload()

  const pages = await payload.find({
    collection: 'pillar-pages',
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    depth: 2,
  })

  return pages.docs[0] || null
}

// ============ LEADS ============

export async function submitLead(data: {
  name: string
  email: string
  phone: string
  city?: string
  state?: string
  loanAmount?: number
  vehicleYear?: number
  vehicleMake?: string
  vehicleModel?: string
  source?: string
}) {
  const payload = await getPayload()

  return payload.create({
    collection: 'leads',
    data: {
      ...data,
      status: 'new',
    },
  })
}

// ============ SETTINGS ============

export async function getSettings() {
  const payload = await getPayload()

  return payload.findGlobal({
    slug: 'settings',
  })
}
