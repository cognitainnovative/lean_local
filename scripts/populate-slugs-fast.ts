/**
 * Fast slug backfill — generates slugs in memory, writes in batches of 500.
 * Completes in ~30 seconds vs hours for the row-by-row version.
 *
 *   npx tsx scripts/populate-slugs-fast.ts
 */

import { Client } from 'pg'

const client = new Client({ connectionString: process.env.DATABASE_URL })

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'item'
}

function buildUniqueSlugs(
  rows: Array<{ id: number; name: string }>,
  existingSlugs: Set<string>,
): Array<{ id: number; slug: string }> {
  const seen = new Set(existingSlugs)
  return rows.map(({ id, name }) => {
    const base = slugify(name || String(id))
    let candidate = base
    let counter = 2
    while (seen.has(candidate)) {
      candidate = `${base}-${counter++}`
    }
    seen.add(candidate)
    return { id, slug: candidate }
  })
}

async function patchTable(
  table: string,
  label: string,
) {
  // 1. Load all rows that still need a slug
  const { rows: missing } = await client.query<{ id: number; name: string }>(
    `SELECT id, name FROM ${table} WHERE slug IS NULL ORDER BY id`,
  )
  console.log(`[${label}] ${missing.length} rows need a slug`)
  if (missing.length === 0) return

  // 2. Load all slugs already in the table to avoid collisions
  const { rows: existing } = await client.query<{ slug: string }>(
    `SELECT slug FROM ${table} WHERE slug IS NOT NULL`,
  )
  const existingSlugs = new Set(existing.map((r) => r.slug))

  // 3. Generate all slugs in memory
  const updates = buildUniqueSlugs(missing, existingSlugs)

  // 4. Write in batches of 500 using a single VALUES update per batch
  const BATCH = 500
  let done = 0
  for (let i = 0; i < updates.length; i += BATCH) {
    const batch = updates.slice(i, i + BATCH)
    // Build: UPDATE t SET slug = v.slug FROM (VALUES (id,'slug'), ...) AS v(id,slug) WHERE t.id = v.id
    const values = batch
      .map((_, j) => `($${j * 2 + 1}::int, $${j * 2 + 2})`)
      .join(', ')
    const params = batch.flatMap(({ id, slug }) => [id, slug])
    await client.query(
      `UPDATE ${table} SET slug = v.slug
       FROM (VALUES ${values}) AS v(id, slug)
       WHERE ${table}.id = v.id AND ${table}.slug IS NULL`,
      params,
    )
    done += batch.length
    process.stdout.write(`\r  ${done}/${updates.length}`)
  }
  console.log(`\n  ✓ ${done} slugs written to ${table}`)
}

async function main() {
  await client.connect()
  console.log('Connected.\n')

  await patchTable('categories', 'categories')
  await patchTable('exhibitors', 'exhibitors')

  console.log('\nDone.')
}

main()
  .catch((e) => { console.error('\nFailed:', e.message); process.exit(1) })
  .finally(() => client.end())
