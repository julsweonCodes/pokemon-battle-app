export const dynamic = 'force-dynamic'
import { PrismaClient } from '@/prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
  const count = await prisma.test.count()

  return Response.json({ count })
}

export async function PUT() {
  const count = await prisma.test.count()

  return Response.json({ count })
}


export async function PATCH() {
  const count = await prisma.test.count()

  return Response.json({ count })
}


export async function POST() {
  const count = await prisma.test.count()

  return Response.json({ count })
}

export async function DELETE() {
  const count = await prisma.test.count()

  return Response.json({ count })
}

