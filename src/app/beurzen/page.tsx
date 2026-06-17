import type { Metadata } from 'next'
import { getTradeShows, getCategories, getCategoryBySlug } from '@/lib/repository'
import { BeurzenPageClient } from '@/components/BeurzenPageClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = { title: 'Alle Beurzen' }

type Props = {
  searchParams: Promise<{ query?: string; category?: string; upcoming?: string }>
}

export default async function BeurzenPage({ searchParams }: Props) {
  const params = await searchParams
  const { query, category, upcoming } = params

  const [categories, selectedCategory] = await Promise.all([
    getCategories(),
    category ? getCategoryBySlug(category) : Promise.resolve(undefined),
  ])

  const shows = await getTradeShows({
    query,
    categoryId: selectedCategory?.id,
    upcoming: upcoming === '1',
  })

  return (
    <BeurzenPageClient
      shows={shows}
      categories={categories}
      selectedCategory={selectedCategory}
      upcomingActive={upcoming === '1'}
      query={query}
      currentCategorySlug={category}
    />
  )
}
