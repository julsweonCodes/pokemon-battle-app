'use client';
import { useState, useEffect } from 'react';
import { Text, Stack, Group, Button, Modal, SimpleGrid, Alert, Card, NumberInput, ActionIcon } from '@mantine/core';
import { IconArchive } from '@tabler/icons-react';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../constants/pokemon';
import { Pokemon as PokemonDisplay } from '@/app/components/pokemon/pokemon';
import { PokemonService } from '../../services/pokemon-service';
import { useBattleStore } from '@/app/stores/battle';
import { Pokemon } from '@/services/cache';

interface PokemonData {
  id: number;
  name: string;
  type: string;
  level: number;
  image_url: string;
  skillIds: number[];
  dbId: number;
}

interface BattlePokemon {
  name: string;
  number: string;
  type: string;
  level: number;
  skillIds: number[];
  image_url: string;
}

export default function Battle() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [seedValue, setSeedValue] = useState<string | number>(123);
  const [apiError, setApiError] = useState<string | null>(null);
  
  const {
    pokemon1,
    pokemon2,
    setPokemon1,
    setPokemon2,
    battleLog,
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
        
        // Add timestamp to URL to prevent caching
        const timestamp = new Date().getTime();
        const url = `/api/pokemon?_t=${timestamp}`;
        
        console.log(`[Battle] Fetching Pokemon from API (${timestamp})...`);
        
        // Use fetch with no-cache and no-store options
        const response = await fetch(url, { 
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        });
        
        if (!response.ok) {
            console.error('[Battle] API response not OK:', response.status, response.statusText);
            throw new Error(`Failed to fetch initial pokemon list: ${response.status} ${response.statusText}`);
        }
        
        const pokemonData = await response.json();
        console.log('[Battle] Received Pokemon data:', pokemonData);
        
        if (!Array.isArray(pokemonData)) {
          console.error('[Battle] Pokemon data is not an array:', pokemonData);
          throw new Error('Pokemon data format is invalid');
        }
        
        if (pokemonData.length === 0) {
          console.warn('[Battle] Received empty Pokemon array');
        }
        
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

  const convertToBattlePokemon = (pokemon: Pokemon): BattlePokemon => ({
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
          
          if (pokemon1?.id === pokemonId) setPokemon1(null);
          if (pokemon2?.id === pokemonId) setPokemon2(null);

      } catch (err) {
          console.error('Error archiving pokemon:', err);
          setApiError(err instanceof Error ? err.message : 'An unknown error occurred');
      }
  };

  return (
    <Stack p="md">
      <Group justify="space-between">
        <Text size="xl" fw={700} ta="center">Pokémon Battle Arena</Text>
        <Button color="blue" onClick={() => {
          setLoading(true);
          setError(null);
          
          // Add timestamp to URL to prevent caching
          const timestamp = new Date().getTime();
          const url = `/api/pokemon?_t=${timestamp}`;
          
          console.log(`[Battle] Manually refreshing Pokemon data (${timestamp})...`);
          
          fetch(url, { 
            cache: 'no-store',
            headers: {
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache',
              'Expires': '0'
            }
          })
            .then(res => {
              if (!res.ok) {
                console.error('[Battle] Manual refresh failed:', res.status, res.statusText);
                throw new Error(`Failed to refresh Pokemon: ${res.status} ${res.statusText}`);
              }
              return res.json();
            })
            .then(data => {
              console.log('[Battle] Manual refresh succeeded, data:', data);
              if (Array.isArray(data)) {
                setPokemons(data);
              } else {
                console.error('[Battle] Manual refresh returned non-array:', data);
                throw new Error('Received invalid data format');
              }
              setLoading(false);
            })
            .catch(err => {
              console.error('[Battle] Manual refresh error:', err);
              setError('Failed to refresh: ' + (err.message || 'Unknown error'));
              setLoading(false);
            });
        }}>Refresh Pokemon</Button>
      </Group>
      
      <Group justify="center" mb="md">
        <NumberInput
          label="Battle Seed"
          placeholder="Enter seed value"
          value={seedValue}
          onChange={setSeedValue}
          allowDecimal={false}
          step={1}
          miw={150}
        />
        <Button onClick={() => typeof seedValue === 'number' && setSeed(seedValue)} disabled={typeof seedValue !== 'number'}>
          Set Seed
        </Button>
        <Button onClick={removeSeed} color="orange">
          Remove Seed
        </Button>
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
              {pokemon1 ? (
                <PokemonDisplay {...convertToBattlePokemon(pokemon1)} />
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
              {pokemon2 ? (
                <PokemonDisplay {...convertToBattlePokemon(pokemon2)} />
              ) : (
                <Text ta="center" c="dimmed">Select Pokémon 2</Text>
              )}
            </Card.Section>
            <Card.Section>
              <Stack>
                <Button 
                  color={isSimulating ? 'red' : 'blue'} 
                  onClick={toggleSimulation}
                  disabled={!pokemon1 || !pokemon2}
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
                 opacity: (pokemon1?.id === pokemon.id || pokemon2?.id === pokemon.id) ? 0.5 : 1 
              }}
            >
              <Card.Section onClick={() => {
                 if (pokemon1?.id === pokemon.id || pokemon2?.id === pokemon.id) return;
                 if (!pokemon1) setPokemon1(pokemon);
                 else if (!pokemon2) setPokemon2(pokemon);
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

      <Card withBorder mt="md">
        <Stack>
          <Text size="lg" fw={500}>Battle Log</Text>
          <Stack>
            {battleLog.map((log, index) => (
              <Text key={index} size="sm">{log}</Text>
            ))}
          </Stack>
        </Stack>
      </Card>
    </Stack>
  );
}
