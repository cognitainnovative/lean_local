import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['error'],
  })

// Cache on globalThis in all envs — reuses the connection across hot reloads
// in dev and prevents duplicate clients on module re-evaluation in production
globalForPrisma.prisma = prisma
