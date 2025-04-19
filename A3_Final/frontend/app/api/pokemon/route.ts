export const dynamic = 'force-dynamic'
import { PrismaClient } from '@/prisma/generated'
import { PokemonSchema, type PokemonType } from '@/validation/jsonSchema/pokemon'

const prisma = new PrismaClient()

export async function GET() {
    const pokemons = await prisma.pokemon.findMany();
    return Response.json({ pokemons })
}

export async function POST(req: Request) {
    const body = await req.json() as typeof PokemonSchema._type;
    
    const newPokemon = await prisma.pokemon.create({
        data: {
            pokemon_name: body.name,
            pokemon_type: body.type,
            level: body.level,
            max_hit_points: body.maxHitPoints,
            hit_points: body.currentHitPoints,
            battles_won: body.battlesWon,
            battles_lost: body.battlesLost,
            image_url: body.image,
            skills: body.skills.map((skill: PokemonType['skills'][0]) => JSON.stringify(skill)),
            hp_skills: [], // Initialize with empty array as per schema
            movesperformed: [], // Initialize with empty array as per schema
        },
    });

    return Response.json(newPokemon);
}