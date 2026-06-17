import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import {
  getTradeShows,
  getTradeShowBySlug,
  getExhibitorsByIds,
  getCategoriesByIds,
} from '@/lib/repository'
import { ShowDetailClient } from '@/components/ShowDetailClient'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const shows = await getTradeShows()
    return shows.map((ts) => ({ slug: ts.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const show = await getTradeShowBySlug(slug)
  if (!show) return {}
  return { title: show.name, description: show.description }
}

export default async function TradeShowDetailPage({ params }: Props) {
  const { slug } = await params
  const show = await getTradeShowBySlug(slug)
  if (!show) notFound()

  const [exhibitors, categories] = await Promise.all([
    getExhibitorsByIds(show.exhibitorIds),
    getCategoriesByIds(show.categoryIds),
  ])

  return <ShowDetailClient show={show} exhibitors={exhibitors} categories={categories} />
}
