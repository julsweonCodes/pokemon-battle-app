'use client';
import { useState, useEffect } from 'react';
import { Text, Stack, Group, Button, SimpleGrid, Alert, Card, ActionIcon, Title } from '@mantine/core';
import { IconArchive } from '@tabler/icons-react';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon as PokemonType } from '@/services/cache';
import { create } from 'zustand';
import { Pokemon } from '../components/pokemon/pokemon';

// Define a simplified PokemonData interface to match API response
interface PokemonData {
  id?: number;
  name: string;
  type: string;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points?: number;
  skills: number[];
  skillIds?: number[];
  image_url?: string;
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

interface BattlePokemon {
  name: string;
  number: string;
  type: string;
  level: number;
  skillIds: number[];
  image_url: string;
}

interface FullPokemon {
  name: string;
  hp: number;
  attackSkills: { name: string, damage: number }[];
  defenseSkills: { name: string, damage: number }[];
  imageLink: string;
}

// Add utility function to handle Pokemon fetching
const fetchPokemonData = async () => {
  try {
    // Only use the API, don't try to use PersistenceService directly in the browser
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
    if (data && data.pokemons && Array.isArray(data.pokemons)) {
      console.log('[Battle] Successfully loaded Pokemon from API', data.pokemons.length);
      return data.pokemons;
    }
    
    // If we get here but don't have Pokemon data, create a default Pokemon through the API
    if (data.pokemons?.length === 0) {
      console.log('[Battle] No Pokemon found, creating one through API');
      await fetch('/api/pokemon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pokemon_name: 'Pikachu',
          pokemon_type: 'ELECTRIC',
          skills: ['1', '2', '3', '4']
        })
      });
      
      // Fetch again to get the newly created Pokemon
      const newResponse = await fetch(`/api/pokemon?_t=${Date.now()}`);
      const newData = await newResponse.json();
      return newData.pokemons || [];
    }
    
    throw new Error('Invalid data format from API');
  } catch (error) {
    console.error('[Battle] Error fetching Pokemon:', error);
    // Return empty array instead of trying to use PersistenceService
    return [];
  }
};

// Helper function to get Pokemon details
const getPokemonDetails = (pokemon: PokemonType | PokemonData): FullPokemon => {
  try {
    // Get skills based on pokemon type
    const pokemonType = 'pokemon_type' in pokemon 
      ? (pokemon as PokemonType).pokemon_type 
      : (pokemon as PokemonData).type;
      
    const typeSkills = POKEMON_SKILLS.filter(skill => 
      skill.type === pokemonType || skill.type === 'NORMAL'
    );
    
    const attackSkills = typeSkills
      .filter(skill => skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));
    
    const defenseSkills = typeSkills
      .filter(skill => !skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));

    const pokemonName = 'pokemon_name' in pokemon 
      ? (pokemon as PokemonType).pokemon_name 
      : (pokemon as PokemonData).name;
    const hp = 'hit_points' in pokemon ? (pokemon as PokemonType).hit_points : 100;
    const imageUrl = pokemon.image_url || '';

    return {
      name: pokemonName,
      hp,
      attackSkills,
      defenseSkills,
      imageLink: imageUrl
    };
  } catch (error) {
    console.error('Error getting Pokemon details:', error);
    const pokemonName = 'pokemon_name' in pokemon 
      ? (pokemon as PokemonType).pokemon_name 
      : 'name' in pokemon ? (pokemon as PokemonData).name : 'Unknown';
    return {
      name: pokemonName,
      hp: 100,
      attackSkills: [{ name: 'Tackle', damage: 10 }],
      defenseSkills: [{ name: 'Dodge', damage: 5 }],
      imageLink: pokemon.image_url || 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png'
    };
  }
};

// Helper function to safely get skill IDs from a Pokemon
const getSkillIds = (pokemon: PokemonType | PokemonData): number[] => {
  // Handle string skills from PokemonType
  if ('skills' in pokemon && Array.isArray(pokemon.skills)) {
    if (typeof pokemon.skills[0] === 'string') {
      return (pokemon as PokemonType).skills.map(s => {
        const parsed = parseInt(s);
        return isNaN(parsed) ? 0 : parsed;
      });
    }
    // Handle number skills from PokemonData
    return (pokemon as PokemonData).skills;
  }
  
  // Handle skillIds from PokemonData
  if ('skillIds' in pokemon && Array.isArray(pokemon.skillIds)) {
    return pokemon.skillIds;
  }
  
  return []; // Default empty array if no skills found
};

