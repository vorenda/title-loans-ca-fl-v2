# CMS Data Scripts

This directory contains scripts for seeding and verifying Payload CMS data.

## Prerequisites

- Dev server must be running: `npm run dev`
- Environment variables must be set in `.env` file

## Available Scripts

### Seed All Data

Populates the CMS with all required data including services, state pages, city pages, and locations.

```bash
# Make sure dev server is running first
npm run dev

# In another terminal, run the seed script
export DATABASE_URI="postgresql://postgres:postgres@localhost:54329/payload"
export PAYLOAD_SECRET="c6d0476e0dbff3f32a7e0fbea98d711e730e2eef54652258fe4cd0535229ad83"
npx tsx src/scripts/seed-all-data.ts
```

**What it does:**
- Creates 8 title loan services (Car, Motorcycle, RV, Truck, Bad Credit, Same Day, Online, Refinancing)
- Creates 2 state pages (California and Florida) with compliance information
- Creates 10 locations with local facts (5 CA cities, 5 FL cities)
- Creates 10 city pages with Anti-Doorway content

**Output:**
```
✅ SEED COMPLETE!
   📦 Services: 8
   📍 State Pages: 2
   📍 Locations: 10
   🏙️ City Pages: 10
   TOTAL RECORDS: 30
```

### Verify Data

Checks that all expected data exists in the CMS.

```bash
export DATABASE_URI="postgresql://postgres:postgres@localhost:54329/payload"
export PAYLOAD_SECRET="c6d0476e0dbff3f32a7e0fbea98d711e730e2eef54652258fe4cd0535229ad83"
npx tsx src/scripts/verify-data.ts
```

**Output:**
```
📊 CMS Data Summary:
   Services: 8
   State Pages: 2
   City Pages: 10
   Locations: 10
   TOTAL: 30

✅ All data verified successfully!
```

## Troubleshooting

### Error: "missing secret key"

Make sure you export the environment variables before running the scripts:
```bash
export DATABASE_URI="postgresql://postgres:postgres@localhost:54329/payload"
export PAYLOAD_SECRET="c6d0476e0dbff3f32a7e0fbea98d711e730e2eef54652258fe4cd0535229ad83"
```

### Dev server not running

Start the dev server in a separate terminal:
```bash
npm run dev
```

### Database connection error

Verify the database is running and accessible at `localhost:54329`.

## Data Structure

### Services
- 8 title loan service types
- Each includes: name, slug, description, benefits, eligibility, FAQs, APR ranges

### State Pages
- California (CA) - 30% APR cap, DFPI regulated
- Florida (FL) - Tiered APR caps, OFR regulated
- Each includes: compliance info, consumer protections, regulatory body details

### Locations
- 10 cities (5 CA, 5 FL)
- Each includes: landmarks, highways, area codes, local facts, coordinates

### City Pages
- 10 Anti-Doorway city pages
- Each includes: local proof content, all services, compliance disclaimers, FAQs, local phone numbers

## Files

- `seed-all-data.ts` - Populates CMS with all data
- `verify-data.ts` - Verifies data exists and counts match
- `README.md` - This file
