import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { pokemon1Id, pokemon2Id, winnerId, duration } = await request.json();

    // Convert IDs to numbers and validate
    const id1 = Number(pokemon1Id);
    const id2 = Number(pokemon2Id);
    const winId = winnerId ? Number(winnerId) : null;

    if (!id1 || !id2 || isNaN(id1) || isNaN(id2)) {
      return NextResponse.json(
        { error: 'Both pokemon IDs are required and must be valid numbers' },
        { status: 400 }
      );
    }

    console.log(`[Battle] Looking for Pokemon with IDs: ${id1}, ${id2}`);

    // Get both Pokemon first
    const pokemon1 = await prisma.pokemon.findUnique({
      where: { id: id1 }
    });
    const pokemon2 = await prisma.pokemon.findUnique({
      where: { id: id2 }
    });

    console.log(`[Battle] Found Pokemon:`, { pokemon1, pokemon2 });

    if (!pokemon1 || !pokemon2) {
      return NextResponse.json(
        { error: `Pokemon not found. ID1: ${id1}, ID2: ${id2}` },
        { status: 404 }
      );
    }

    const battleLog: Prisma.JsonObject = {
      rounds: [],
      startTime: new Date().toISOString(),
      pokemon1: {
        id: id1,
        name: pokemon1.pokemon_name,
        startingHp: pokemon1.hit_points
      },
      pokemon2: {
        id: id2,
        name: pokemon2.pokemon_name,
        startingHp: pokemon2.hit_points
      },
      winner: winId ? {
        id: winId,
        name: winId === id1 ? pokemon1.pokemon_name : pokemon2.pokemon_name
      } : null
    };

    // Start a transaction to ensure data consistency
    const [updatedPokemon1, updatedPokemon2, battleRecord] = await prisma.$transaction([
      // Update Pokemon 1
      prisma.pokemon.update({
        where: { id: id1 },
        data: {
          battles_won: {
            increment: winId === id1 ? 1 : 0
          },
          battles_lost: {
            increment: winId === id2 ? 1 : 0
          }
        },
      }),
      // Update Pokemon 2
      prisma.pokemon.update({
        where: { id: id2 },
        data: {
          battles_won: {
            increment: winId === id2 ? 1 : 0
          },
          battles_lost: {
            increment: winId === id1 ? 1 : 0
          }
        },
      }),
      // Create battle record
      prisma.pokemonBattle.create({
        data: {
          pokemon_1_id: id1,
          pokemon_2_id: id2,
          winner_pokemon_id: winId,
          pokemon_1_seed: Math.floor(Math.random() * 1000000),
          pokemon_2_seed: Math.floor(Math.random() * 1000000),
          battle_duration: duration || null,
          battle_log: JSON.stringify(battleLog),
          battle_date: new Date(),
        },
      })
    ]);

    return NextResponse.json({ 
      battleRecord,
      pokemon1: updatedPokemon1,
      pokemon2: updatedPokemon2
    });
  } catch (error) {
    console.error('Error in battle route:', error);
    return NextResponse.json(
      { error: 'Failed to process battle' },
      { status: 500 }
    );
  }
} 