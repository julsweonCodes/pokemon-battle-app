import { NextResponse } from 'next/server';
import { TournamentService } from '@/services/tournament-service';
import { PrismaClient } from '@prisma/client';

// Reuse Prisma client instance logic 
let prisma: PrismaClient;
if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // @ts-ignore
  if (!global.prisma) { // @ts-ignore
    global.prisma = new PrismaClient();
  } // @ts-ignore
  prisma = global.prisma;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { venue, tournamentName, participantIds, selectionMode } = body;

    if (!venue || !tournamentName || selectionMode === undefined) {
      return NextResponse.json({ error: 'Missing required fields: venue, tournamentName, selectionMode' }, { status: 400 });
    }

    const generatedBaseSeed = Date.now(); 
    let finalParticipantIds: number[];

    console.log('[API /api/tournaments] Processing selectionMode:', selectionMode);

    if (selectionMode === 'auto') {
        console.log('[API /api/tournaments] Auto-selecting participants...');
        // @ts-ignore 
        const allPokemon = await prisma.pokemon.findMany({
             where: { is_archived: false } as any, 
             select: { id: true } 
         });
        console.log(`[API /api/tournaments] Found ${allPokemon.length} non-archived Pokémon.`);

        if (allPokemon.length < 2) {
             console.error('[API /api/tournaments] Not enough Pokémon for auto-selection.');
             return NextResponse.json({ error: 'Not enough non-archived Pokémon for auto-selection (need at least 2)' }, { status: 400 });
        }
        
        const count = Math.min(4, allPokemon.length); // Select up to 4
        console.log(`[API /api/tournaments] Selecting ${count} participants randomly.`);
        // Ensure proper shuffling for random selection
        const shuffled = [...allPokemon].sort(() => 0.5 - Math.random());
        finalParticipantIds = shuffled.slice(0, count).map(p => p.id);
        console.log(`[API /api/tournaments] Randomly selected IDs (initial): ${finalParticipantIds.join(', ')}`);

        // Ensure even number for pairing
        if (finalParticipantIds.length % 2 !== 0 && finalParticipantIds.length > 1) {
            console.log(`[API /api/tournaments] Selected odd number, removing last participant.`);
            finalParticipantIds.pop(); 
        }
        console.log(`[API /api/tournaments] Auto-selected participants (final, even): ${finalParticipantIds.join(', ')}`);
        
        // Check if we ended up with zero participants after ensuring even number (e.g., if only 1 was available initially)
        if (finalParticipantIds.length < 2) {
             console.error('[API /api/tournaments] Not enough Pokémon after ensuring even number.');
             return NextResponse.json({ error: 'Could not select enough participants for pairing.' }, { status: 400 });
        }

    } else if (selectionMode === 'manual') {
        console.log('[API /api/tournaments] Manual selection mode.');
        if (!participantIds || !Array.isArray(participantIds) || participantIds.length < 2) {
            console.error('[API /api/tournaments] Manual validation failed: Need >= 2 IDs.');
            return NextResponse.json({ error: 'Manual selection requires at least 2 participantIds' }, { status: 400 });
        }
        if (participantIds.length % 2 !== 0) {
            console.error('[API /api/tournaments] Manual validation failed: Need even number of IDs.');
            return NextResponse.json({ error: 'Manual selection currently requires an even number of participants' }, { status: 400 });
        }
        finalParticipantIds = participantIds;
        console.log(`[API /api/tournaments] Manual participants validated: ${finalParticipantIds.join(', ')}`);
    } else {
         console.error('[API /api/tournaments] Invalid selectionMode received:', selectionMode);
         return NextResponse.json({ error: 'Invalid selectionMode' }, { status: 400 });
    }

    // Check if finalParticipantIds is empty or has fewer than 2 before calling service
    if (!finalParticipantIds || finalParticipantIds.length < 2) {
        console.error('[API /api/tournaments] Error: No valid participants selected before calling TournamentService.');
         return NextResponse.json({ error: 'Failed to select valid participants for the tournament.' }, { status: 400 });
    }

    console.log(`[API /api/tournaments] Calling TournamentService.createTournament... Name: ${tournamentName}, Venue: ${venue}, Seed: ${generatedBaseSeed}, Participants: ${finalParticipantIds.join(', ')}`);

    // Pass generatedBaseSeed and tournamentName to the service
    const tournamentResult = await TournamentService.createTournament(venue, tournamentName, generatedBaseSeed, finalParticipantIds);

    console.log(`[API /api/tournaments] Tournament created successfully. ID: ${tournamentResult.id}`);
    return NextResponse.json(tournamentResult);

  } catch (error) {
    console.error('[API /api/tournaments] Error creating tournament:', error);
    const message = error instanceof Error ? error.message : 'Failed to create tournament';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(request: Request) {
   try {
    console.log('[API /api/tournaments] Received GET request.');

    try {
      // Try with the Prisma model first
      // @ts-ignore - Ignore potential type error for tournament model access
      const tournaments = await prisma.pokemonTournament.findMany({
          orderBy: { createdAt: 'desc' },
          include: { 
              _count: { select: { battles: true } } // Include battle count
          }
      });
      
      console.log(`[API /api/tournaments] Fetched ${tournaments.length} tournaments.`);
      return NextResponse.json(tournaments);
    } catch (dbError) {
      console.error('[API /api/tournaments] Database error:', dbError);
      
      // Try raw SQL as fallback
      try {
        const rawResult = await prisma.$queryRaw`
          SELECT 
            t.id, 
            t.name, 
            t.venue, 
            t.seed, 
            t."createdAt",
            COUNT(b.id) as battleCount
          FROM 
            "PokemonTournament" t
          LEFT JOIN 
            "PokemonBattle" b ON t.id = b."tournamentId"
          GROUP BY 
            t.id
          ORDER BY 
            t."createdAt" DESC
        `;
        
        console.log('[API /api/tournaments] Raw SQL query result:', rawResult);
        
        // Format the result to match expected structure
        const formattedResult = Array.isArray(rawResult) ? rawResult.map(item => ({
          id: item.id,
          name: item.name,
          venue: item.venue,
          seed: item.seed,
          createdAt: item.createdAt,
          _count: { battles: Number(item.battlecount) }
        })) : [];
        
        return NextResponse.json(formattedResult);
      } catch (sqlError) {
        console.error('[API /api/tournaments] Raw SQL error:', sqlError);
        throw sqlError; // Re-throw to be caught by outer catch
      }
    }
  } catch (error) {
    console.error('[API /api/tournaments] Error fetching tournaments:', error);
    return NextResponse.json({ error: 'Failed to fetch tournaments' }, { status: 500 });
  }
} 