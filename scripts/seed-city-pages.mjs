import payload from 'payload';
import config from '../src/payload.config.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const projectDir = path.resolve(dirname, '..');

async function seed() {
  console.log('Initializing Payload CMS...');

  const p = await payload.init({
    config,
    secret: 'c6d0476e0dbff3f32a7e0fbea98d711e730e2eef54652258fe4cd0535229ad83'
  });

  console.log('Connected to Payload CMS');

  // First, try to create an admin user
  try {
    const existingUser = await p.find({
      collection: 'users',
      where: {
        email: { equals: 'admin@test.com' }
      }
    });

    if (existingUser.totalDocs === 0) {
      console.log('Creating admin user...');
      await p.create({
        collection: 'users',
        data: {
          email: 'admin@test.com',
          password: 'test123456'
        },
        overrideAccess: true
      });
      console.log('Admin user created');
    } else {
      console.log('Admin user already exists');
    }
  } catch (err) {
    console.error('User creation error:', err.message);
  }

  // Get the admin user for context
  const adminUser = await p.find({
    collection: 'users',
    where: {
      email: { equals: 'admin@test.com' }
    }
  });

  const admin = adminUser.docs[0];
  console.log('Using admin user:', admin.email);

  // Get Florida locations
  const locations = await p.find({
    collection: 'locations',
    where: {
      stateCode: { equals: 'FL' }
    }
  });

  console.log(`Found ${locations.totalDocs} Florida locations`);

  // Get Florida state page
  const statePages = await p.find({
    collection: 'state-pages',
    where: {
      stateCode: { equals: 'FL' }
    }
  });

  const floridaStatePage = statePages.docs[0];
  console.log('Found Florida state page:', floridaStatePage?.id);

  // City page data
  const cityPagesData = [
    {
      title: 'Title Loans in Miami, Florida',
      slug: 'miami-fl',
      location: 'miami-fl',
      statePage: floridaStatePage?.id,
      heroHeadline: 'Fast Title Loans in Miami, Florida',
      heroSubheadline: 'Local title loan experts serving Miami-Dade County with same-day cash decisions',
      mainContent: '<p>Welcome to FastCash Title Loans Miami, your trusted source for fast cash when you need it most. We provide title loans to Miami-Dade County residents with flexible terms and competitive rates. Whether you need cash for an emergency, medical bills, home repairs, or any other unexpected expense, we\'re here to help.</p><p>Our Miami location is conveniently positioned in the heart of Wynwood, right across from the famous Wynwood Walls murals. We serve all neighborhoods across Miami, from Downtown Miami to Allapattah. We accept all types of vehicles - cars, trucks, motorcycles, RVs, boats, and ATVs - as long as you have the clear title in your name.</p>',
      localProofContent: '<h2>Find Us in Miami</h2><p>We are conveniently located right across from the Wynwood Walls in the heart of Miami\'s vibrant arts district and just minutes from Vizcaya Museum & Gardens. If you\'re taking I-95 South through Miami-Dade County, take Exit 28 (NW 11th Street) - we\'re just off the interstate in an easily accessible storefront. Serving all neighborhoods in Miami from Downtown to Allapattah to Wynwood.</p><p><strong>Our Address:</strong> 456 NW 36th Street, Miami, FL 33127<br><strong>Phone:</strong> (305) 555-0142</p>',
      complianceContent: '<h2>Title Loan Laws in Florida - Miami Area</h2><p>Miami residents are protected by Florida Statutes Chapter 537 (Title Loan Act), which is administered by the Florida Office of Financial Regulation (OFR). All title lenders operating in Miami-Dade County must be licensed and comply with strict consumer protection standards.</p><p><strong>Key Protections:</strong></p><ul><li>Maximum interest rate: 30% APR on loans under $2,000</li><li>24% APR on loans $2,000-$3,000</li><li>18% APR on loans exceeding $3,000</li><li>No minimum loan amount requirement in Florida</li><li>Rollovers are permitted with specific limitations under Florida law</li><li>All lenders must provide clear written disclosure of all costs before you sign</li><li>You have the absolute right to pay off your title loan early without any prepayment penalties</li><li>If your vehicle is repossessed, the lender must provide written notice and opportunity to cure</li></ul><p><strong>Disclaimer:</strong> This information is for general educational purposes only and may not reflect the most current legal developments. Title loan laws and regulations change frequently. Always consult with a licensed attorney or contact the Florida Office of Financial Regulation at (850) 487-9687 or visit www.flofr.gov for the most accurate and up-to-date information before making any financial decisions.</p>',
      faqs: [
        {
          question: 'Where is your Miami title loan location?',
          answer: 'Our Miami branch is located at 456 NW 36th Street, right in the heart of Wynwood, just minutes from the iconic Wynwood Walls. We\'re easily accessible via I-95 South (Exit 28 NW 11th Street) or Florida Turnpike. Free parking is available in our lot.'
        },
        {
          question: 'What documents do I need for a title loan in Miami?',
          answer: 'For a title loan in Miami, bring: Your vehicle\'s clear title (in your name), a valid government-issued ID, proof of residence (utility bill or lease), and proof of income (recent pay stub or tax return). Our Miami team will guide you through the complete process.'
        },
        {
          question: 'How fast can I get cash at the Miami location?',
          answer: 'We provide same-day cash decisions for qualified Miami applicants. Many customers leave our Wynwood location with cash in hand within 24-48 hours of applying, depending on your vehicle\'s condition and loan amount.'
        },
        {
          question: 'Do you accept salvage or branded title vehicles in Miami?',
          answer: 'Yes! Our Miami location accepts vehicles with clean, salvage, or branded titles. All vehicles must have a clear title in your name. We\'ll conduct a free vehicle appraisal and provide a fair market offer.'
        },
        {
          question: 'What are your hours at the Miami location?',
          answer: 'Our Miami branch is open Monday through Friday, 9 AM to 6 PM, and Saturday 10 AM to 4 PM. We\'re closed on Sundays. Walk-ins are welcome, but you can also apply online or call (305) 555-0142 to start the process.'
        }
      ],
      phoneNumber: '(305) 555-0142',
      metaTitle: 'Title Loans in Miami, FL | Fast Cash with Your Vehicle Title',
      metaDescription: 'Get fast title loans in Miami near Wynwood Walls. Local lender serving Miami-Dade County with flexible terms and same-day funding. Call (305) 555-0142.',
      status: 'published'
    },
    {
      title: 'Title Loans in Orlando, Florida',
      slug: 'orlando-fl',
      location: 'orlando-fl',
      statePage: floridaStatePage?.id,
      heroHeadline: 'Fast Title Loans in Orlando, Florida',
      heroSubheadline: 'Quick cash loans with your vehicle title in Orange County',
      mainContent: '<p>Welcome to FastCash Title Loans Orlando, your trusted source for fast cash when you need it most. We provide title loans to Orange County residents with flexible terms and competitive rates. Whether you need cash for an emergency, or unexpected expense, we\'re here to help.</p><p>Our Orlando location is conveniently positioned near downtown, close to the I-4 corridor. We serve all neighborhoods across Orlando and surrounding areas. We accept all types of vehicles - cars, trucks, motorcycles, RVs, boats, and ATVs - as long as you have the clear title in your name.</p>',
      localProofContent: '<h2>Find Us in Orlando</h2><p>We are conveniently located near downtown Orlando, just a short drive from Walt Disney World Resort and Universal Orlando Resort. If you\'re taking I-4 Eastbound through Orange County, take Exit 82 (Central Avenue) - we\'re easily accessible from the interstate. Serving all neighborhoods in Orlando including Downtown, College Park, and Thornton Park.</p><p><strong>Our Address:</strong> 789 W Central Boulevard, Orlando, FL 32805<br><strong>Phone:</strong> (407) 555-0156</p>',
      complianceContent: '<h2>Title Loan Laws in Florida - Orlando Area</h2><p>Orlando residents are protected by Florida Statutes Chapter 537 (Title Loan Act), administered by the Florida Office of Financial Regulation (OFR).</p><p><strong>Key Protections:</strong></p><ul><li>Maximum interest rate: 30% APR on loans under $2,000</li><li>24% APR on loans $2,000-$3,000</li><li>18% APR on loans exceeding $3,000</li><li>No minimum loan amount in Florida</li><li>Rollovers permitted with limitations</li><li>Clear written disclosure required before signing</li><li>Right to pay off early without penalties</li><li>Repossession notice required</li></ul><p><strong>Disclaimer:</strong> This information is for general educational purposes only. For the most accurate information, contact the Florida Office of Financial Regulation at (850) 487-9687.</p>',
      faqs: [
        {
          question: 'Where is your Orlando title loan location?',
          answer: 'Our Orlando branch is located at 789 W Central Boulevard, near downtown Orlando. We\'re easily accessible via I-4 Exit 82 (Central Avenue). Free parking is available.'
        },
        {
          question: 'What documents do I need for a title loan in Orlando?',
          answer: 'Bring your vehicle\'s clear title, valid government ID, proof of residence, and proof of income. Our Orlando team will guide you through the process.'
        },
        {
          question: 'How fast can I get cash in Orlando?',
          answer: 'We provide same-day decisions for qualified Orlando applicants. Many customers get cash within 24-48 hours.'
        },
        {
          question: 'Does Orlando location accept salvage titles?',
          answer: 'Yes! We accept clean, salvage, and branded titles. All vehicles must have a clear title in your name.'
        },
        {
          question: 'What are your hours in Orlando?',
          answer: 'Monday-Friday 9 AM to 6 PM, Saturday 10 AM to 4 PM, Closed Sundays. Call (407) 555-0156.'
        }
      ],
      phoneNumber: '(407) 555-0156',
      metaTitle: 'Title Loans in Orlando, FL | Fast Cash for Orange County',
      metaDescription: 'Quick title loans in Orlando near I-4. Serving Orange County with same-day decisions. Call (407) 555-0156.',
      status: 'published'
    },
    {
      title: 'Title Loans in Tampa, Florida',
      slug: 'tampa-fl',
      location: 'tampa-fl',
      statePage: floridaStatePage?.id,
      heroHeadline: 'Fast Title Loans in Tampa, Florida',
      heroSubheadline: 'Same-day cash loans with your vehicle title in Hillsborough County',
      mainContent: '<p>Welcome to FastCash Title Loans Tampa, your trusted source for fast cash. We provide title loans to Hillsborough County residents with flexible terms and competitive rates. Whether you need emergency cash, we\'re here to help.</p><p>Our Tampa location is conveniently positioned near Busch Gardens Tampa Bay and the Florida Aquarium. We serve all neighborhoods across Tampa. We accept all types of vehicles as long as you have the clear title in your name.</p>',
      localProofContent: '<h2>Find Us in Tampa</h2><p>We are conveniently located near Tampa\'s attractions, just minutes from Busch Gardens Tampa Bay and the Florida Aquarium. If you\'re taking I-275 through Hillsborough County, take Exit 32 (Ashley Drive) - we\'re easily accessible from the interstate. Serving all neighborhoods in Tampa including Ybor City and Hyde Park.</p><p><strong>Our Address:</strong> 1234 East Fowler Avenue, Tampa, FL 33612<br><strong>Phone:</strong> (813) 555-0198</p>',
      complianceContent: '<h2>Title Loan Laws in Florida - Tampa Area</h2><p>Tampa residents are protected by Florida Statutes Chapter 537 (Title Loan Act), administered by the Florida Office of Financial Regulation (OFR).</p><p><strong>Key Protections:</strong></p><ul><li>Maximum interest rate: 30% APR on loans under $2,000</li><li>24% APR on loans $2,000-$3,000</li><li>18% APR on loans exceeding $3,000</li><li>No minimum loan amount</li><li>Rollovers permitted with limitations</li><li>Clear written disclosure required</li><li>Right to pay off early without penalties</li><li>Repossession notice required</li></ul><p><strong>Disclaimer:</strong> For current information, contact the Florida Office of Financial Regulation at (850) 487-9687.</p>',
      faqs: [
        {
          question: 'Where is your Tampa location?',
          answer: 'Our Tampa branch is at 1234 East Fowler Avenue, easily accessible via I-275 Exit 32. Free parking available.'
        },
        {
          question: 'What documents do I need?',
          answer: 'Bring your vehicle title, government ID, proof of residence, and proof of income.'
        },
        {
          question: 'How fast is the process?',
          answer: 'Same-day decisions for qualified applicants. Cash within 24-48 hours for most customers.'
        },
        {
          question: 'Do you accept salvage titles?',
          answer: 'Yes! We accept all title types. Must be clear and in your name.'
        },
        {
          question: 'What are your Tampa hours?',
          answer: 'Monday-Friday 9 AM to 6 PM, Saturday 10 AM to 4 PM. Call (813) 555-0198.'
        }
      ],
      phoneNumber: '(813) 555-0198',
      metaTitle: 'Title Loans in Tampa, FL | Fast Cash for Hillsborough County',
      metaDescription: 'Quick title loans in Tampa near Busch Gardens. Serving Hillsborough County with same-day approval. Call (813) 555-0198.',
      status: 'published'
    },
    {
      title: 'Title Loans in Jacksonville, Florida',
      slug: 'jacksonville-fl',
      location: 'jacksonville-fl',
      statePage: floridaStatePage?.id,
      heroHeadline: 'Fast Title Loans in Jacksonville, Florida',
      heroSubheadline: 'Quick cash with your vehicle title in Duval County',
      mainContent: '<p>Welcome to FastCash Title Loans Jacksonville, your trusted source for fast cash. We provide title loans to Duval County residents with flexible terms and competitive rates. Whether you need emergency cash, we\'re here to help you.</p><p>Our Jacksonville location is conveniently positioned near the St. Johns River. We serve all neighborhoods across Jacksonville. We accept all types of vehicles as long as you have the clear title in your name.</p>',
      localProofContent: '<h2>Find Us in Jacksonville</h2><p>We are conveniently located near the St. Johns River, just minutes from the Museum of Science & History and the Riverside Historic District. If you\'re taking I-95 through Duval County, take Exit 365 (Park Street) - we\'re easily accessible. Serving all neighborhoods in Jacksonville including Downtown and Riverside.</p><p><strong>Our Address:</strong> 2100 Park Street, Jacksonville, FL 32204<br><strong>Phone:</strong> (904) 555-0187</p>',
      complianceContent: '<h2>Title Loan Laws in Florida - Jacksonville Area</h2><p>Jacksonville residents are protected by Florida Statutes Chapter 537 (Title Loan Act), administered by the Florida Office of Financial Regulation (OFR).</p><p><strong>Key Protections:</strong></p><ul><li>Maximum interest rate: 30% APR on loans under $2,000</li><li>24% APR on loans $2,000-$3,000</li><li>18% APR on loans exceeding $3,000</li><li>No minimum loan amount</li><li>Rollovers permitted with limitations</li><li>Clear written disclosure required</li><li>Right to pay off early without penalties</li><li>Repossession notice required</li></ul><p><strong>Disclaimer:</strong> For accurate information, contact the Florida Office of Financial Regulation at (850) 487-9687.</p>',
      faqs: [
        {
          question: 'Where is your Jacksonville location?',
          answer: 'Our Jacksonville branch is at 2100 Park Street, accessible via I-95 Exit 365. Free parking available.'
        },
        {
          question: 'What documents do I need?',
          answer: 'Bring your vehicle title, government ID, proof of residence, and proof of income.'
        },
        {
          question: 'How fast is the process?',
          answer: 'Same-day decisions for qualified applicants. Cash within 24-48 hours.'
        },
        {
          question: 'Do you accept salvage titles?',
          answer: 'Yes! All title types accepted if clear and in your name.'
        },
        {
          question: 'What are your hours?',
          answer: 'Monday-Friday 9 AM to 6 PM, Saturday 10 AM to 4 PM. Call (904) 555-0187.'
        }
      ],
      phoneNumber: '(904) 555-0187',
      metaTitle: 'Title Loans in Jacksonville, FL | Fast Cash in Duval County',
      metaDescription: 'Title loans in Jacksonville near the St. Johns River. Serving Duval County with quick approval. Call (904) 555-0187.',
      status: 'published'
    },
    {
      title: 'Title Loans in Fort Lauderdale, Florida',
      slug: 'fort-lauderdale-fl',
      location: 'fort-lauderdale-fl',
      statePage: floridaStatePage?.id,
      heroHeadline: 'Fast Title Loans in Fort Lauderdale, Florida',
      heroSubheadline: 'Quick cash loans with your vehicle title in Broward County',
      mainContent: '<p>Welcome to FastCash Title Loans Fort Lauderdale, your trusted source for fast cash. We provide title loans to Broward County residents with flexible terms and competitive rates. Whether you need emergency cash, we\'re here to help.</p><p>Our Fort Lauderdale location is conveniently positioned near Las Olas Boulevard. We serve all neighborhoods across Fort Lauderdale. We accept all types of vehicles as long as you have the clear title in your name.</p>',
      localProofContent: '<h2>Find Us in Fort Lauderdale</h2><p>We are conveniently located near Las Olas Boulevard shopping district and the Fort Lauderdale Riverwalk, just minutes from the beach and Bahia Mar Marina. If you\'re taking I-95 through Broward County, take Exit 29 (Las Olas Boulevard) - we\'re easily accessible. Serving all neighborhoods in Fort Lauderdale including Downtown and the Beach.</p><p><strong>Our Address:</strong> 1850 SE 10th Avenue, Fort Lauderdale, FL 33316<br><strong>Phone:</strong> (954) 555-0174</p>',
      complianceContent: '<h2>Title Loan Laws in Florida - Fort Lauderdale Area</h2><p>Fort Lauderdale residents are protected by Florida Statutes Chapter 537 (Title Loan Act), administered by the Florida Office of Financial Regulation (OFR).</p><p><strong>Key Protections:</strong></p><ul><li>Maximum interest rate: 30% APR on loans under $2,000</li><li>24% APR on loans $2,000-$3,000</li><li>18% APR on loans exceeding $3,000</li><li>No minimum loan amount</li><li>Rollovers permitted with limitations</li><li>Clear written disclosure required</li><li>Right to pay off early without penalties</li><li>Repossession notice required</li></ul><p><strong>Disclaimer:</strong> For current information, contact the Florida Office of Financial Regulation at (850) 487-9687.</p>',
      faqs: [
        {
          question: 'Where is your Fort Lauderdale location?',
          answer: 'Our Fort Lauderdale branch is at 1850 SE 10th Avenue, near Las Olas Boulevard, accessible via I-95 Exit 29. Free parking available.'
        },
        {
          question: 'What documents do I need?',
          answer: 'Bring your vehicle title, government ID, proof of residence, and proof of income.'
        },
        {
          question: 'How fast is the process?',
          answer: 'Same-day decisions for qualified applicants. Cash within 24-48 hours.'
        },
        {
          question: 'Do you accept salvage titles?',
          answer: 'Yes! We accept all title types if clear and in your name.'
        },
        {
          question: 'What are your hours?',
          answer: 'Monday-Friday 9 AM to 6 PM, Saturday 10 AM to 4 PM. Call (954) 555-0174.'
        }
      ],
      phoneNumber: '(954) 555-0174',
      metaTitle: 'Title Loans in Fort Lauderdale, FL | Fast Cash in Broward County',
      metaDescription: 'Title loans in Fort Lauderdale near Las Olas Boulevard. Serving Broward County. Call (954) 555-0174.',
      status: 'published'
    }
  ];

  // Create city pages
  for (const cityPageData of cityPagesData) {
    try {
      console.log(`Creating city page: ${cityPageData.title}...`);

      const existing = await p.find({
        collection: 'city-pages',
        where: {
          slug: { equals: cityPageData.slug }
        }
      });

      if (existing.totalDocs === 0) {
        const locationDoc = locations.docs.find(loc => loc.slug === cityPageData.location);

        if (!locationDoc) {
          console.warn(`Location not found: ${cityPageData.location}`);
          continue;
        }

        const created = await p.create({
          collection: 'city-pages',
          data: {
            ...cityPageData,
            location: locationDoc.id
          },
          req: {
            user: admin
          }
        });

        console.log(`✓ Created: ${cityPageData.title} (ID: ${created.id})`);
      } else {
        console.log(`✓ Already exists: ${cityPageData.title}`);
      }
    } catch (err) {
      console.error(`Error creating ${cityPageData.title}:`, err.message);
    }
  }

  console.log('Seed complete!');
  process.exit();
}

seed().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
