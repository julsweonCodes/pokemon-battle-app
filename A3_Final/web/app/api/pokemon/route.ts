import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // @ts-ignore
  if (!global.prisma) {
    // @ts-ignore
    global.prisma = new PrismaClient();
  }
  // @ts-ignore
  prisma = global.prisma;
}

export async function GET(request: Request) {
  try {
    console.log('[API /api/pokemon] Received GET request.');

    const dbPokemons = await prisma.pokemon.findMany({
        orderBy: [
            { battles_won: 'desc' }, 
            { battles_lost: 'asc' },
            { id: 'asc' } 
        ]
    });

    console.log(`[API /api/pokemon] Fetched ${dbPokemons.length} Pokémon from PostgreSQL.`);
    
    return NextResponse.json(dbPokemons);

  } catch (error) {
    console.error('[API /api/pokemon] Error fetching Pokémon:', error);
    return NextResponse.json({ error: 'Failed to fetch Pokémon data' }, { status: 500 });
  }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { pokemon_name, pokemon_type, image_url, skills, seed } = body;

        if (!pokemon_name || !pokemon_type) {
            return NextResponse.json({ error: 'Missing pokemon_name or pokemon_type' }, { status: 400 });
        }

        const pokemon_data = {
                pokemon_name: pokemon_name,
                level: 1,
                hit_points: 100,
                max_hit_points: 100,
                pokemon_type: pokemon_type,
                battles_won: 0,
                battles_lost: 0,
                image_url: image_url,
                skills: skills || [],
                seed: seed
        };

        const newPokemon = await prisma.pokemon.create({
            data: pokemon_data,
        });

        console.log(`[API /api/pokemon] Created Pokemon with ID ${newPokemon.id}`);
        return NextResponse.json(newPokemon);

    } catch (error) {
        console.error('[API /api/pokemon POST] Error creating pokemon:', error);
        if (error instanceof Error && (error as any).code === 'P2002') {
             return NextResponse.json({ error: `A Pokemon with that name already exists.` }, { status: 409 });
        }
        return NextResponse.json({ error: 'Failed to create pokemon' }, { status: 500 });
    }
}