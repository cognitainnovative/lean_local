import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import { prisma } from '@/lib/db'
import type { Category, Exhibitor, ExhibitorDetail, SearchFilters, TradeShow } from '@/lib/types'

const tradeShowInclude = {
  venue: true,
  categories: { select: { id: true } },
  exhibitors: { select: { id: true } },
} as const

type RawTradeShow = {
  id: number
  name: string
  slug: string
  description: string
  longDescription: string
  startDate: string
  endDate: string
  website: string | null
  featured: boolean
  ticketPrice: string | null
  venue: { id: number; name: string; city: string; country: string; address: string }
  categories: { id: number }[]
  exhibitors: { id: number }[]
}

type RawExhibitor = {
  id: number
  name: string
  slug: string | null
  description: string | null
  companyWebsite: string | null
  boothNumber: string | null
  logoUrl: string | null
  exhibitorCategories: { categoryId: number }[]
}

function toTradeShow(ts: RawTradeShow): TradeShow {
  return {
    id: ts.id,
    name: ts.name,
    slug: ts.slug,
    description: ts.description,
    longDescription: ts.longDescription,
    startDate: ts.startDate,
    endDate: ts.endDate,
    venue: ts.venue,
    website: ts.website ?? undefined,
    featured: ts.featured,
    ticketPrice: ts.ticketPrice ?? undefined,
    categoryIds: ts.categories.map((c) => c.id),
    exhibitorIds: ts.exhibitors.map((e) => e.id),
  }
}

function toExhibitor(e: RawExhibitor): Exhibitor {
  return {
    id: e.id,
    name: e.name,
    slug: e.slug ?? '',
    description: e.description ?? '',
    website: e.companyWebsite ?? undefined,
    boothNumber: e.boothNumber ?? undefined,
    logoUrl: e.logoUrl ?? undefined,
    categoryIds: e.exhibitorCategories.map((ec) => ec.categoryId),
  }
}

function toCategory(c: { id: number; name: string; slug: string | null; description: string | null; icon: string | null }): Category {
  return { id: c.id, name: c.name, slug: c.slug ?? '', description: c.description ?? '', icon: c.icon ?? '' }
}

export const getCategories = unstable_cache(
  async (): Promise<Category[]> => {
    const rows = await prisma.category.findMany({
      where: { icon: { not: null }, slug: { not: null } },
      orderBy: { id: 'asc' },
    })
    return rows.map(toCategory)
  },
  ['categories'],
  { revalidate: 3600, tags: ['categories'] }
)

export async function getCategoryById(id: number): Promise<Category | undefined> {
  const row = await prisma.category.findUnique({ where: { id } })
  return row ? toCategory(row) : undefined
}

export const getCategoryBySlug = unstable_cache(
  async (slug: string): Promise<Category | undefined> => {
    const row = await prisma.category.findUnique({ where: { slug } })
    return row ? toCategory(row) : undefined
  },
  ['category-by-slug'],
  { revalidate: 3600, tags: ['categories'] }
)

const _getTradeShowsCached = unstable_cache(
  async (filterKey: string): Promise<TradeShow[]> => {
    const filters: SearchFilters = filterKey === '__all__' ? {} : JSON.parse(filterKey)
    const rows = await prisma.tradeShow.findMany({
      where: {
        ...(filters.categoryId && {
          categories: { some: { id: filters.categoryId } },
        }),
        ...(filters.upcoming && {
          endDate: { gte: new Date().toISOString().split('T')[0] },
        }),
        ...(filters.query && {
          OR: [
            { name: { contains: filters.query, mode: 'insensitive' } },
            { description: { contains: filters.query, mode: 'insensitive' } },
            { venue: { city: { contains: filters.query, mode: 'insensitive' } } },
          ],
        }),
      },
      include: tradeShowInclude,
    })
    return rows.map(toTradeShow)
  },
  ['trade-shows'],
  { revalidate: 3600, tags: ['trade-shows'] }
)

export async function getTradeShows(filters?: SearchFilters): Promise<TradeShow[]> {
  const hasFilters = filters && Object.values(filters).some(Boolean)
  return _getTradeShowsCached(hasFilters ? JSON.stringify(filters) : '__all__')
}

