import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

// Load environment variables
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.resolve(__dirname, '../../.env') })

import { getPayload } from 'payload'
import configPromise from '@payload-config'

async function verify() {
  console.log('🔍 Verifying CMS data...\n')

  try {
    const config = await configPromise
    const payload = await getPayload({ config })

    // Count records in each collection
    const services = await payload.find({ collection: 'services', limit: 0 })
    const statePages = await payload.find({ collection: 'state-pages', limit: 0 })
    const cityPages = await payload.find({ collection: 'city-pages', limit: 0 })
    const locations = await payload.find({ collection: 'locations', limit: 0 })

    console.log('📊 CMS Data Summary:')
    console.log(`   Services: ${services.totalDocs}`)
    console.log(`   State Pages: ${statePages.totalDocs}`)
    console.log(`   City Pages: ${cityPages.totalDocs}`)
    console.log(`   Locations: ${locations.totalDocs}`)
    console.log(`   TOTAL: ${services.totalDocs + statePages.totalDocs + cityPages.totalDocs + locations.totalDocs}`)

    // Verify expected counts
    const expectedCounts = {
      services: 8,
      statePages: 2,
      cityPages: 10,
      locations: 10
    }

    let allGood = true

    if (services.totalDocs !== expectedCounts.services) {
      console.log(`\n❌ Services count mismatch: expected ${expectedCounts.services}, got ${services.totalDocs}`)
      allGood = false
    }

    if (statePages.totalDocs !== expectedCounts.statePages) {
      console.log(`\n❌ State Pages count mismatch: expected ${expectedCounts.statePages}, got ${statePages.totalDocs}`)
      allGood = false
    }

    if (cityPages.totalDocs !== expectedCounts.cityPages) {
      console.log(`\n❌ City Pages count mismatch: expected ${expectedCounts.cityPages}, got ${cityPages.totalDocs}`)
      allGood = false
    }

    if (locations.totalDocs !== expectedCounts.locations) {
      console.log(`\n❌ Locations count mismatch: expected ${expectedCounts.locations}, got ${locations.totalDocs}`)
      allGood = false
    }

    if (allGood) {
      console.log('\n✅ All data verified successfully!')
    }

    process.exit(allGood ? 0 : 1)
  } catch (error) {
    console.error('❌ Verification failed:', error)
    process.exit(1)
  }
}

verify()
