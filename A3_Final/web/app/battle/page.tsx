'use client';
import { Text, Stack, Select, Group, Button, Card, Title } from '@mantine/core';
import { useEffect, useState } from 'react';
import { pokemonFactory } from '@/app/components/pokemon/pokemon';

interface Pokemon {
  pokemon_id: number;
  pokemon_name: string;
  number: string;
  type?: string;
}

export interface FullPokemon {
  name: string;
  hp: number;
  attackSkills: { name: string, damage: number }[];
  defenseSkills: { name: string, damage: number }[];
  imageLink: string;
}

export default function Page() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [selectedPokemon1, setSelectedPokemon1] = useState<string | null>(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState<string | null>(null);
  const [poke1Details, setPoke1Details] = useState<FullPokemon | null>(null);
  const [poke2Details, setPoke2Details] = useState<FullPokemon | null>(null);
  const [battleLog, setBattleLog] = useState<string>('');

  useEffect(() => {
    fetch('/api/pokemon')
      .then((res) => res.json())
      .then((data) => setPokemonList(data.pokemons));
  }, []);

  const pokemonOptions = pokemonList.map((pokemon) => ({
    value: pokemon.pokemon_id.toString(),
    label: pokemon.pokemon_name,
  }));

  useEffect(() => {
    if (selectedPokemon1) {
      const p1Meta = pokemonList.find(p => p.pokemon_id.toString() === selectedPokemon1);
      if (p1Meta) {
        const p1 = pokemonFactory({ name: p1Meta.pokemon_name, number: p1Meta.number }) as FullPokemon;
        setPoke1Details(p1);
      }
    }

    if (selectedPokemon2) {
      const p2Meta = pokemonList.find(p => p.pokemon_id.toString() === selectedPokemon2);
      if (p2Meta) {
        const p2 = pokemonFactory({ name: p2Meta.pokemon_name, number: p2Meta.number }) as FullPokemon;
        setPoke2Details(p2);
      }
    }
  }, [selectedPokemon1, selectedPokemon2, pokemonList]);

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
    <Stack>
      <Group grow>
        <Select
          label="Pokémon 1"
          placeholder="Choose first Pokémon"
          data={pokemonOptions}
          value={selectedPokemon1}
          onChange={setSelectedPokemon1}
          searchable
          clearable
        />
        <Select
          label="Pokémon 2"
          placeholder="Choose second Pokémon"
          data={pokemonOptions}
          value={selectedPokemon2}
          onChange={setSelectedPokemon2}
          searchable
          clearable
        />
      </Group>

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
