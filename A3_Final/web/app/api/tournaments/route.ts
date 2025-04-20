import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { Tournament, PokemonBattle, Pokemon } from '@prisma/client';

type TournamentWithBattles = Tournament & {
  battles: PokemonBattle[];
};

export async function GET() {
  try {
    const tournaments = await prisma.tournament.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        battles: true
      }
    }) as TournamentWithBattles[];
    
    const formattedTournaments = tournaments.map(tournament => ({
      id: tournament.id,
      name: tournament.name,
      venue: tournament.venue,
      createdAt: tournament.createdAt,
      formattedDate: new Date(tournament.createdAt).toLocaleDateString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
      }),
      battles: tournament.battles.map(battle => ({
        id: battle.id,
        pokemon1Id: battle.pokemon_1_id,
        pokemon2Id: battle.pokemon_2_id,
        battleDate: battle.battle_date,
        battleLog: battle.battle_log,
        winnerPokemonId: battle.winner_pokemon_id
      }))
    }));
    
    return NextResponse.json(formattedTournaments);
  } catch (error) {
    console.error('[API /api/tournaments] Error fetching tournaments:', error);
    return NextResponse.json({ error: 'Failed to fetch tournaments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { venue, tournamentName, participantIds } = body;

    if (!venue || !tournamentName || !participantIds || participantIds.length < 2) {
      return NextResponse.json({ 
        error: 'Missing required fields or insufficient participants' 
      }, { status: 400 });
    }

    // Create tournament
    const tournament = await prisma.tournament.create({
      data: {
        name: tournamentName,
        venue: venue,
        createdAt: new Date()
      },
      include: {
        battles: true
      }
    });

    // Format the response
    const formattedTournament = {
      ...tournament,
      formattedDate: new Date(tournament.createdAt).toLocaleDateString('en-US', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric'
      }),
      battles: []
    };

    return NextResponse.json(formattedTournament);
  } catch (error) {
    console.error('[API /api/tournaments] Error creating tournament:', error);
    return NextResponse.json({ error: 'Failed to create tournament' }, { status: 500 });
  }
} 