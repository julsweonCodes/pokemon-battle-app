'use client';
import { useState, useEffect } from 'react';
import { Text, Stack, Group, Button, SimpleGrid, Alert, Card, ActionIcon, Title, ScrollArea } from '@mantine/core';
import { IconArchive } from '@tabler/icons-react';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon as PokemonType } from '@/services/cache';
import { create } from 'zustand';
import { Pokemon } from '../components/pokemon/pokemon';

// Define the base Pokemon interface
interface Pokemon {
  id: number;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points: number;
  max_hit_points: number;
  battles_won: number;
  battles_lost: number;
  image_url: string | null;
  skills: number[];
  instance_name: string | null;
  is_archived: boolean;
  createdAt: Date;
}

interface BattleState {
  isSimulating: boolean;
  toggleSimulation: () => void;
  resetBattle: () => void;
  setSeed: (seed: number) => void;
  removeSeed: () => void;
}

// Create a simple battle store
const useBattleStore = create<BattleState>((set) => ({
  isSimulating: false,
  toggleSimulation: () => set((state) => ({ isSimulating: !state.isSimulating })),
  resetBattle: () => set({ isSimulating: false }),
  setSeed: (seed) => console.log('Setting seed:', seed),
  removeSeed: () => console.log('Removing seed')
}));

interface FullPokemon {
  name: string;
  hp: number;
  attackSkills: { name: string, damage: number }[];
  defenseSkills: { name: string, damage: number }[];
  imageLink: string;
}

// Add utility function to handle Pokemon fetching
const fetchPokemonData = async (): Promise<Pokemon[]> => {
  try {
    const timestamp = new Date().getTime();
    const url = `/api/pokemon?_t=${timestamp}`;
    
    console.log(`[Battle] Fetching Pokemon from API (${timestamp})...`);
    
    const response = await fetch(url, { 
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
    
    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    if (Array.isArray(data)) {
      console.log('[Battle] Successfully loaded Pokemon from API', data.length);
      return data;
    }
    
    // If we get here but don't have Pokemon data, create a default Pokemon through the API
    if (!data || data.length === 0) {
      console.log('[Battle] No Pokemon found, creating one through API');
      const defaultResponse = await fetch('/api/pokemon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pokemon_name: 'Pikachu',
          pokemon_type: 'ELECTRIC',
          skills: ['1', '2', '3', '4']
        })
      });
      
      if (!defaultResponse.ok) {
        throw new Error('Failed to create default Pokemon');
      }
      
      // Fetch again to get the newly created Pokemon
      const newResponse = await fetch(`/api/pokemon?_t=${Date.now()}`);
      const newData = await newResponse.json();
      return Array.isArray(newData) ? newData : [];
    }
    
    throw new Error('Invalid data format from API');
  } catch (error) {
    console.error('[Battle] Error fetching Pokemon:', error);
    return [];
  }
};

// Helper function to get Pokemon details
const getPokemonDetails = (pokemon: Pokemon): FullPokemon => {
  try {
    // Get skills based on pokemon type
    const typeSkills = POKEMON_SKILLS.filter(skill => 
      skill.type === pokemon.pokemon_type || skill.type === 'NORMAL'
    );
    
    const attackSkills = typeSkills
      .filter(skill => skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));
    
    const defenseSkills = typeSkills
      .filter(skill => !skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));

    return {
      name: pokemon.pokemon_name,
      hp: pokemon.hit_points,
      attackSkills,
      defenseSkills,
      imageLink: pokemon.image_url || ''
    };
  } catch (error) {
    console.error('Error getting Pokemon details:', error);
    return {
      name: pokemon.pokemon_name,
      hp: 100,
      attackSkills: [{ name: 'Tackle', damage: 10 }],
      defenseSkills: [{ name: 'Dodge', damage: 5 }],
      imageLink: pokemon.image_url || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png'
    };
  }
};

