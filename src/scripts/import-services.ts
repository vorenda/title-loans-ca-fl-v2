/**
 * Import Services from service-schema-template.json into Payload CMS
 *
 * Usage: npx tsx src/scripts/import-services.ts
 */

import { getPayload } from 'payload'
import config from '../payload.config'
import fs from 'fs'
import path from 'path'

interface ServiceFromSchema {
  name: string
  slug: string
  category: string
  description: string
  loanRange?: string
  termRange?: string
  monthlyRate?: string
  aprRange?: string
  creditRequirement?: string
  fundingTime?: string
  processingNote?: string
  verificationMethod?: string
  eligibility?: string
  savingsNote?: string
  availabilityNote?: string
}

interface SchemaData {
  services: ServiceFromSchema[]
  globalEligibilityRequirements: string[]
  requiredDocuments: string[]
  globalFAQs: Array<{ question: string; answer: string }>
}

function parseRange(range: string | undefined): { min: number; max: number } | null {
  if (!range) return null

  // Parse formats like "$500 - $10,000" or "12-36 months" or "180-300%"
  const matches = range.match(/[\d,]+/g)
  if (matches && matches.length >= 2) {
    return {
      min: parseInt(matches[0].replace(/,/g, '')),
      max: parseInt(matches[1].replace(/,/g, '')),
    }
  } else if (matches && matches.length === 1) {
    const val = parseInt(matches[0].replace(/,/g, ''))
    return { min: val, max: val }
  }
  return null
}

async function importServices() {
  console.log('Starting services import...')

  // Initialize Payload
  const payload = await getPayload({ config })

  // Read schema file
  const schemaPath = path.join(process.cwd(), '..', 'service-schema-template.json')

  if (!fs.existsSync(schemaPath)) {
    console.error(`Schema file not found at: ${schemaPath}`)
    console.log('Looking for alternate path...')

    const altPath = '/Users/valerazatler/Developer/nextjs12/service-schema-template.json'
    if (!fs.existsSync(altPath)) {
      console.error('Could not find service-schema-template.json')
      process.exit(1)
    }
  }

  const finalPath = fs.existsSync(schemaPath)
    ? schemaPath
    : '/Users/valerazatler/Developer/nextjs12/service-schema-template.json'

  const schemaData: SchemaData = JSON.parse(fs.readFileSync(finalPath, 'utf8'))

  console.log(`Found ${schemaData.services.length} services to import`)

  // Import each service
  for (const service of schemaData.services) {
    try {
      // Check if service already exists
      const existing = await payload.find({
        collection: 'services',
        where: { slug: { equals: service.slug } },
      })

      if (existing.docs.length > 0) {
        console.log(`Service "${service.name}" already exists, skipping...`)
        continue
      }

      // Parse loan range
      const loanRange = parseRange(service.loanRange)
      const termRange = parseRange(service.termRange)
      const aprRange = parseRange(service.aprRange)

      // Create service
      await payload.create({
        collection: 'services',
        data: {
          name: service.name,
          slug: service.slug,
          shortDescription: service.description,
          // Loan amounts
          loanAmountMin: loanRange?.min,
          loanAmountMax: loanRange?.max,
          // Terms
          termMin: termRange?.min,
          termMax: termRange?.max,
          // APR
          aprMin: aprRange?.min,
          aprMax: aprRange?.max,
          // Eligibility from global
          eligibility: schemaData.globalEligibilityRequirements.map(req => ({
            requirement: req,
          })),
          // Required docs from global
          requiredDocuments: schemaData.requiredDocuments.map(doc => ({
            document: doc,
          })),
          // FAQs from global (first 5)
          faqs: schemaData.globalFAQs.slice(0, 5).map(faq => ({
            question: faq.question,
            answer: faq.answer,
          })),
          status: 'published',
        },
      })

      console.log(`Imported service: ${service.name}`)
    } catch (error) {
      console.error(`Failed to import ${service.name}:`, error)
    }
  }

  console.log('Import complete!')
  process.exit(0)
}

importServices().catch((error) => {
  console.error('Import failed:', error)
  process.exit(1)
})
