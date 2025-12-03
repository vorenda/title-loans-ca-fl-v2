/**
 * Import State Compliance data into Payload CMS
 *
 * Usage: npx tsx src/scripts/import-state-compliance.ts
 */

import { getPayload } from 'payload'
import config from '../payload.config'
import fs from 'fs'
import path from 'path'

interface StateComplianceData {
  stateCode: string
  stateName: string
  serviceNiche: string
  lastUpdated: string
  lastVerified: string
  researchSources: string[]
  legalStatus: {
    isLegal: boolean
    loanTypeAllowed: string
    restrictions: string
    notes: string
  }
  regulations: {
    maxLoanAmount: string
    minLoanAmount?: string
    maxAPR: string
    maxLoanTerm?: string
    minLoanTerm?: string
    allowsRollover: boolean
    rolloverLimit?: string
    coolingOffPeriod?: string
    paymentPlanRequired?: boolean
    databaseRequired?: boolean
    interestCalculation?: string
    capitalizedInterest?: boolean
  }
  fees: {
    maxOriginationFee?: string
    maxLatePaymentFee?: string
    maxNSFFee?: string
    maxPrepaymentPenalty?: string
    prepaymentPenalty?: string
    otherFees?: string
  }
  licensing: {
    required: boolean
    licenseType: string
    regulatoryBody: string
    regulatoryUrl: string
    contactPhone?: string
    verificationUrl?: string
  }
  consumerProtections: {
    rightToRescind: {
      available: boolean
      period: string
      notes: string
    }
    requiredDisclosures: string[]
    prohibitedPractices: string[]
    collectionRules: {
      canRepossess: boolean
      repossessionNotice?: string
      deficiencyBalance?: string
      gracePeriod?: string
      maxRepossessionFee?: string
      saleNotice?: string
      surplusReturn?: string
      rightToReclaim?: string
      personalPropertyReturn?: string
    }
  }
  recentChanges?: any[]
  cityPageContent: {
    headline: string
    intro: string
    keyPoints: string[]
    disclaimer: string
  }
}

interface ComplianceFile {
  metadata: {
    serviceNiche: string
    lastUpdated: string
    dataSource: string
    statesResearched: number
  }
  states: {
    [key: string]: StateComplianceData
  }
}

