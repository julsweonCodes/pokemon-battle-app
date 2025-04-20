'use client';
import { useState, useEffect } from 'react';
import { Text, Stack, Group, Button, Modal, SimpleGrid, Alert, Card } from '@mantine/core';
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
  
  const {
    pokemon1,
    pokemon2,
    setPokemon1,
    setPokemon2,
    battleLog,
    isSimulating,
    toggleSimulation,
    attack,
    resetBattle
  } = useBattleStore();

  useEffect(() => {
    const loadPokemons = async () => {
      try {
        setLoading(true);
        setError(null);
        const pokemonData = await PokemonService.getAllPokemons();
        
        if (!pokemonData || !Array.isArray(pokemonData)) {
          throw new Error('Invalid Pokemon data received');
        }

        const convertedPokemons = pokemonData.map(pokemon => ({
          pokemon_name: pokemon.pokemon_name,
          id: pokemon.id,
          pokemon_type: pokemon.pokemon_type,
          level: pokemon.level,
          hit_points: pokemon.hit_points ?? 100,
          max_hit_points: pokemon.max_hit_points ?? 100,
          battles_won: pokemon.battles_won ?? 0,
          battles_lost: pokemon.battles_lost ?? 0,
          skills: pokemon.skills,
          image_url: pokemon.image_url || undefined,
          seed: pokemon.seed,
          dbId: pokemon.id
        }));

        setPokemons(convertedPokemons as unknown as Pokemon[]);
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
    skillIds: pokemon.skills.map(s => parseInt(s)),
    image_url: pokemon.image_url || ''
  });

  return (
    <Stack p="md">
      <Text size="xl" fw={700} ta="center">Pokémon Battle Arena</Text>
      
      {error && (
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
                <Text ta="center" c="dimmed">No Pokémon selected</Text>
              )}
            </Card.Section>
            <Card.Section>
              <Stack>
                <Button disabled={!pokemon1 || !pokemon2} onClick={() => attack('normal')}>
                  Attack
                </Button>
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
                <Text ta="center" c="dimmed">No Pokémon selected</Text>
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
      
      {error && (
        <Alert color="red" mb="md" title="Action Failed" withCloseButton onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {error && !loading && (
        <Alert color="red" mb="md">
          {error}
        </Alert>
      )}

      <Text size="lg" fw={500} ta="center" mt="md">Available Pokémon</Text>
      {loading ? (
        <Text ta="center" c="dimmed">Loading Pokemon...</Text>
      ) : pokemons.length === 0 ? (
        <Text ta="center" c="dimmed">No Pokemon available. Add some Pokemon to get started!</Text>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }}>
          {pokemons.map((pokemon) => (
            <Card 
              key={pokemon.id} 
              withBorder 
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (!pokemon1) {
                  setPokemon1(pokemon);
                } else if (!pokemon2) {
                  setPokemon2(pokemon);
                }
              }}
            >
              <PokemonDisplay {...convertToBattlePokemon(pokemon)} />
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
