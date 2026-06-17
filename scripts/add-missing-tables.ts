/**
 * Adds ONLY what is missing from the Canton Fair DB:
 *   - slug column to exhibitors and categories
 *   - icon + description columns to categories
 *   - venues table (new)
 *   - trade_shows table (new)
 *   - _TradeShowCategories junction table (Prisma implicit M2M)
 *   - _TradeShowExhibitors junction table (Prisma implicit M2M)
 *
 * All statements are idempotent (IF NOT EXISTS). No existing tables are touched.
 *
 *   tsx scripts/add-missing-tables.ts
 */

import { Client } from 'pg'
import * as fs from 'fs'

async function main() {
  const envFile = fs.readFileSync('.env', 'utf8')
  const dbUrl = envFile.match(/^DATABASE_URL=(.+)$/m)?.[1]?.trim()
  if (!dbUrl) { console.error('DATABASE_URL not found in .env'); process.exit(1) }

  const c = new Client({ connectionString: dbUrl })
  await c.connect()
  console.log('Connected.')

  const run = async (label: string, sql: string) => {
    await c.query(sql)
    console.log(`  ✓ ${label}`)
  }

  // ── exhibitors ──────────────────────────────────────────────────────────────
  await run(
    'exhibitors.slug column',
    `ALTER TABLE exhibitors ADD COLUMN IF NOT EXISTS slug VARCHAR(255)`
  )
  await run(
    'exhibitors.slug unique index (nulls allowed)',
    `CREATE UNIQUE INDEX IF NOT EXISTS exhibitors_slug_key ON exhibitors(slug) WHERE slug IS NOT NULL`
  )

  // ── categories ──────────────────────────────────────────────────────────────
  await run(
    'categories.slug column',
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS slug VARCHAR(255)`
  )
  await run(
    'categories.slug unique index (nulls allowed)',
    `CREATE UNIQUE INDEX IF NOT EXISTS categories_slug_key ON categories(slug) WHERE slug IS NOT NULL`
  )
  await run(
    'categories.icon column',
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS icon VARCHAR(100)`
  )
  await run(
    'categories.description column',
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS description TEXT`
  )

  // ── venues (new table) ──────────────────────────────────────────────────────
  await run('venues table', `
    CREATE TABLE IF NOT EXISTS venues (
      id          SERIAL PRIMARY KEY,
      name        VARCHAR(255) NOT NULL,
      city        VARCHAR(255) NOT NULL,
      country     VARCHAR(255) NOT NULL,
      address     VARCHAR(255) NOT NULL,
      created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
      updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    )
  `)

  // ── trade_shows (new table) ─────────────────────────────────────────────────
  await run('trade_shows table', `
    CREATE TABLE IF NOT EXISTS trade_shows (
      id               SERIAL PRIMARY KEY,
      name             VARCHAR(255) NOT NULL,
      slug             VARCHAR(255) NOT NULL UNIQUE,
      description      TEXT        NOT NULL,
      long_description TEXT        NOT NULL,
      start_date       VARCHAR(20) NOT NULL,
      end_date         VARCHAR(20) NOT NULL,
      venue_id         INTEGER     NOT NULL REFERENCES venues(id),
      website          VARCHAR(500),
      featured         BOOLEAN     NOT NULL DEFAULT FALSE,
      ticket_price     VARCHAR(100),
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `)

  // ── Prisma implicit M2M junction tables ─────────────────────────────────────
  await run('_TradeShowCategories junction table', `
    CREATE TABLE IF NOT EXISTS "_TradeShowCategories" (
      "A" INTEGER NOT NULL REFERENCES trade_shows(id) ON DELETE CASCADE ON UPDATE CASCADE,
      "B" INTEGER NOT NULL REFERENCES categories(id)  ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT "_TradeShowCategories_AB_pkey" PRIMARY KEY ("A","B")
    )
  `)
  await run(
    '_TradeShowCategories B index',
    `CREATE INDEX IF NOT EXISTS "_TradeShowCategories_B_index" ON "_TradeShowCategories"("B")`
  )

  await run('_TradeShowExhibitors junction table', `
    CREATE TABLE IF NOT EXISTS "_TradeShowExhibitors" (
      "A" INTEGER NOT NULL REFERENCES trade_shows(id) ON DELETE CASCADE ON UPDATE CASCADE,
      "B" INTEGER NOT NULL REFERENCES exhibitors(id)  ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT "_TradeShowExhibitors_AB_pkey" PRIMARY KEY ("A","B")
    )
  `)
  await run(
    '_TradeShowExhibitors B index',
    `CREATE INDEX IF NOT EXISTS "_TradeShowExhibitors_B_index" ON "_TradeShowExhibitors"("B")`
  )

  await c.end()
  console.log('\nAll done. DB is ready.')
}

main().catch(e => { console.error('\nFailed:', e.message); process.exit(1) })
