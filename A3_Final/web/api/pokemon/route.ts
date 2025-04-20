export const dynamic = 'force-dynamic'
import { POKEMON_LIST } from '../../constants/pokemon'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
export async function GET() {
    try {
        const pokemons = await prisma.pokemon.findMany();
        console.log('Fetched pokemons:', pokemons);
        return Response.json({ pokemons });
    } catch (error) {
        console.error('Detailed error fetching Pokemon:', error);
        return new Response(
            JSON.stringify({ 
                error: 'Failed to fetch Pokemon', 
                details: error instanceof Error ? error.message : String(error) 
            }), 
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { pokemon_name, skills } = body;

        const pokemonData = POKEMON_LIST.find(p => p.name === pokemon_name);
        if (!pokemonData) {
            return new Response(JSON.stringify({ error: 'Invalid Pokemon name' }), { status: 400 });
        }

        const newPokemon = await prisma.pokemon.create({
            data: {
                pokemon_name: pokemonData.name,
                pokemon_type: pokemonData.type,
                level: 1,
                hit_points: 100,
                max_hit_points: 100,
                battles_won: 0,
                battles_lost: 0,
                image_url: pokemonData.image_url,
                skills: skills
            }
        });

        return Response.json(newPokemon);
    } catch (error) {
        console.error('Error creating Pokemon:', error);
        return Response.json({ error: 'Failed to create Pokemon', details: error }, { status: 500 });
    }
}