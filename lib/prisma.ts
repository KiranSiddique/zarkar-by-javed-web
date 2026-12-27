import { PrismaClient } from "@prisma/client";

// One client per server instance (avoids extra connections during dev hot reload).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getPrisma(): PrismaClient {
  globalForPrisma.prisma ??= new PrismaClient();
  return globalForPrisma.prisma;
}