export default function Battle() {
  const [pokemons, setPokemons] = useState<(PokemonType | PokemonData)[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedPokemon1, setSelectedPokemon1] = useState<PokemonType | PokemonData | null>(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState<PokemonType | PokemonData | null>(null);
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

  const getPokemonName = (pokemon: PokemonType | PokemonData): string => {
    return 'pokemon_name' in pokemon 
      ? (pokemon as PokemonType).pokemon_name 
      : (pokemon as PokemonData).name;
  };

  const getPokemonType = (pokemon: PokemonType | PokemonData): string => {
    return 'pokemon_type' in pokemon 
      ? (pokemon as PokemonType).pokemon_type 
      : (pokemon as PokemonData).type;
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

  const startBattle = () => {
    if (!selectedPokemon1 || !selectedPokemon2) return;
    
    const p1 = getPokemonDetails(selectedPokemon1);
    const p2 = getPokemonDetails(selectedPokemon2);
    
    const battleLogs: string[] = [];
    battleLogs.push(`Battle started between ${p1.name} and ${p2.name}!`);
    
    let hp1 = p1.hp;
    let hp2 = p2.hp;
    
    let roundNum = 1;
    while (hp1 > 0 && hp2 > 0 && roundNum <= 10) {
      battleLogs.push(`Round ${roundNum}:`);
      
      // Pokemon 1 attacks
      const attack1 = p1.attackSkills[Math.floor(Math.random() * p1.attackSkills.length)];
      battleLogs.push(`${p1.name} uses ${attack1.name} dealing ${attack1.damage} damage.`);
      hp2 -= attack1.damage;
      
      if (hp2 <= 0) {
        battleLogs.push(`${p2.name} fainted!`);
        battleLogs.push(`${p1.name} wins the battle!`);
        break;
      }
      
      // Pokemon 2 attacks
      const attack2 = p2.attackSkills[Math.floor(Math.random() * p2.attackSkills.length)];
      battleLogs.push(`${p2.name} uses ${attack2.name} dealing ${attack2.damage} damage.`);
      hp1 -= attack2.damage;
      
      if (hp1 <= 0) {
        battleLogs.push(`${p1.name} fainted!`);
        battleLogs.push(`${p2.name} wins the battle!`);
        break;
      }
      
      roundNum++;
    }
    
    if (hp1 > 0 && hp2 > 0) {
      battleLogs.push("The battle ended in a draw!");
    }
    
    setBattleLog(battleLogs);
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
          <Stack justify="space-around" h={'100%'}>
            <Card.Section>
              {selectedPokemon1 ? (
                <div style={{padding: '20px'}}>
                  <Pokemon
                    name={getPokemonName(selectedPokemon1)}
                    number={selectedPokemon1.id?.toString() || '0'}
                    type={getPokemonType(selectedPokemon1)}
                    level={selectedPokemon1.level}
                    skillIds={getSkillIds(selectedPokemon1)}
                  />
                </div>
              ) : (
                <Text ta="center" c="dimmed">Select Pokémon 1</Text>
              )}
            </Card.Section>
            <Card.Section>
              <Stack>
                <Button 
                  color="green" 
                  onClick={startBattle}
                  disabled={!selectedPokemon1 || !selectedPokemon2}
                >
                  Start Battle
                </Button>
                <Button onClick={() => {
                  setSelectedPokemon1(null);
                  setSelectedPokemon2(null);
                  setBattleLog([]);
                }}>New Battle</Button>
              </Stack>
            </Card.Section>
          </Stack>
        </Card>

        <Text fw={700}>VS.</Text>

        <Card withBorder w={'40vw'} h={'75vh'}>
          <Stack justify="space-around" h={'100%'}>
            <Card.Section>
              {selectedPokemon2 ? (
                <div style={{padding: '20px'}}>
                  <Pokemon
                    name={getPokemonName(selectedPokemon2)}
                    number={selectedPokemon2.id?.toString() || '0'}
                    type={getPokemonType(selectedPokemon2)}
                    level={selectedPokemon2.level}
                    skillIds={getSkillIds(selectedPokemon2)}
                  />
                </div>
              ) : (
                <Text ta="center" c="dimmed">Select Pokémon 2</Text>
              )}
            </Card.Section>
            <Card.Section>
              <Stack>
                <Button 
                  color={isSimulating ? 'red' : 'blue'} 
                  onClick={toggleSimulation}
                  disabled={!selectedPokemon1 || !selectedPokemon2}
                >
                  {isSimulating ? 'Stop Auto Battle' : 'Start Auto Battle'}
                </Button>
              </Stack>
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
                  name={getPokemonName(pokemon)}
                  number={pokemon.id?.toString() || '0'}
                  type={getPokemonType(pokemon)}
                  level={pokemon.level}
                  skillIds={getSkillIds(pokemon)}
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
                  title={`Archive ${getPokemonName(pokemon)}`}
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
          <Stack>
            {battleLog.length === 0 ? (
              <Text c="dimmed">Start a battle to see the log!</Text>
            ) : (
              battleLog.map((log, index) => (
                <Text key={index} size="sm">{log}</Text>
              ))
            )}
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}
