export const dynamic = 'force-dynamic'
import { PrismaClient } from '../../../prisma/generated'

const prisma = new PrismaClient()

export async function GET() {
    const pokemons = await prisma.pokemon.findMany();
    return Response.json({ pokemons })
}

export async function POST(req: Request) {
    const body = await req.json();
    const { name, type, image_url, skills } = body;

    const count = await prisma.pokemon.count();
    const newPokemon = await prisma.pokemon.create({
        data: {
            id: count + 1,
            pokemon_name: name,
            level: 0,
            pokemon_type: type,
            battles_won: 0,
            battles_lost: 0,
            image_url: image_url,
            skills: skills
        },
    });

    return Response.json(newPokemon);
}