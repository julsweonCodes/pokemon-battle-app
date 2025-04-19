export const dynamic = 'force-dynamic'
import { PrismaClient } from '@/prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
    const pokemons = await prisma.pokemon.findMany();
    return Response.json({ pokemons })
}

export async function POST(req: Request) {
    const body = await req.json();
    const { name, type, level } = body;

    const newPokemon = await prisma.pokemon.create({
        data: {
            pokemon_name: name,
            pokemon_type: type,
            level : parseInt(level)
        },
    });

    return Response.json(newPokemon);
}