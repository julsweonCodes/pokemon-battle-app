export const dynamic = 'force-dynamic'
import { PrismaClient } from '@/prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
  const count = await prisma.test.count()

  return Response.json({ count })
}
