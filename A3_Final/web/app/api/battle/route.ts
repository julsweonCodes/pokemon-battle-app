import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { pokemon1Id, pokemon2Id, winnerId } = await request.json();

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

    // Update Pokemon 1
    await prisma.pokemon.update({
      where: { id: id1 },
      data: {
        battles_won: {
          increment: winId === id1 ? 1 : 0
        },
        battles_lost: {
          increment: winId === id2 ? 1 : 0
        }
      },
    });

    // Update Pokemon 2
    await prisma.pokemon.update({
      where: { id: id2 },
      data: {
        battles_won: {
          increment: winId === id2 ? 1 : 0
        },
        battles_lost: {
          increment: winId === id1 ? 1 : 0
        }
      },
    });

    // Create battle record
    const battleRecord = await prisma.pokemonBattle.create({
      data: {
        pokemon_1_id: id1,
        pokemon_2_id: id2,
        winner_pokemon_id: winId,
        pokemon_1_seed: Math.floor(Math.random() * 1000000),
        pokemon_2_seed: Math.floor(Math.random() * 1000000),
        battle_log: JSON.stringify({ rounds: [] }),
        battle_date: new Date(),
      },
    });

    return NextResponse.json({ battleRecord });
  } catch (error) {
    console.error('Error in battle route:', error);
    return NextResponse.json(
      { error: 'Failed to process battle' },
      { status: 500 }
    );
  }
} 