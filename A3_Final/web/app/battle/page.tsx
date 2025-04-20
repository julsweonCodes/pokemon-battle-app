'use client';
import { useState, useEffect } from 'react';
import { Text, Stack, Group, Button, SimpleGrid, Alert, Card, ActionIcon, Title } from '@mantine/core';
import { IconArchive } from '@tabler/icons-react';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon as PokemonType } from '@/services/cache';
import { PersistenceService } from '@/services/persistence-service';
import PokemonDisplay from '../components/pokemon/pokemon';
import { create } from 'zustand';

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

export interface FullPokemon {
  name: string;
  hp: number;
  attackSkills: { name: string, damage: number }[];
  defenseSkills: { name: string, damage: number }[];
  imageLink: string;
}

// Helper function to get Pokemon details
const getPokemonDetails = async (pokemonName: string): Promise<FullPokemon> => {
  try {
    const allPokemons = await PersistenceService.getAllPokemons();
    const pokemonData = allPokemons.find(x => x.pokemon_name === pokemonName);
    
    if (!pokemonData) {
      return {
        name: pokemonName,
        hp: 100,
        attackSkills: [{ name: 'Tackle', damage: 10 }],
        defenseSkills: [{ name: 'Dodge', damage: 5 }],
        imageLink: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png'
      };
    }

    // Get skills based on pokemon type
    const typeSkills = POKEMON_SKILLS.filter(skill => 
      skill.type === pokemonData.pokemon_type || skill.type === 'NORMAL'
    );
    
    const attackSkills = typeSkills
      .filter(skill => skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));
    
    const defenseSkills = typeSkills
      .filter(skill => !skill.is_attack)
      .map(skill => ({ name: skill.name, damage: skill.damage }));

    return {
      name: pokemonData.pokemon_name,
      hp: 100,
      attackSkills,
      defenseSkills,
      imageLink: pokemonData.image_url || ''
    };
  } catch (error) {
    console.error('Error getting Pokemon details:', error);
    return {
      name: pokemonName,
      hp: 100,
      attackSkills: [{ name: 'Tackle', damage: 10 }],
      defenseSkills: [{ name: 'Dodge', damage: 5 }],
      imageLink: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png'
    };
  }
};

// Add utility function to handle Pokemon fetching
const fetchPokemonData = async () => {
  try {
    // First try the API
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
    throw new Error('Invalid data format from API');
  } catch (apiError) {
    // If API fails, fallback to local storage via PersistenceService
    console.warn('[Battle] API fetch failed, falling back to PersistenceService', apiError);
    try {
      const pokemons = await PersistenceService.getAllPokemons();
      console.log('[Battle] Successfully loaded Pokemon from PersistenceService', pokemons.length);
      
      // If no Pokemon, initialize some starter Pokemon
      if (pokemons.length === 0) {
        console.log('[Battle] No Pokemon found, prepopulating with starters');
        const starters = await PersistenceService.prepopulatePokemons();
        console.log('[Battle] Prepopulated with starters', starters.length);
        return starters;
      }
      
      return pokemons;
    } catch (persistenceError) {
      console.error('[Battle] PersistenceService failed too', persistenceError);
      throw new Error('Failed to load Pokemon from any source');
    }
  }
};

