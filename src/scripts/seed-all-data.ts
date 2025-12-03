import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

// Load environment variables FIRST
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const envPath = path.resolve(__dirname, '../../.env')
console.log(`Loading .env from: ${envPath}`)
dotenv.config({ path: envPath })

// Verify env vars are loaded
if (!process.env.PAYLOAD_SECRET) {
  throw new Error('PAYLOAD_SECRET is not set in environment')
}
if (!process.env.DATABASE_URI) {
  throw new Error('DATABASE_URI is not set in environment')
}

import { getPayload } from 'payload'
import configPromise from '@payload-config'
import locationsData from '../../data/locations.json'
import stateComplianceData from '../../data/state-compliance.json'

async function seed() {
  console.log('🌱 Starting seed process...')
  console.log('📝 Environment check:')
  console.log(`   DATABASE_URI: ${process.env.DATABASE_URI}`)
  console.log(`   PAYLOAD_SECRET: ${process.env.PAYLOAD_SECRET?.substring(0, 10)}...`)

  try {
    const config = await configPromise
    const payload = await getPayload({ config })
    console.log('✅ Payload initialized')

    // ========================================
    // 1. SEED SERVICES (8 Title Loan Services)
    // ========================================
    console.log('\n📦 Seeding Services...')
    const services = [
      {
        name: 'Car Title Loans',
        slug: 'car-title-loans',
        shortDescription: 'Get fast cash using your car title as collateral. Keep driving your vehicle while repaying the loan.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Car title loans provide quick access to cash by using your vehicle title as collateral. You retain use of your car while making payments.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Fast approval process' },
          { benefit: 'Keep driving your car' },
          { benefit: 'Bad credit accepted' },
          { benefit: 'Same-day funding available' }
        ],
        eligibility: [
          { requirement: 'Own your car outright or have significant equity' },
          { requirement: 'Valid government-issued ID' },
          { requirement: 'Proof of income' },
          { requirement: 'Vehicle insurance' }
        ],
        requiredDocuments: [
          { document: 'Vehicle title in your name' },
          { document: 'Government-issued photo ID' },
          { document: 'Proof of income (pay stubs, bank statements)' },
          { document: 'Proof of residence' },
          { document: 'Vehicle registration and insurance' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 50000,
        termMin: 12,
        termMax: 48,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Car Title Loans - Fast Cash Using Your Vehicle Title',
        metaDescription: 'Get approved for a car title loan and access cash quickly. Keep driving while you repay. Bad credit accepted. Apply today.',
        status: 'published'
      },
      {
        name: 'Motorcycle Title Loans',
        slug: 'motorcycle-title-loans',
        shortDescription: 'Use your motorcycle title to secure a loan. Quick approval and keep riding your bike.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Motorcycle title loans allow you to borrow against the value of your motorcycle while continuing to ride it.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Keep riding your motorcycle' },
          { benefit: 'Quick application process' },
          { benefit: 'Flexible repayment terms' },
          { benefit: 'Credit score not a barrier' }
        ],
        eligibility: [
          { requirement: 'Own your motorcycle with clear title' },
          { requirement: 'Valid driver\'s license' },
          { requirement: 'Proof of income' },
          { requirement: 'Insurance on the motorcycle' }
        ],
        requiredDocuments: [
          { document: 'Motorcycle title' },
          { document: 'Driver\'s license' },
          { document: 'Proof of income' },
          { document: 'Motorcycle registration' },
          { document: 'Insurance documentation' }
        ],
        loanAmountMin: 500,
        loanAmountMax: 25000,
        termMin: 12,
        termMax: 36,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Motorcycle Title Loans - Borrow Against Your Bike',
        metaDescription: 'Get a motorcycle title loan and access cash fast. Keep riding while you repay. Flexible terms available.',
        status: 'published'
      },
      {
        name: 'RV Title Loans',
        slug: 'rv-title-loans',
        shortDescription: 'Leverage your RV title for larger loan amounts. Continue using your recreational vehicle.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'RV title loans provide substantial funding based on your recreational vehicle\'s value while you maintain full use of it.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Higher loan amounts available' },
          { benefit: 'Keep using your RV' },
          { benefit: 'Competitive rates for RVs' },
          { benefit: 'Extended repayment terms' }
        ],
        eligibility: [
          { requirement: 'Own RV with clear title' },
          { requirement: 'Valid ID and proof of residence' },
          { requirement: 'Verifiable income' },
          { requirement: 'RV insurance' }
        ],
        requiredDocuments: [
          { document: 'RV title in your name' },
          { document: 'Government ID' },
          { document: 'Proof of income' },
          { document: 'RV insurance' },
          { document: 'Registration documents' }
        ],
        loanAmountMin: 5000,
        loanAmountMax: 100000,
        termMin: 24,
        termMax: 60,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'RV Title Loans - High-Value Loans on Your Recreational Vehicle',
        metaDescription: 'Get substantial funding with an RV title loan. Larger amounts and flexible terms. Keep traveling in your RV.',
        status: 'published'
      },
      {
        name: 'Truck Title Loans',
        slug: 'truck-title-loans',
        shortDescription: 'Get cash using your truck title. Work trucks and personal trucks accepted.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Truck title loans are ideal for both commercial and personal truck owners who need quick access to cash.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Commercial and personal trucks accepted' },
          { benefit: 'Keep driving for work' },
          { benefit: 'Higher loan values for trucks' },
          { benefit: 'Fast funding' }
        ],
        eligibility: [
          { requirement: 'Own truck with clear or near-clear title' },
          { requirement: 'Valid driver\'s license' },
          { requirement: 'Proof of income or business revenue' },
          { requirement: 'Truck insurance' }
        ],
        requiredDocuments: [
          { document: 'Truck title' },
          { document: 'Driver\'s license' },
          { document: 'Income verification' },
          { document: 'Insurance documentation' },
          { document: 'Registration' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 75000,
        termMin: 12,
        termMax: 60,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Truck Title Loans - Fast Cash for Your Pickup or Work Truck',
        metaDescription: 'Get approved for a truck title loan. Commercial and personal trucks accepted. Keep working while you repay.',
        status: 'published'
      },
      {
        name: 'Bad Credit Title Loans',
        slug: 'bad-credit-title-loans',
        shortDescription: 'Credit problems? No problem. Get approved with your vehicle title regardless of credit score.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Bad credit title loans focus on your vehicle equity, not your credit history. Get the cash you need regardless of past credit issues.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'No credit check required' },
          { benefit: 'Fast approval despite bad credit' },
          { benefit: 'Rebuild credit with on-time payments' },
          { benefit: 'Your vehicle is the collateral' }
        ],
        eligibility: [
          { requirement: 'Own vehicle with equity' },
          { requirement: 'Valid ID' },
          { requirement: 'Proof of income' },
          { requirement: 'Vehicle insurance' }
        ],
        requiredDocuments: [
          { document: 'Vehicle title' },
          { document: 'Photo ID' },
          { document: 'Income proof' },
          { document: 'Insurance' },
          { document: 'Proof of residence' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 50000,
        termMin: 12,
        termMax: 48,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Bad Credit Title Loans - Get Approved Despite Poor Credit',
        metaDescription: 'Bad credit is no problem. Get approved for a title loan using your vehicle. Fast funding available. Apply now.',
        status: 'published'
      },
      {
        name: 'Same Day Title Loans',
        slug: 'same-day-title-loans',
        shortDescription: 'Need cash today? Get same-day approval and funding on qualifying title loans.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Same-day title loans provide emergency funding when you need it most. Apply in the morning and get cash by the afternoon.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Funding within hours' },
          { benefit: 'Simple application process' },
          { benefit: 'Emergency cash available' },
          { benefit: 'Minimal paperwork' }
        ],
        eligibility: [
          { requirement: 'Own vehicle outright' },
          { requirement: 'Valid government ID' },
          { requirement: 'Verifiable income' },
          { requirement: 'Active insurance' }
        ],
        requiredDocuments: [
          { document: 'Vehicle title' },
          { document: 'Government ID' },
          { document: 'Recent pay stub or bank statement' },
          { document: 'Insurance card' },
          { document: 'Utility bill or lease agreement' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 50000,
        termMin: 12,
        termMax: 48,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Same Day Title Loans - Get Cash Today with Fast Approval',
        metaDescription: 'Need cash now? Get same-day title loan approval and funding. Emergency loans available. Apply online or in person.',
        status: 'published'
      },
      {
        name: 'Online Title Loans',
        slug: 'online-title-loans',
        shortDescription: 'Apply for a title loan from home. Fully online application with fast digital approval.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Online title loans make it easy to get cash without visiting a physical location. Complete the entire process from your phone or computer.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Apply from anywhere' },
          { benefit: '24/7 online application' },
          { benefit: 'Digital document upload' },
          { benefit: 'Direct deposit funding' }
        ],
        eligibility: [
          { requirement: 'Own vehicle with title' },
          { requirement: 'Valid ID and bank account' },
          { requirement: 'Proof of income' },
          { requirement: 'Active vehicle insurance' }
        ],
        requiredDocuments: [
          { document: 'Photos of vehicle title' },
          { document: 'Photo of government ID' },
          { document: 'Digital income documents' },
          { document: 'Insurance documentation' },
          { document: 'Vehicle photos' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 50000,
        termMin: 12,
        termMax: 48,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Online Title Loans - Apply Digitally for Fast Cash',
        metaDescription: 'Get a title loan 100% online. No store visit required. Digital application and fast approval. Apply 24/7.',
        status: 'published'
      },
      {
        name: 'Title Loan Refinancing',
        slug: 'title-loan-refinancing',
        shortDescription: 'Lower your payments by refinancing an existing title loan. Better rates and terms available.',
        longDescription: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [
                  {
                    type: 'text',
                    text: 'Refinancing your title loan can reduce your monthly payments, lower your interest rate, or extend your repayment term for better cash flow.'
                  }
                ]
              }
            ]
          }
        },
        benefits: [
          { benefit: 'Lower monthly payments' },
          { benefit: 'Reduced interest rates' },
          { benefit: 'Extended repayment terms' },
          { benefit: 'Pay off current loan' }
        ],
        eligibility: [
          { requirement: 'Existing title loan in good standing' },
          { requirement: 'Vehicle title' },
          { requirement: 'Proof of income' },
          { requirement: 'Active insurance' }
        ],
        requiredDocuments: [
          { document: 'Current loan statement' },
          { document: 'Vehicle title' },
          { document: 'Government ID' },
          { document: 'Proof of income' },
          { document: 'Insurance documentation' }
        ],
        loanAmountMin: 1000,
        loanAmountMax: 50000,
        termMin: 12,
        termMax: 60,
        aprMin: 18,
        aprMax: 300,
        metaTitle: 'Title Loan Refinancing - Lower Your Monthly Payments',
        metaDescription: 'Refinance your existing title loan for better rates and terms. Lower monthly payments available. Check your options now.',
        status: 'published'
      }
    ]

    const createdServices = []
    for (const service of services) {
      const created = await payload.create({
        collection: 'services',
        data: service
      })
      createdServices.push(created)
      console.log(`  ✅ Created service: ${service.name}`)
    }
    console.log(`✅ Seeded ${createdServices.length} services`)

    // ========================================
    // 2. SEED STATE PAGES (California & Florida)
    // ========================================
    console.log('\n📍 Seeding State Pages...')

    const caCompliance = stateComplianceData.states.CA
    const flCompliance = stateComplianceData.states.FL

    const statePages = [
      {
        state: 'California',
        stateCode: 'CA',
        slug: 'california',
        heroTitle: 'Title Loans in California - Fast Cash with Consumer Protections',
        heroDescription: 'California residents can access title loans regulated by the Department of Financial Protection and Innovation (DFPI). Get the cash you need with strong consumer protections.',
        complianceInfo: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h2',
                children: [{ type: 'text', text: 'California Title Loan Regulations' }]
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: caCompliance.cityPageContent.intro.replace('{{city}}', 'California') }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Key Consumer Protections' }]
              },
              {
                type: 'list',
                tag: 'ul',
                children: caCompliance.cityPageContent.keyPoints.map(point => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: point }]
                }))
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: `Contact DFPI: ${caCompliance.licensing.contactPhone}` }]
              }
            ]
          }
        },
        maxLoanAmount: null,
        maxAPR: 30,
        licensingRequirements: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [{ type: 'text', text: `All title lenders must be licensed by the ${caCompliance.licensing.regulatoryBody}. Verify licenses at ${caCompliance.licensing.verificationUrl}` }]
              }
            ]
          }
        },
        consumerRights: {
          root: {
            type: 'root',
            children: [
              {
                type: 'list',
                tag: 'ul',
                children: caCompliance.consumerProtections.requiredDisclosures.map(disclosure => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: disclosure }]
                }))
              }
            ]
          }
        },
        regulatoryBody: caCompliance.licensing.regulatoryBody,
        regulatoryContact: `${caCompliance.licensing.contactPhone} - ${caCompliance.licensing.regulatoryUrl}`,
        disclaimers: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [{ type: 'text', text: caCompliance.cityPageContent.disclaimer }]
              }
            ]
          }
        },
        metaTitle: 'California Title Loans - DFPI Regulated Lenders',
        metaDescription: 'Get a title loan in California with 30% APR cap and strong consumer protections. DFPI regulated. Apply today.',
        status: 'published'
      },
      {
        state: 'Florida',
        stateCode: 'FL',
        slug: 'florida',
        heroTitle: 'Title Loans in Florida - OFR Regulated Consumer Financing',
        heroDescription: 'Florida title loans are regulated by the Office of Financial Regulation. Access cash with transparent terms and consumer protections.',
        complianceInfo: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h2',
                children: [{ type: 'text', text: 'Florida Title Loan Regulations' }]
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: flCompliance.cityPageContent.intro.replace('{{city}}', 'Florida') }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Key Consumer Protections' }]
              },
              {
                type: 'list',
                tag: 'ul',
                children: flCompliance.cityPageContent.keyPoints.map(point => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: point }]
                }))
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: `Contact OFR: ${flCompliance.licensing.contactPhone}` }]
              }
            ]
          }
        },
        maxLoanAmount: 25000,
        maxAPR: 30,
        licensingRequirements: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [{ type: 'text', text: `All title lenders must be licensed by the ${flCompliance.licensing.regulatoryBody}. Verify licenses at ${flCompliance.licensing.verificationUrl}` }]
              }
            ]
          }
        },
        consumerRights: {
          root: {
            type: 'root',
            children: [
              {
                type: 'list',
                tag: 'ul',
                children: flCompliance.consumerProtections.requiredDisclosures.map(disclosure => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: disclosure }]
                }))
              }
            ]
          }
        },
        regulatoryBody: flCompliance.licensing.regulatoryBody,
        regulatoryContact: `${flCompliance.licensing.contactPhone} - ${flCompliance.licensing.regulatoryUrl}`,
        disclaimers: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [{ type: 'text', text: flCompliance.cityPageContent.disclaimer }]
              }
            ]
          }
        },
        metaTitle: 'Florida Title Loans - OFR Licensed Lenders',
        metaDescription: 'Get a title loan in Florida with tiered APR caps and consumer protections. OFR regulated. Apply today.',
        status: 'published'
      }
    ]

    const createdStatePages = []
    for (const statePage of statePages) {
      const created = await payload.create({
        collection: 'state-pages',
        data: statePage
      })
      createdStatePages.push(created)
      console.log(`  ✅ Created state page: ${statePage.state}`)
    }
    console.log(`✅ Seeded ${createdStatePages.length} state pages`)

    // ========================================
    // 3. SEED LOCATIONS (10 cities)
    // ========================================
    console.log('\n📍 Seeding Locations...')

    const createdLocations = []
    for (const loc of locationsData.locations) {
      const locationData = {
        city: loc.city,
        state: loc.state,
        stateCode: loc.stateCode,
        slug: loc.slug,
        county: loc.county,
        areaCode: loc.areaCode.split(',')[0].trim(), // Take first area code
        population: loc.population,
        landmarks: loc.landmarks.map(name => ({ name })),
        majorHighways: loc.majorHighways.map(name => ({ name })),
        neighboringCities: loc.neighboringCities.map(name => ({ name })),
        localFacts: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                children: [{ type: 'text', text: loc.localFacts }]
              }
            ]
          }
        },
        latitude: loc.latitude,
        longitude: loc.longitude,
        status: 'published'
      }

      const created = await payload.create({
        collection: 'locations',
        data: locationData
      })
      createdLocations.push(created)
      console.log(`  ✅ Created location: ${loc.city}, ${loc.stateCode}`)
    }
    console.log(`✅ Seeded ${createdLocations.length} locations`)

    // ========================================
    // 4. SEED CITY PAGES (10 pages)
    // ========================================
    console.log('\n🏙️ Seeding City Pages...')

    const createdCityPages = []
    for (const loc of locationsData.locations) {
      // Find matching location and state page IDs
      const location = createdLocations.find(l => l.slug === loc.slug)
      const statePage = createdStatePages.find(sp => sp.stateCode === loc.stateCode)
      const stateCompliance = loc.stateCode === 'CA' ? caCompliance : flCompliance

      // Get area code for phone number
      const areaCode = loc.areaCode.split(',')[0].trim()
      const phoneNumber = `(${areaCode}) 555-${Math.floor(1000 + Math.random() * 9000)}`

      const cityPageData = {
        title: `Title Loans in ${loc.city}, ${loc.stateCode}`,
        slug: loc.slug,
        location: location.id,
        statePage: statePage.id,
        heroHeadline: `Fast Title Loans in ${loc.city}, ${loc.state}`,
        heroSubheadline: `Get cash quickly using your vehicle title. Serving ${loc.city} and surrounding areas including ${loc.neighboringCities.slice(0, 3).join(', ')}.`,
        mainContent: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h2',
                children: [{ type: 'text', text: `Title Loans in ${loc.city}: Quick Cash When You Need It` }]
              },
              {
                type: 'paragraph',
                children: [{
                  type: 'text',
                  text: `Residents of ${loc.city} can access title loans for emergency expenses, bill consolidation, home repairs, or any other financial need. Our title loans use your vehicle equity as collateral, allowing you to get approved quickly regardless of your credit score.`
                }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'All Services Available' }]
              },
              {
                type: 'list',
                tag: 'ul',
                children: services.map(s => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: s.name }]
                }))
              }
            ]
          }
        },
        localProofContent: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h2',
                children: [{ type: 'text', text: `Why Choose Title Loans in ${loc.city}?` }]
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: loc.localFacts }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Local Landmarks and Access' }]
              },
              {
                type: 'paragraph',
                children: [{
                  type: 'text',
                  text: `Whether you're near ${loc.landmarks.slice(0, 3).join(', ')}, or anywhere in ${loc.city}, title loans are accessible throughout the area.`
                }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Convenient Highway Access' }]
              },
              {
                type: 'paragraph',
                children: [{
                  type: 'text',
                  text: `Located near major highways including ${loc.majorHighways.slice(0, 3).join(', ')}, making it easy to reach us from anywhere in the ${loc.city} metro area.`
                }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Also Serving Nearby Cities' }]
              },
              {
                type: 'paragraph',
                children: [{
                  type: 'text',
                  text: `We also serve residents of ${loc.neighboringCities.slice(0, 5).join(', ')}, and other nearby communities.`
                }]
              }
            ]
          }
        },
        complianceContent: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h2',
                children: [{ type: 'text', text: stateCompliance.cityPageContent.headline }]
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: stateCompliance.cityPageContent.intro.replace('{{city}}', loc.city) }]
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Key Consumer Protections' }]
              },
              {
                type: 'list',
                tag: 'ul',
                children: stateCompliance.cityPageContent.keyPoints.map(point => ({
                  type: 'listitem',
                  children: [{ type: 'text', text: point }]
                }))
              },
              {
                type: 'heading',
                tag: 'h3',
                children: [{ type: 'text', text: 'Disclaimer' }]
              },
              {
                type: 'paragraph',
                children: [{ type: 'text', text: stateCompliance.cityPageContent.disclaimer }]
              }
            ]
          }
        },
        services: createdServices.map(s => s.id),
        faqs: [
          {
            question: `How much can I borrow with a title loan in ${loc.city}?`,
            answer: `Loan amounts vary based on your vehicle's value and equity. In ${loc.state}, you can typically borrow anywhere from $1,000 to $50,000 or more depending on your vehicle.`
          },
          {
            question: `Can I get a title loan in ${loc.city} with bad credit?`,
            answer: `Yes! Title loans focus on your vehicle equity, not your credit score. Bad credit, no credit, or past bankruptcies are typically not barriers to approval.`
          },
          {
            question: `How fast can I get cash from a title loan in ${loc.city}?`,
            answer: `Many borrowers receive same-day funding. The approval process is quick, and once approved, funds can be deposited directly into your bank account within hours.`
          },
          {
            question: `Do I need to give up my car for a title loan in ${loc.city}?`,
            answer: `No! You keep driving your vehicle while repaying the loan. We simply hold the title as collateral until the loan is paid off.`
          }
        ],
        phoneNumber: phoneNumber,
        metaTitle: `Title Loans in ${loc.city}, ${loc.stateCode} - Fast Cash Using Your Vehicle`,
        metaDescription: `Get approved for a title loan in ${loc.city}, ${loc.state}. Bad credit OK. Keep your car. Local service. Call ${phoneNumber} today.`,
        status: 'published'
      }

      const created = await payload.create({
        collection: 'city-pages',
        data: cityPageData
      })
      createdCityPages.push(created)
      console.log(`  ✅ Created city page: ${loc.city}, ${loc.stateCode}`)
    }
    console.log(`✅ Seeded ${createdCityPages.length} city pages`)

    // ========================================
    // SUMMARY
    // ========================================
    console.log('\n✅ SEED COMPLETE!')
    console.log(`   📦 Services: ${createdServices.length}`)
    console.log(`   📍 State Pages: ${createdStatePages.length}`)
    console.log(`   📍 Locations: ${createdLocations.length}`)
    console.log(`   🏙️ City Pages: ${createdCityPages.length}`)
    console.log(`   TOTAL RECORDS: ${createdServices.length + createdStatePages.length + createdLocations.length + createdCityPages.length}`)

    process.exit(0)
  } catch (error) {
    console.error('❌ Seed failed:', error)
    process.exit(1)
  }
}

seed()
