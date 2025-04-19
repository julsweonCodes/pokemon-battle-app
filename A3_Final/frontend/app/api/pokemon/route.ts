export const dynamic = 'force-dynamic'
import { PrismaClient } from '@/prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
    const pokemons = await prisma.pokemon.findMany();
    return Response.json({ pokemons })
}



export async function POST(req: Request) {
    const body = await req.json();
    const { name, pokemonDict, level, type } = body;

    const newPokemon = await prisma.pokemon.create({
        data: {
            pokemon_name: name,
            level: Number(level),
            dictionary_id: Number(pokemonDict),
            pokemon_type: type
        },
    });

    return Response.json(newPokemon);
}