export default function Battle() {
  const [pokemons, setPokemons] = useState<PokemonType[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedPokemon1, setSelectedPokemon1] = useState<string | null>(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState<string | null>(null);
  const [poke1Details, setPoke1Details] = useState<FullPokemon | null>(null);
  const [poke2Details, setPoke2Details] = useState<FullPokemon | null>(null);
  const [battleLog, setBattleLog] = useState<string>('');
  
  const {
    isSimulating,
    toggleSimulation,
    resetBattle,
    setSeed,
    removeSeed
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

  const convertToBattlePokemon = (pokemon: PokemonType): BattlePokemon => ({
    name: pokemon.pokemon_name,
    number: pokemon.id?.toString().padStart(3, '0') || '000',
    type: pokemon.pokemon_type,
    level: pokemon.level,
    skillIds: Array.isArray(pokemon.skills) ? pokemon.skills.map(s => parseInt(s)) : [],
    image_url: pokemon.image_url || ''
  });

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

      } catch (err) {
          console.error('Error archiving pokemon:', err);
          setApiError(err instanceof Error ? err.message : 'An unknown error occurred');
      }
  };

  useEffect(() => {
    const fetchPokemonDetails = async () => {
      try {
        if (selectedPokemon1) {
          const p1Meta = pokemons.find(p => p.id?.toString() === selectedPokemon1);
          if (p1Meta) {
            const p1 = await getPokemonDetails(p1Meta.pokemon_name);
            setPoke1Details(p1);
          }
        }

        if (selectedPokemon2) {
          const p2Meta = pokemons.find(p => p.id?.toString() === selectedPokemon2);
          if (p2Meta) {
            const p2 = await getPokemonDetails(p2Meta.pokemon_name);
            setPoke2Details(p2);
          }
        }
      } catch (error) {
        console.error('Error fetching pokemon details:', error);
      }
    };

    fetchPokemonDetails();
  }, [selectedPokemon1, selectedPokemon2, pokemons]);

  const startBattle = () => {
    if (poke1Details && poke2Details) {
      let log = '';
      const p1 = { ...poke1Details };
      const p2 = { ...poke2Details };

      while (p1.hp > 0 && p2.hp > 0) {
        // Pokémon 1 attacks
        const attack1 = p1.attackSkills[Math.floor(Math.random() * p1.attackSkills.length)];
        log += `${p1.name} uses ${attack1.name} dealing ${attack1.damage} damage.\n`;
        p2.hp -= attack1.damage;

        if (p2.hp <= 0) {
          log += `${p2.name} fainted!\n`;
          break;
        }

        // Pokémon 2 attacks
        const attack2 = p2.attackSkills[Math.floor(Math.random() * p2.attackSkills.length)];
        log += `${p2.name} uses ${attack2.name} dealing ${attack2.damage} damage.\n`;
        p1.hp -= attack2.damage;

        if (p1.hp <= 0) {
          log += `${p1.name} fainted!\n`;
          break;
        }
      }

      setBattleLog(log);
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
          <Stack justify="space-around" h={'100%'}>
            <Card.Section>
              {selectedPokemon1 && pokemons.find(p => p.id?.toString() === selectedPokemon1) ? (
                <PokemonDisplay 
                  {...convertToBattlePokemon(pokemons.find(p => p.id?.toString() === selectedPokemon1) as PokemonType)} 
                />
              ) : (
                <Text ta="center" c="dimmed">Select Pokémon 1</Text>
              )}
            </Card.Section>
            <Card.Section>
              <Stack>
                <Button onClick={resetBattle}>New Battle</Button>
              </Stack>
            </Card.Section>
          </Stack>
        </Card>

        <Text fw={700}>VS.</Text>

        <Card withBorder w={'40vw'} h={'75vh'}>
          <Stack justify="space-around" h={'100%'}>
            <Card.Section>
              {selectedPokemon2 && pokemons.find(p => p.id?.toString() === selectedPokemon2) ? (
                <PokemonDisplay 
                  {...convertToBattlePokemon(pokemons.find(p => p.id?.toString() === selectedPokemon2) as PokemonType)} 
                />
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
                 opacity: (selectedPokemon1 === pokemon.id?.toString() || selectedPokemon2 === pokemon.id?.toString()) ? 0.5 : 1 
              }}
            >
              <Card.Section onClick={() => {
                 if (selectedPokemon1 === pokemon.id?.toString() || selectedPokemon2 === pokemon.id?.toString()) return;
                 if (!selectedPokemon1) setSelectedPokemon1(pokemon.id?.toString() || "");
                 else if (!selectedPokemon2) setSelectedPokemon2(pokemon.id?.toString() || "");
              }} style={{ cursor: 'pointer' }}>
                 <PokemonDisplay {...convertToBattlePokemon(pokemon)} />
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

      <Group grow mt="md" align="flex-start">
        {poke1Details && (
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Title order={4}>{poke1Details.name}</Title>
            <Text>HP: {poke1Details.hp}</Text>
            <Text fw={500}>Attack Skills:</Text>
            <ul>
              {poke1Details.attackSkills.map((skill, idx) => (
                <li key={idx}>{skill.name}</li>
              ))}
            </ul>
            <Text fw={500}>Defense Skills:</Text>
            <ul>
              {poke1Details.defenseSkills.map((skill, idx) => (
                <li key={idx}>{skill.name}</li>
              ))}
            </ul>
          </Card>
        )}

        {poke2Details && (
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Title order={4}>{poke2Details.name}</Title>
            <Text>HP: {poke2Details.hp}</Text>
            <Text fw={500}>Attack Skills:</Text>
            <ul>
              {poke2Details.attackSkills.map((skill, idx) => (
                <li key={idx}>{skill.name}</li>
              ))}
            </ul>
            <Text fw={500}>Defense Skills:</Text>
            <ul>
              {poke2Details.defenseSkills.map((skill, idx) => (
                <li key={idx}>{skill.name}</li>
              ))}
            </ul>
          </Card>
        )}
      </Group>

      <Button variant="filled" style={{ backgroundColor: 'var(--mantine-color-blue-5)' }} onClick={startBattle}>
        Battle Start
      </Button>
      <div
        style={{
          whiteSpace: 'pre-wrap',
          backgroundColor: '#f0f0f0',
          padding: '10px',
          borderRadius: '5px',
          marginTop: '16px',
          minHeight: '100px',
        }}
      >
        {battleLog || 'Battle log will appear here...'}
      </div>
    </Stack>
  );
}