async function importStateCompliance() {
  console.log('Starting state compliance import...')

  // Initialize Payload
  const payload = await getPayload({ config })

  // Read compliance file
  const compliancePath = path.join(process.cwd(), 'data', 'state-compliance.json')

  if (!fs.existsSync(compliancePath)) {
    console.error(`Compliance file not found at: ${compliancePath}`)
    process.exit(1)
  }

  const complianceData: ComplianceFile = JSON.parse(fs.readFileSync(compliancePath, 'utf8'))

  console.log(`Found ${complianceData.metadata.statesResearched} states to import`)

  // Import each state
  for (const [stateCode, stateData] of Object.entries(complianceData.states)) {
    try {
      // Check if state page already exists
      const existing = await payload.find({
        collection: 'state-pages',
        where: { stateCode: { equals: stateCode } },
      })

      if (existing.docs.length > 0) {
        console.log(`State "${stateData.stateName}" already exists, updating...`)

        // Update existing state page
        await payload.update({
          collection: 'state-pages',
          id: existing.docs[0].id,
          data: {
            state: stateData.stateName,
            stateCode: stateData.stateCode,
            slug: stateData.stateName.toLowerCase().replace(/\s+/g, '-'),
            serviceNiche: stateData.serviceNiche,
            heroTitle: `Title Loans in ${stateData.stateName}`,
            heroDescription: `Understanding ${stateData.stateName} title loan regulations, consumer protections, and licensing requirements enforced by ${stateData.licensing.regulatoryBody}.`,
            complianceInfo: stateData.legalStatus.notes,
            maxLoanAmount: stateData.regulations.maxLoanAmount.includes('25,000') ? 25000 : 999999,
            maxAPR: parseInt(stateData.regulations.maxAPR.match(/\d+/)?.[0] || '0'),
            minLoanAmount: stateData.regulations.minLoanAmount?.includes('2,500') ? 2500 : 0,
            licensingRequirements: `All title loan lenders must obtain a ${stateData.licensing.licenseType} from ${stateData.licensing.regulatoryBody}. ${stateData.licensing.verificationUrl ? `License verification is available at ${stateData.licensing.verificationUrl}.` : ''} Operating without a valid license is illegal and subject to criminal penalties.`,
            consumerRights: stateData.consumerProtections.requiredDisclosures.join('; ') + '; ' + stateData.consumerProtections.prohibitedPractices.map(p => `Protection from: ${p}`).join('; '),
            regulatoryBody: stateData.licensing.regulatoryBody,
            regulatoryContact: `${stateData.licensing.regulatoryUrl}${stateData.licensing.contactPhone ? ' | Phone: ' + stateData.licensing.contactPhone : ''}`,
            disclaimers: stateData.cityPageContent.disclaimer,
            allowsRollover: stateData.regulations.allowsRollover,
            rolloverLimit: stateData.regulations.rolloverLimit || (stateData.regulations.allowsRollover ? 'Not specified' : 'Rollovers not allowed'),
            requiredDisclosures: stateData.consumerProtections.requiredDisclosures.join('; '),
            repossessionRules: `${stateData.consumerProtections.collectionRules.repossessionNotice || 'Repossession rules apply'}; ${stateData.consumerProtections.collectionRules.saleNotice || ''}`,
            researchSources: stateData.researchSources,
            metaTitle: `Title Loans ${stateData.stateName} | ${stateCode} Title Loan Regulations & Consumer Rights`,
            metaDescription: `Comprehensive guide to ${stateData.stateName} title loan regulations. Learn about APR caps, licensing requirements, and your consumer rights under ${stateData.stateName} law.`,
            status: 'published',
          },
        })

        console.log(`Updated state page: ${stateData.stateName}`)
        continue
      }

      // Create new state page
      await payload.create({
        collection: 'state-pages',
        data: {
          state: stateData.stateName,
          stateCode: stateData.stateCode,
          slug: stateData.stateName.toLowerCase().replace(/\s+/g, '-'),
          serviceNiche: stateData.serviceNiche,
          heroTitle: `Title Loans in ${stateData.stateName}`,
          heroDescription: `Understanding ${stateData.stateName} title loan regulations, consumer protections, and licensing requirements enforced by ${stateData.licensing.regulatoryBody}.`,
          complianceInfo: stateData.legalStatus.notes,
          maxLoanAmount: stateData.regulations.maxLoanAmount.includes('25,000') ? 25000 : 999999,
          maxAPR: parseInt(stateData.regulations.maxAPR.match(/\d+/)?.[0] || '0'),
          minLoanAmount: stateData.regulations.minLoanAmount?.includes('2,500') ? 2500 : 0,
          licensingRequirements: `All title loan lenders must obtain a ${stateData.licensing.licenseType} from ${stateData.licensing.regulatoryBody}. ${stateData.licensing.verificationUrl ? `License verification is available at ${stateData.licensing.verificationUrl}.` : ''} Operating without a valid license is illegal and subject to criminal penalties.`,
          consumerRights: stateData.consumerProtections.requiredDisclosures.join('; ') + '; ' + stateData.consumerProtections.prohibitedPractices.map(p => `Protection from: ${p}`).join('; '),
          regulatoryBody: stateData.licensing.regulatoryBody,
          regulatoryContact: `${stateData.licensing.regulatoryUrl}${stateData.licensing.contactPhone ? ' | Phone: ' + stateData.licensing.contactPhone : ''}`,
          disclaimers: stateData.cityPageContent.disclaimer,
          allowsRollover: stateData.regulations.allowsRollover,
          rolloverLimit: stateData.regulations.rolloverLimit || (stateData.regulations.allowsRollover ? 'Not specified' : 'Rollovers not allowed'),
          requiredDisclosures: stateData.consumerProtections.requiredDisclosures.join('; '),
          repossessionRules: `${stateData.consumerProtections.collectionRules.repossessionNotice || 'Repossession rules apply'}; ${stateData.consumerProtections.collectionRules.saleNotice || ''}`,
          researchSources: stateData.researchSources,
          metaTitle: `Title Loans ${stateData.stateName} | ${stateCode} Title Loan Regulations & Consumer Rights`,
          metaDescription: `Comprehensive guide to ${stateData.stateName} title loan regulations. Learn about APR caps, licensing requirements, and your consumer rights under ${stateData.stateName} law.`,
          status: 'published',
        },
      })

      console.log(`Imported state page: ${stateData.stateName}`)
    } catch (error) {
      console.error(`Failed to import ${stateData.stateName}:`, error)
    }
  }

  console.log('State compliance import complete!')
  process.exit(0)
}

importStateCompliance().catch((error) => {
  console.error('Import failed:', error)
  process.exit(1)
})
