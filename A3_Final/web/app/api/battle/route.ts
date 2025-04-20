import { prismaInstance } from '../lib/prisma/prisma-singleton';
import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const { pokemon1Id, pokemon2Id, duration, pokemon1Seed, pokemon2Seed, battleLog, winnerId, tournamentId } = await request.json();

  try {
    const prisma = prismaInstance;

    // Validate Pokemon existence
    const [pokemon1, pokemon2] = await Promise.all([
      prisma.pokemon.findUnique({ where: { id: pokemon1Id } }),
      prisma.pokemon.findUnique({ where: { id: pokemon2Id } })
    ]);

    if (!pokemon1 || !pokemon2) {
      return NextResponse.json(
        { error: 'One or both Pokemon not found' },
        { status: 404 }
      );
    }

    // Create battle record and update Pokemon stats in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Update Pokemon stats
      const [updatedPokemon1, updatedPokemon2] = await Promise.all([
        tx.pokemon.update({
          where: { id: pokemon1Id },
          data: { battles_won: { increment: 1 } }
        }),
        tx.pokemon.update({
          where: { id: pokemon2Id },
          data: { battles_lost: { increment: 1 } }
        })
      ]);

      // Create battle record
      const battle = await tx.pokemonBattle.create({
        data: {
          pokemon_1_id: pokemon1Id,
          pokemon_2_id: pokemon2Id,
          pokemon_1_seed: Math.floor(Math.random() * 1000000),
          pokemon_2_seed: Math.floor(Math.random() * 1000000),
          battle_date: new Date(),
          winner_pokemon_id: winnerId,
          battle_duration: duration,
          battle_log: JSON.stringify(battleLog),
          tournamentId: tournamentId || null,
        }
      });

      return {
        battle,
        pokemon1: updatedPokemon1,
        pokemon2: updatedPokemon2
      };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error('Battle error:', error);
    return NextResponse.json(
      { error: 'Failed to process battle' },
      { status: 500 }
    );
  }
} 