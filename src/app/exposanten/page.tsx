import type { Metadata } from 'next'
import { getExhibitorsByPage } from '@/lib/repository'
import { ExhibitorenPageClient } from '@/components/ExhibitorenPageClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Exposanten',
  description: 'Overzicht van alle exposanten op Constructiebeurzen.nl',
  robots: { index: true, follow: true },
}

export default async function ExhibitorenPage() {
  const exhibitors = await getExhibitorsByPage()
  return <ExhibitorenPageClient exhibitors={exhibitors} />
}
