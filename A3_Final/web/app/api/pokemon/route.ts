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