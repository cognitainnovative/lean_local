import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getExhibitorWithProducts } from '@/lib/repository'
import { ExhibitorDetailClient } from '@/components/ExhibitorDetailClient'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://constructiebeurzen.nl'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const exhibitor = await getExhibitorWithProducts(slug)
  if (!exhibitor) return {}

  const description = exhibitor.description
    || `${exhibitor.name} — exposant op Constructiebeurzen.nl`

  return {
    title: exhibitor.name,
    description,
    openGraph: {
      title: exhibitor.name,
      description,
      type: 'profile',
      images: exhibitor.logoUrl ? [{ url: exhibitor.logoUrl }] : [],
    },
    alternates: {
      canonical: `${SITE_URL}/exposanten/${slug}`,
    },
    robots: { index: true, follow: true },
  }
}

export default async function ExhibitorDetailPage({ params }: Props) {
  const { slug } = await params
  const exhibitor = await getExhibitorWithProducts(slug)
  if (!exhibitor) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: exhibitor.name,
    ...(exhibitor.description && { description: exhibitor.description }),
    ...(exhibitor.website && { url: exhibitor.website }),
    ...(exhibitor.logoUrl && { logo: exhibitor.logoUrl }),
    ...(exhibitor.products.length > 0 && {
      makesOffer: exhibitor.products.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: p.title,
          ...(p.description && { description: p.description }),
          ...(p.photoUrl && { image: p.photoUrl }),
        },
      })),
    }),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ExhibitorDetailClient exhibitor={exhibitor} />
    </>
  )
}
