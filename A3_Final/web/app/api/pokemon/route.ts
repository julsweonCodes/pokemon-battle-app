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

    // Set cache control headers
    const headers = new Headers({
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });

    const dbPokemons = await prisma.pokemon.findMany({
        // @ts-ignore - Temporarily ignore potential type error after migration/generation
        where: { is_archived: false }, 
        orderBy: [
            { battles_won: 'desc' }, 
            { battles_lost: 'asc' },
            { id: 'asc' } 
        ]
    });

    console.log(`[API /api/pokemon] Fetched ${dbPokemons.length} non-archived Pokémon from PostgreSQL.`, { 
      ids: dbPokemons.map(p => p.id),
      fields: dbPokemons.length > 0 ? Object.keys(dbPokemons[0]) : [] 
    });
    
    return NextResponse.json(dbPokemons, { headers });

  } catch (error) {
    console.error('[API /api/pokemon] Error fetching Pokémon:', error);
    
    try {
      // Emergency fallback - try to query again with minimal fields
      console.log('[API /api/pokemon] Attempting fallback query...');
      const fallbackPokemon = await prisma.pokemon.findMany({
        select: {
          id: true,
          pokemon_name: true,
          pokemon_type: true,
          level: true,
          image_url: true,
          skills: true
        }
      });
      
      console.log(`[API /api/pokemon] Fallback query returned ${fallbackPokemon.length} Pokemon`);
      return NextResponse.json(fallbackPokemon);
    } catch (fallbackError) {
      console.error('[API /api/pokemon] Fallback query also failed:', fallbackError);
      // Return empty array instead of error to prevent breaking the client
      return NextResponse.json([], { status: 200 });
    }
  }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { pokemon_name, pokemon_type, image_url, skills } = body;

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
                is_archived: false,
                instance_name: `${pokemon_name.toLowerCase().replace(/\s+/g, '-')}-temp` // We'll update this after creation
        };

        // Step 1: Create the Pokemon
        const newPokemon = await prisma.pokemon.create({
            data: pokemon_data,
        });

        // Step 2: Update with proper instance_name using the actual ID
        const instanceName = `${pokemon_name.toLowerCase().replace(/\s+/g, '-')}-${newPokemon.id}`;
        const updatedPokemon = await prisma.pokemon.update({
            where: { id: newPokemon.id },
            data: { instance_name: instanceName }
        });

        console.log(`[API /api/pokemon] Created Pokemon with ID ${updatedPokemon.id} and instance_name ${instanceName}`);
        return NextResponse.json(updatedPokemon);

    } catch (error) {
        console.error('[API /api/pokemon POST] Error creating pokemon:', error);
        return NextResponse.json({ error: 'Failed to create pokemon' }, { status: 500 });
    }
}