export default function Battle() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedPokemon1, setSelectedPokemon1] = useState<Pokemon | null>(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState<Pokemon | null>(null);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  
  const {
    isSimulating,
    toggleSimulation,
    resetBattle
  } = useBattleStore();

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const pokemonData = await fetchPokemonData();
        setPokemons(pokemonData);
      } catch (error) {
        console.error('Error loading pokemons:', error);
        setError('Failed to load Pokemon data. Please try again later.');
        setPokemons([]);
      } finally {
        setLoading(false);
      }
    };

    loadPokemons();
  }, []);

  useEffect(() => {
    let simulationInterval: NodeJS.Timeout | null = null;
    
    if (isSimulating && selectedPokemon1 && selectedPokemon2) {
      simulateBattle();
    }
    
    return () => {
      if (simulationInterval) {
        clearInterval(simulationInterval);
      }
    };
  }, [isSimulating, selectedPokemon1, selectedPokemon2]);

  const getPokemonName = (pokemon: Pokemon): string => {
    return pokemon.pokemon_name;
  };

  const getPokemonType = (pokemon: Pokemon): string => {
    return pokemon.pokemon_type;
  };

  const handleArchive = async (pokemonId: number | undefined) => {
    if (pokemonId === undefined) return;
    setApiError(null);
    console.log(`Attempting to archive Pokémon ID: ${pokemonId}`);
    try {
      const response = await fetch(`/api/pokemon/${pokemonId}/archive`, {
        method: 'POST'
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Failed to archive (status ${response.status})`);
      }
      console.log(`Pokémon ${pokemonId} archived successfully.`);
      setPokemons(prevPokemons => prevPokemons.filter(p => p.id !== pokemonId));
      
      // Also deselect the pokemon if it was selected
      if (selectedPokemon1?.id === pokemonId) setSelectedPokemon1(null);
      if (selectedPokemon2?.id === pokemonId) setSelectedPokemon2(null);
    } catch (err) {
      console.error('Error archiving pokemon:', err);
      setApiError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  const startBattle = async (pokemon1: Pokemon, pokemon2: Pokemon) => {
    console.log('[Battle] Starting battle between:', {
      pokemon1: { id: pokemon1.id, name: pokemon1.pokemon_name },
      pokemon2: { id: pokemon2.id, name: pokemon2.pokemon_name }
    });

    const p1Details = getPokemonDetails(pokemon1);
    const p2Details = getPokemonDetails(pokemon2);
    
    const displayLogs: string[] = [];
    const structuredLogRounds: any[] = []; // For the structured log object
    displayLogs.push(`Battle started between ${p1Details.name} and ${p2Details.name}!`);
    
    let hp1 = p1Details.hp;
    let hp2 = p2Details.hp;
    let winnerId: number | null = null;
    let loserId: number | null = null;
    
    let roundNum = 0;
    // Ensure at least 5 rounds, max 10, continue rounds 6-10 only if both have HP
    while (roundNum < 10 && (roundNum < 5 || (hp1 > 0 && hp2 > 0))) {
      roundNum++;
      displayLogs.push(`\nRound ${roundNum}:`);
      
      // Pokemon 1 attacks
      const attack1 = p1Details.attackSkills[Math.floor(Math.random() * p1Details.attackSkills.length)];
      const damage1 = Math.floor(Math.random() * 10) + 1; // REDUCED DAMAGE 
      displayLogs.push(`${p1Details.name} uses ${attack1.name} dealing ${damage1} damage!`);
      structuredLogRounds.push({
        turn: roundNum, 
        pokemonId: pokemon1.id,
        pokemonName: p1Details.name,
        action: attack1.name,
        damageDealt: damage1,
        targetId: pokemon2.id
      });
      if (hp2 > 0) { // Only deal damage if target is conscious
         hp2 -= damage1;
      }
      displayLogs.push(`${p2Details.name} HP: ${Math.max(0, hp2)}`);
      
      if (hp2 <= 0 && winnerId === null) { // Check if P2 fainted and winner not yet decided
        displayLogs.push(`${p2Details.name} fainted!`);
        winnerId = pokemon1.id;
        loserId = pokemon2.id;
        // Don't break yet, continue loop if roundNum < 5
      }
      
      // Pokemon 2 attacks (only if P1 hasn't fainted yet in this round or previously)
      if (hp1 > 0 && winnerId === null) {
        const attack2 = p2Details.attackSkills[Math.floor(Math.random() * p2Details.attackSkills.length)];
        const damage2 = 1; // NERFED DAMAGE TO 1
        displayLogs.push(`${p2Details.name} uses ${attack2.name} dealing ${damage2} damage!`);
        structuredLogRounds.push({
            turn: roundNum, 
            pokemonId: pokemon2.id,
            pokemonName: p2Details.name,
            action: attack2.name,
            damageDealt: damage2,
            targetId: pokemon1.id
        });
        if (hp1 > 0) { // Only deal damage if target is conscious
            hp1 -= damage2;
        }
        displayLogs.push(`${p1Details.name} HP: ${Math.max(0, hp1)}`);
        
        if (hp1 <= 0 && winnerId === null) { // Check if P1 fainted and winner not yet decided
          displayLogs.push(`${p1Details.name} fainted!`);
          winnerId = pokemon2.id;
          loserId = pokemon1.id;
          // Don't break yet, continue loop if roundNum < 5
        }
      }
    }
    
    // Final outcome determination after loop finishes
    if (winnerId) {
       displayLogs.push(`\n${winnerId === pokemon1.id ? p1Details.name : p2Details.name} wins the battle!`);
    } else {
      displayLogs.push("\nThe battle ended in a draw! Time limit reached or simultaneous faint?");
      // Decide winner randomly or based on HP if it's a draw after rounds
      if (hp1 > hp2) winnerId = pokemon1.id;
      else if (hp2 > hp1) winnerId = pokemon2.id;
      else winnerId = Math.random() < 0.5 ? pokemon1.id : pokemon2.id; // Random winner on exact tie
      loserId = winnerId === pokemon1.id ? pokemon2.id : pokemon1.id;
       displayLogs.push(`(${winnerId === pokemon1.id ? p1Details.name : p2Details.name} declared winner!)`);
    }

    // Construct structured log object
    const battleLogObject = {
      rounds: structuredLogRounds,
      startTime: new Date().toISOString(),
      pokemon1: { id: pokemon1.id, name: p1Details.name },
      pokemon2: { id: pokemon2.id, name: p2Details.name },
      winnerInfo: winnerId ? { id: winnerId, name: winnerId === pokemon1.id ? p1Details.name : p2Details.name } : null,
      loserInfo: loserId ? { id: loserId, name: loserId === pokemon1.id ? p1Details.name : p2Details.name } : null,
      totalTurns: roundNum
    };

    // Calculate duration
    const durationInSeconds = roundNum * 10; // Approx 10s per round
    const battleDurationString = `${Math.floor(durationInSeconds / 60)}m ${durationInSeconds % 60}s`;
    
    // Call API to update stats and save log
    await updateBattleStats(pokemon1.id, pokemon2.id, winnerId, battleLogObject, battleDurationString);
    
    return displayLogs;
  };

  const updateBattleStats = async (
    pokemon1Id: number, 
    pokemon2Id: number, 
    winnerId: number | null, 
    battleLogData: object, // Add parameter for battle log object
    duration: string      // Add parameter for duration string
  ) => {
    try {
      console.log('[Battle] Updating battle stats and log:', { pokemon1Id, pokemon2Id, winnerId, duration });
      
      if (!pokemon1Id || !pokemon2Id) {
        throw new Error('Both Pokemon IDs are required for battle');
      }

      const response = await fetch('/api/battle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pokemon1Id: Number(pokemon1Id),
          pokemon2Id: Number(pokemon2Id),
          winnerId: winnerId ? Number(winnerId) : null,
          battleLog: battleLogData, // Include the log object
          duration: duration        // Include the duration
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error('[Battle] API Error:', data);
        throw new Error(data.error || `API request failed with status ${response.status}`);
      }

      console.log('[Battle] Battle stats updated successfully:', data);

      // Refresh the pokemon list to get updated stats
      const updatedPokemon = await fetchPokemonData();
      setPokemons(updatedPokemon);
    } catch (error) {
      console.error('[Battle] Error updating battle stats:', error);
      throw error; // Re-throw to be handled by the caller
    }
  };

  const simulateBattle = async () => {
    if (!selectedPokemon1 || !selectedPokemon2) return;
    
    toggleSimulation();
    setBattleLog([]);
    
    try {
      while (isSimulating) {
        const logs = await startBattle(selectedPokemon1, selectedPokemon2);
        setBattleLog(prev => [...prev, ...logs, '\n-------------------\n']);
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds between battles
      }
    } catch (error) {
      console.error('Error in battle simulation:', error);
      setError('Battle simulation failed');
    } finally {
      toggleSimulation();
    }
  };

  const handleStartBattle = async () => {
    if (!selectedPokemon1 || !selectedPokemon2) return;
    
    try {
      setBattleLog([]); // Clear previous logs
      // startBattle now handles API call internally and returns logs for display
      const logs = await startBattle(selectedPokemon1, selectedPokemon2); 
      setBattleLog(logs);
    } catch (error) {
      console.error('[Battle] Error in battle:', error);
      setError(error instanceof Error ? error.message : 'Failed to start battle');
      setBattleLog(['Battle failed to start. Please try again.']);
    }
  };

  return (
    <Stack p="md">
      <Group justify="space-between">
        <Text size="xl" fw={700} ta="center">Pokémon Battle Arena</Text>
        <Button color="blue" onClick={async () => {
          setLoading(true);
          setError(null);
          
          try {
            const refreshedPokemon = await fetchPokemonData();
            setPokemons(refreshedPokemon);
          } catch (err) {
            console.error('[Battle] Manual refresh error:', err);
            setError('Failed to refresh: ' + (err instanceof Error ? err.message : 'Unknown error'));
          } finally {
            setLoading(false);
          }
        }}>Refresh Pokemon</Button>
      </Group>

      {apiError && (
        <Alert color="red" mb="md" title="Action Failed" withCloseButton onClose={() => setApiError(null)}>
          {apiError}
        </Alert>
      )}
      
      {error && !loading && (
        <Alert color="red" mb="md">
          {error}
        </Alert>
      )}

      <Group gap="lg" justify="center">
        <Card withBorder w={'40vw'} h={'75vh'}>
          <Stack h="100%" gap="md">
            <Card.Section style={{flex: 1, minHeight: 0, overflow: 'auto'}}>
              {selectedPokemon1 ? (
                <div style={{padding: '20px', height: '100%'}}>
                  <Pokemon
                    name={selectedPokemon1.pokemon_name}
                    number={selectedPokemon1.id?.toString() || '0'}
                    type={selectedPokemon1.pokemon_type}
                    level={selectedPokemon1.level}
                    skillIds={selectedPokemon1.skills || []}
                  />
                </div>
              ) : (
                <Text ta="center" c="dimmed" p="md">Select Pokémon 1</Text>
              )}
            </Card.Section>
            
            <Card.Section p="md" style={{flexShrink: 0}}>
              <Stack gap="xs">
                <Button 
                  color="green" 
                  onClick={handleStartBattle}
                  disabled={!selectedPokemon1 || !selectedPokemon2}
                >
                  Start Battle
                </Button>
                <Button 
                  color={isSimulating ? 'red' : 'blue'} 
                  onClick={toggleSimulation}
                  disabled={!selectedPokemon1 || !selectedPokemon2}
                >
                  {isSimulating ? 'Stop Auto Battle' : 'Start Auto Battle'}
                </Button>
                <Button onClick={() => {
                  setSelectedPokemon1(null);
                  setSelectedPokemon2(null);
                  setBattleLog([]);
                  if (isSimulating) {
                    toggleSimulation();
                  }
                }}>New Battle</Button>
              </Stack>
            </Card.Section>
          </Stack>
        </Card>

        <Text fw={700}>VS.</Text>

        <Card withBorder w={'40vw'} h={'75vh'}>
          <Stack h="100%" gap="md">
            <Card.Section style={{flex: 1, minHeight: 0, overflow: 'auto'}}>
              {selectedPokemon2 ? (
                <div style={{padding: '20px', height: '100%'}}>
                  <Pokemon
                    name={selectedPokemon2.pokemon_name}
                    number={selectedPokemon2.id?.toString() || '0'}
                    type={selectedPokemon2.pokemon_type}
                    level={selectedPokemon2.level}
                    skillIds={selectedPokemon2.skills || []}
                  />
                </div>
              ) : (
                <Text ta="center" c="dimmed" p="md">Select Pokémon 2</Text>
              )}
            </Card.Section>
          </Stack>
        </Card>
      </Group>

      <Text size="lg" fw={500} ta="center" mt="md">Available Pokémon</Text>
      {loading ? (
        <Text ta="center" c="dimmed">Loading Pokemon...</Text>
      ) : pokemons.length === 0 ? (
        <Text ta="center" c="dimmed">No Pokemon available.</Text>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }}>
          {pokemons.map((pokemon) => (
            <Card 
              key={pokemon.id} 
              withBorder 
              padding="sm"
              style={{ 
                cursor: 'pointer', 
                opacity: (
                  (selectedPokemon1?.id === pokemon.id || selectedPokemon2?.id === pokemon.id) 
                  ? 0.5 
                  : 1
                )
              }}
            >
              <Card.Section onClick={() => {
                if (selectedPokemon1?.id === pokemon.id || selectedPokemon2?.id === pokemon.id) return;
                if (!selectedPokemon1) setSelectedPokemon1(pokemon);
                else if (!selectedPokemon2) setSelectedPokemon2(pokemon);
              }} style={{ cursor: 'pointer' }}>
                <Pokemon 
                  name={pokemon.pokemon_name}
                  number={pokemon.id?.toString() || '0'}
                  type={pokemon.pokemon_type}
                  level={pokemon.level}
                  skillIds={pokemon.skills || []}
                />
              </Card.Section>
              
              <Group justify="flex-end" mt="xs">
                <ActionIcon 
                  variant="light"
                  color="gray"
                  size="lg"
                  onClick={(e) => { 
                    e.stopPropagation();
                    handleArchive(pokemon.id);
                  }}
                  title={`Archive ${pokemon.pokemon_name}`}
                >
                  <IconArchive size={18} />
                </ActionIcon>
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      )}

      <Card withBorder mt="md">
        <Stack>
          <Text size="lg" fw={500}>Battle Log</Text>
          <ScrollArea h={300}>
            {battleLog.length === 0 ? (
              <Text c="dimmed">Start a battle to see the log!</Text>
            ) : (
              <Stack>
                {battleLog.map((log, index) => (
                  <Text key={index} style={{ whiteSpace: 'pre-line' }}>{log}</Text>
                ))}
              </Stack>
            )}
          </ScrollArea>
        </Stack>
      </Card>
    </Stack>
  );
}
