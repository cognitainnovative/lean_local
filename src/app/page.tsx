import { getFeaturedTradeShows, getCategories, getStats } from '@/lib/repository'
import { HomePageClient } from '@/components/HomePageClient'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [featured, cats, stats] = await Promise.all([
    getFeaturedTradeShows(),
    getCategories(),
    getStats(),
  ])
  return <HomePageClient featured={featured} cats={cats} stats={stats} />
}
