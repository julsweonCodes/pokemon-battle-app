import { PrismaClient } from '@/prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
    const dictionary = await prisma.pokemonDictionary.findMany();

    return Response.json({ dictionary })
}

console.log(GET());