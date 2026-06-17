/**
 * Migrates exhibitors and categories from the Canton Fair DB into the
 * Constructiebeurzen DB.
 *
 * Usage:
 *   CANTON_FAIR_DATABASE_URL="postgresql://..." tsx scripts/migrate-canton-fair.ts
 *
 * The script is idempotent: it upserts by slug so it can be re-run safely.
 */

import { Client } from 'pg'
import { PrismaClient } from '@prisma/client'

const CANTON_FAIR_URL = process.env.CANTON_FAIR_DATABASE_URL
if (!CANTON_FAIR_URL) {
  console.error('Error: CANTON_FAIR_DATABASE_URL env var is required.')
  process.exit(1)
}

const source = new Client({ connectionString: CANTON_FAIR_URL })
const target = new PrismaClient()

// ─── helpers ────────────────────────────────────────────────────────────────

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

/** Ensures a slug is unique within the given set; appends -2, -3, … if needed. */
function uniqueSlug(base: string, seen: Set<string>): string {
  let candidate = base
  let counter = 2
  while (seen.has(candidate)) {
    candidate = `${base}-${counter++}`
  }
  seen.add(candidate)
  return candidate
}

// ─── Canton Fair row types ───────────────────────────────────────────────────

type CFCategory = {
  id: number
  name: string
  phase: number | null
  phase_label: string | null
}

type CFExhibitor = {
  id: number
  name: string
  description: string | null
  company_website: string | null
  booth_number: string | null
  hall: string | null
  floor: string | null
  logo_url: string | null
  country_region: string | null
  email: string
  telephone: string | null
  deleted_at: Date | null
}

type CFExhibitorCategory = {
  exhibitor_id: number
  category_id: number
}

// ─── main ────────────────────────────────────────────────────────────────────

async function main() {
  await source.connect()
  console.log('Connected to Canton Fair DB.')

  // ── 1. Migrate categories ─────────────────────────────────────────────────
  console.log('\n[1/3] Migrating categories...')
  const { rows: cfCategories } = await source.query<CFCategory>(
    'SELECT id, name, phase, phase_label FROM categories ORDER BY id'
  )

  const categoryIdMap = new Map<number, number>() // canton id → our id
  const categorySlugs = new Set<string>()

  for (const cf of cfCategories) {
    const slug = uniqueSlug(slugify(cf.name || `category-${cf.id}`), categorySlugs)

    const row = await target.category.upsert({
      where: { slug },
      update: {
        name: cf.name,
        phase: cf.phase,
        phaseLabel: cf.phase_label,
      },
      create: {
        name: cf.name,
        slug,
        phase: cf.phase,
        phaseLabel: cf.phase_label,
      },
    })

    categoryIdMap.set(cf.id, row.id)
    process.stdout.write('.')
  }
  console.log(`\n  ✓ ${cfCategories.length} categories migrated.`)

  // ── 2. Migrate exhibitors (skip soft-deleted) ─────────────────────────────
  console.log('\n[2/3] Migrating exhibitors...')
  const { rows: cfExhibitors } = await source.query<CFExhibitor>(
    `SELECT id, name, description, company_website, booth_number, hall, floor,
            logo_url, country_region, email, telephone, deleted_at
     FROM exhibitors
     WHERE deleted_at IS NULL
     ORDER BY id`
  )

  const exhibitorIdMap = new Map<number, number>() // canton id → our id
  const exhibitorSlugs = new Set<string>()

  for (const cf of cfExhibitors) {
    const slug = uniqueSlug(slugify(cf.name || `exhibitor-${cf.id}`), exhibitorSlugs)

    const row = await target.exhibitor.upsert({
      where: { slug },
      update: {
        name: cf.name,
        description: cf.description,
        companyWebsite: cf.company_website,
        boothNumber: cf.booth_number,
        hall: cf.hall,
        floor: cf.floor,
        logoUrl: cf.logo_url,
        countryRegion: cf.country_region,
        email: cf.email || '',
        telephone: cf.telephone,
      },
      create: {
        name: cf.name,
        slug,
        description: cf.description,
        companyWebsite: cf.company_website,
        boothNumber: cf.booth_number,
        hall: cf.hall,
        floor: cf.floor,
        logoUrl: cf.logo_url,
        countryRegion: cf.country_region,
        email: cf.email || '',
        telephone: cf.telephone,
      },
    })

    exhibitorIdMap.set(cf.id, row.id)
    process.stdout.write('.')
  }
  console.log(`\n  ✓ ${cfExhibitors.length} exhibitors migrated.`)

  // ── 3. Migrate exhibitor ↔ category links ─────────────────────────────────
  console.log('\n[3/3] Migrating exhibitor–category links...')
  const { rows: cfLinks } = await source.query<CFExhibitorCategory>(
    'SELECT exhibitor_id, category_id FROM exhibitor_categories'
  )

  let linked = 0
  let skipped = 0

  // Group by exhibitor for efficient set operations
  const linksByExhibitor = new Map<number, number[]>()
  for (const link of cfLinks) {
    const existing = linksByExhibitor.get(link.exhibitor_id) ?? []
    existing.push(link.category_id)
    linksByExhibitor.set(link.exhibitor_id, existing)
  }

  for (const [cfExhibitorId, cfCategoryIds] of linksByExhibitor) {
    const ourExhibitorId = exhibitorIdMap.get(cfExhibitorId)
    if (!ourExhibitorId) { skipped++; continue } // was soft-deleted

    const ourCategoryIds = cfCategoryIds
      .map((cid) => categoryIdMap.get(cid))
      .filter((id): id is number => id !== undefined)

    if (ourCategoryIds.length === 0) { skipped++; continue }

    await target.exhibitorCategory.deleteMany({ where: { exhibitorId: ourExhibitorId } })
    await target.exhibitorCategory.createMany({
      data: ourCategoryIds.map((categoryId) => ({ exhibitorId: ourExhibitorId, categoryId })),
      skipDuplicates: true,
    })
    linked++
  }

  console.log(`  ✓ ${linked} exhibitors linked to categories (${skipped} skipped).`)

  console.log('\nMigration complete.')
  console.log('Note: trade_shows and venues must be seeded separately — they do not exist in the Canton Fair DB.')
}

main()
  .catch((e) => {
    console.error('\nMigration failed:', e.message)
    process.exit(1)
  })
  .finally(async () => {
    await source.end()
    await target.$disconnect()
  })
