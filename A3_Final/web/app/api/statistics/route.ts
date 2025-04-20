import { NextResponse } from 'next/server';
import { prismaInstance } from '@/app/api/lib/prisma/prisma-singleton';

export async function GET() {
  try {
    const battles = await prismaInstance.pokemonBattle.findMany({
      select: {
        id: true,
        pokemon_1_id: true,
        pokemon_2_id: true,
        winner_pokemon_id: true,
        battle_date: true,
        battle_duration: true
      }
    });

    const pokemons = await prismaInstance.pokemon.findMany({
      select: {
        id: true,
        pokemon_name: true,
        pokemon_type: true,
        battles_won: true,
        battles_lost: true
      }
    });

    const totalBattles = battles.length;
    const totalWins = pokemons.reduce((acc, p) => acc + p.battles_won, 0);
    const totalLosses = pokemons.reduce((acc, p) => acc + p.battles_lost, 0);
    const winRate = totalBattles > 0 ? (totalWins / totalBattles) * 100 : 0;

    const typeMap = new Map<string, number>();
    pokemons.forEach(p => {
      const count = typeMap.get(p.pokemon_type) || 0;
      typeMap.set(p.pokemon_type, count + 1);
    });

    const pokemonsByType = Array.from(typeMap.entries()).map(([name, value]) => ({
      name,
      value
    }));

    const battleStats = pokemons
      .filter(p => p.battles_won + p.battles_lost > 0)
      .map(p => ({
        name: p.pokemon_name,
        wins: p.battles_won,
        losses: p.battles_lost
      }))
      .sort((a, b) => (b.wins + b.losses) - (a.wins + a.losses))
      .slice(0, 10);

    const topWinners = pokemons
      .filter(p => p.battles_won > 0)
      .map(p => ({
        name: p.pokemon_name,
        wins: p.battles_won
      }))
      .sort((a, b) => b.wins - a.wins)
      .slice(0, 5);

    return NextResponse.json({
      totalBattles,
      totalWins,
      totalLosses,
      winRate,
      pokemonsByType,
      battleStats,
      topWinners
    });
  } catch (error) {
    console.error('Error fetching battle stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch battle stats' },
      { status: 500 }
    );
  }
} 