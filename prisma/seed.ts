import { PrismaClient } from '@prisma/client'
import { categories } from '../src/data/categories'
import { exhibitors } from '../src/data/exhibitors'
import { tradeshows } from '../src/data/tradeshows'

const prisma = new PrismaClient()

async function main() {
  // 1. Categories (upsert by slug)
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, icon: cat.icon },
      create: { name: cat.name, slug: cat.slug, description: cat.description, icon: cat.icon },
    })
  }

  // 2. Venues (upsert by name — venues have no natural slug)
  const venueMap = new Map<string, number>()
  for (const ts of tradeshows) {
    const v = ts.venue
    const existing = await prisma.venue.findFirst({ where: { name: v.name, city: v.city } })
    if (existing) {
      venueMap.set(v.name, existing.id)
    } else {
      const created = await prisma.venue.create({
        data: { name: v.name, city: v.city, country: v.country, address: v.address },
      })
      venueMap.set(v.name, created.id)
    }
  }

  // 3. Exhibitors (upsert by slug, then set category links via ExhibitorCategory)
  for (const ex of exhibitors) {
    const exhibitor = await prisma.exhibitor.upsert({
      where: { slug: ex.slug },
      update: {
        name: ex.name,
        description: ex.description,
        companyWebsite: ex.website ?? null,
        boothNumber: ex.boothNumber ?? null,
      },
      create: {
        name: ex.name,
        slug: ex.slug,
        description: ex.description,
        companyWebsite: ex.website ?? null,
        boothNumber: ex.boothNumber ?? null,
      },
    })
    const catIds = await resolveCategorySlugs(ex.categorySlugs)
    await prisma.exhibitorCategory.deleteMany({ where: { exhibitorId: exhibitor.id } })
    await prisma.exhibitorCategory.createMany({
      data: catIds.map((c) => ({ exhibitorId: exhibitor.id, categoryId: c.id })),
      skipDuplicates: true,
    })
  }

  // 4. TradeShows (upsert by slug — categories/exhibitors use implicit M2M)
  for (const ts of tradeshows) {
    const venueId = venueMap.get(ts.venue.name)
    if (!venueId) throw new Error(`Venue not found for tradeshow: ${ts.name}`)
    const catIds = await resolveCategorySlugs(ts.categorySlugs)
    const exIds = await resolveExhibitorSlugs(ts.exhibitorSlugs)

    await prisma.tradeShow.upsert({
      where: { slug: ts.slug },
      update: {
        name: ts.name,
        description: ts.description,
        longDescription: ts.longDescription,
        startDate: ts.startDate,
        endDate: ts.endDate,
        venueId,
        website: ts.website ?? null,
        featured: ts.featured,
        ticketPrice: ts.ticketPrice ?? null,
        categories: { set: catIds },
        exhibitors: { set: exIds },
      },
      create: {
        name: ts.name,
        slug: ts.slug,
        description: ts.description,
        longDescription: ts.longDescription,
        startDate: ts.startDate,
        endDate: ts.endDate,
        venueId,
        website: ts.website ?? null,
        featured: ts.featured,
        ticketPrice: ts.ticketPrice ?? null,
        categories: { connect: catIds },
        exhibitors: { connect: exIds },
      },
    })
  }

  console.log('Seed complete: categories, venues, exhibitors, tradeshows loaded.')
}

async function resolveCategorySlugs(slugs: string[]) {
  const rows = await prisma.category.findMany({
    where: { slug: { in: slugs } },
    select: { id: true },
  })
  return rows.map((r) => ({ id: r.id }))
}

async function resolveExhibitorSlugs(slugs: string[]) {
  const rows = await prisma.exhibitor.findMany({
    where: { slug: { in: slugs } },
    select: { id: true },
  })
  return rows.map((r) => ({ id: r.id }))
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