export const getFeaturedTradeShows = unstable_cache(
  async (): Promise<TradeShow[]> => {
    const rows = await prisma.tradeShow.findMany({
      where: { featured: true },
      include: tradeShowInclude,
    })
    return rows.map(toTradeShow)
  },
  ['featured-shows'],
  { revalidate: 3600, tags: ['trade-shows'] }
)

const _getTradeShowBySlugCached = unstable_cache(
  async (slug: string): Promise<TradeShow | undefined> => {
    const row = await prisma.tradeShow.findUnique({ where: { slug }, include: tradeShowInclude })
    return row ? toTradeShow(row) : undefined
  },
  ['trade-show-by-slug'],
  { revalidate: 3600, tags: ['trade-shows'] }
)

export const getTradeShowBySlug = cache(_getTradeShowBySlugCached)

export const getExhibitorsByIds = unstable_cache(
  async (ids: number[]): Promise<Exhibitor[]> => {
    const rows = await prisma.exhibitor.findMany({
      where: { id: { in: ids } },
      include: { exhibitorCategories: { select: { categoryId: true } } },
    })
    return rows.map(toExhibitor)
  },
  ['exhibitors-by-ids'],
  { revalidate: 3600, tags: ['exhibitors'] }
)

export const getExhibitorBySlug = unstable_cache(
  async (slug: string): Promise<Exhibitor | undefined> => {
    const row = await prisma.exhibitor.findUnique({
      where: { slug },
      include: { exhibitorCategories: { select: { categoryId: true } } },
    })
    return row ? toExhibitor(row) : undefined
  },
  ['exhibitor-by-slug'],
  { revalidate: 3600, tags: ['exhibitors'] }
)

export const getExhibitorWithProducts = unstable_cache(
  async (slug: string): Promise<ExhibitorDetail | undefined> => {
    const row = await prisma.exhibitor.findUnique({
      where: { slug },
      include: {
        exhibitorCategories: { select: { categoryId: true } },
        products: {
          take: 15,
          orderBy: { id: 'asc' },
          include: {
            photos: { take: 1, select: { photoUrl: true } },
          },
        },
      },
    })
    if (!row) return undefined
    return {
      id: row.id,
      name: row.name,
      slug: row.slug ?? '',
      description: row.description ?? '',
      website: row.companyWebsite ?? undefined,
      logoUrl: row.logoUrl ?? undefined,
      boothNumber: row.boothNumber ?? undefined,
      telephone: row.telephone ?? undefined,
      countryRegion: row.countryRegion ?? undefined,
      categoryIds: row.exhibitorCategories.map((ec) => ec.categoryId),
      products: row.products.map((p) => ({
        id: p.id,
        title: p.title,
        description: p.description ?? '',
        photoUrl: p.photos[0]?.photoUrl ?? undefined,
      })),
    }
  },
  ['exhibitor-with-products'],
  { revalidate: 3600, tags: ['exhibitors'] }
)

export const getCategoriesByIds = unstable_cache(
  async (ids: number[]): Promise<Category[]> => {
    const rows = await prisma.category.findMany({ where: { id: { in: ids } } })
    return rows.map(toCategory)
  },
  ['categories-by-ids'],
  { revalidate: 3600, tags: ['categories'] }
)

export const getStats = unstable_cache(
  async (): Promise<{ shows: number; exhibitors: number; sectors: number }> => {
    const [shows, exhibitors, sectors] = await Promise.all([
      prisma.tradeShow.count(),
      prisma.exhibitor.count({
        where: { deletedAt: null, logoUrl: { not: null }, products: { some: {} } },
      }),
      prisma.category.count({ where: { icon: { not: null }, slug: { not: null } } }),
    ])
    return { shows, exhibitors, sectors }
  },
  ['stats'],
  { revalidate: 3600, tags: ['trade-shows', 'exhibitors', 'categories'] }
)

export const getExhibitorsByPage = unstable_cache(
  async (): Promise<Exhibitor[]> => {
    const rows = await prisma.exhibitor.findMany({
      where: {
        slug: { not: null },
        deletedAt: null,
        logoUrl: { not: null },
        products: { some: {} },
      },
      orderBy: { name: 'asc' },
      take: 120,
      include: { exhibitorCategories: { select: { categoryId: true } } },
    })
    return rows.map(toExhibitor)
  },
  ['exhibitors-page'],
  { revalidate: 3600, tags: ['exhibitors'] }
)
