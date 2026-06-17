/**
 * Populates slug for every category and exhibitor that doesn't have one yet.
 * Safe to re-run — skips rows that already have a slug.
 *
 *   tsx scripts/populate-slugs.ts
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

async function uniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>,
): Promise<string> {
  let candidate = base
  let counter = 2
  while (await exists(candidate)) {
    candidate = `${base}-${counter++}`
  }
  return candidate
}

async function populateCategories() {
  const rows = await prisma.category.findMany({ where: { slug: null } })
  console.log(`[categories] ${rows.length} without slug`)
  let done = 0
  for (const row of rows) {
    const base = slugify(row.name || `category-${row.id}`)
    const slug = await uniqueSlug(base, async (s) => {
      const hit = await prisma.category.findUnique({ where: { slug: s } })
      return hit !== null
    })
    await prisma.category.update({ where: { id: row.id }, data: { slug } })
    done++
    if (done % 10 === 0) process.stdout.write('.')
  }
  console.log(`\n  ✓ ${done} category slugs populated.`)
}

async function populateExhibitors() {
  const rows = await prisma.exhibitor.findMany({ where: { slug: null } })
  console.log(`[exhibitors] ${rows.length} without slug`)
  let done = 0
  for (const row of rows) {
    const base = slugify(row.name || `exhibitor-${row.id}`)
    const slug = await uniqueSlug(base, async (s) => {
      const hit = await prisma.exhibitor.findUnique({ where: { slug: s } })
      return hit !== null
    })
    await prisma.exhibitor.update({ where: { id: row.id }, data: { slug } })
    done++
    if (done % 50 === 0) process.stdout.write('.')
  }
  console.log(`\n  ✓ ${done} exhibitor slugs populated.`)
}

async function main() {
  await populateCategories()
  await populateExhibitors()
  console.log('Done.')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
