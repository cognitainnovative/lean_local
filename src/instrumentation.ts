// Runs once when the Next.js server boots (before the first request).
// Pre-connects Prisma and warms the unstable_cache for every page so the
// first real user request is served from cache, not from a cold DB hit.
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    try {
      const { prisma } = await import('@/lib/db')
      const { getCategories, getFeaturedTradeShows, getTradeShows } = await import(
        '@/lib/repository'
      )
      await prisma.$connect()
      await Promise.all([getCategories(), getFeaturedTradeShows(), getTradeShows()])
    } catch {
      // Non-fatal — server still starts even if DB is unreachable at boot
    }
  }
}
