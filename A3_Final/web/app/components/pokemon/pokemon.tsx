'use client';
import React from 'react';
import { Card, Image, Stack, Tooltip, Select, MultiSelect, Button, Text, Group, Badge } from '@mantine/core';
import { useRouter } from 'next/navigation';
import { POKEMON_LIST, POKEMON_SKILLS } from '../../../constants/pokemon';
import { useState } from 'react';
import { PokemonService } from '../../../services/pokemon-service';

export interface PokemonDisplayProps {
  name: string;
  number: string;
  type: string;
  level: number;
  skillIds: number[];
  image_url: string;
}

export interface PokemonFormProps {
  onSuccess?: () => void;
}

export function PokemonForm({ onSuccess }: PokemonFormProps) {
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const router = useRouter();

  const pokemonData = POKEMON_LIST.find(p => p.name === selectedPokemon);
  const availableSkills = pokemonData?.type
    ? [...POKEMON_SKILLS.filter(s => s.type === pokemonData.type || s.type === 'NORMAL')]
    : [];

  const handleSubmit = async () => {
    if (!selectedPokemon || !pokemonData) return;

    try {
      await PokemonService.createPokemon({
        pokemon_name: selectedPokemon,
        pokemon_type: pokemonData.type,
        level: 1,
        hit_points: 100,
        max_hit_points: 100,
        battles_won: 0,
        battles_lost: 0,
        image_url: pokemonData.image_url,
        skills: selectedSkills
      });
      
      onSuccess?.();
      router.push(`/pokemon`);
    } catch (error) {
      console.error('Error creating Pokemon:', error);
    }
  };

  return (
    <Card withBorder p="lg" w={400}>
      <Stack>
        <Select
          label="Choose your Pokemon"
          placeholder="Type to search Pokemon..."
          data={POKEMON_LIST.map(p => ({ 
            value: p.name, 
            label: p.name,
            group: p.type
          }))}
          value={selectedPokemon}
          onChange={setSelectedPokemon}
          searchable
        />

        {pokemonData && (
          <>
            <Text size="sm" c="dimmed">Type: {pokemonData.type}</Text>
            
            <MultiSelect
              label="Select Skills (max 4)"
              placeholder="Type to search skills..."
              data={availableSkills.map(s => ({
                value: s.name,
                label: `${s.name} (${s.damage} dmg)`,
                group: s.is_attack ? 'Attack Skills' : 'Defense Skills'
              }))}
              value={selectedSkills}
              onChange={(value) => {
                if (value.length <= 4) {
                  setSelectedSkills(value);
                }
              }}
              searchable
            />

            <Image 
              src={pokemonData.image_url} 
              alt={pokemonData.name}
              width={200}
              height={200}
              style={{ alignSelf: 'center' }}
            />

            <Button 
              onClick={handleSubmit}
              disabled={!selectedPokemon || selectedSkills.length === 0}
              fullWidth
            >
              Create Pokemon
            </Button>
          </>
        )}
      </Stack>
    </Card>
  );
}

export default function Pokemon({ name, number, type, level, skillIds = [], image_url }: PokemonDisplayProps) {
  const pokemonData = POKEMON_LIST.find(p => p.name === name);
  const skillDetails = Array.isArray(skillIds) ? skillIds.map(skillId => 
    POKEMON_SKILLS[skillId - 1] // Assuming skill IDs are 1-based
  ).filter(Boolean) : [];

  return (
    <Card withBorder p="lg" w={300}>
      <Stack>
        <Group justify="space-between">
          <Text size="lg" fw={500}>{name}</Text>
          <Text size="sm" c="dimmed">#{number}</Text>
        </Group>

        <Image 
          src={image_url} 
          alt={name}
          width={200}
          height={200}
          style={{ alignSelf: 'center' }}
        />

        <Group justify="space-between">
          <Badge color="blue" size="lg">{type}</Badge>
          <Text size="sm">Level {level}</Text>
        </Group>

        <Stack gap="xs">
          <Text size="sm" fw={500}>Skills:</Text>
          {skillDetails.map((skill, index) => (
            <Group key={index} justify="space-between">
              <Text size="sm">{skill?.name}</Text>
              <Badge color={skill?.is_attack ? 'red' : 'green'}>
                {skill?.is_attack ? 'Attack' : 'Defense'}
              </Badge>
            </Group>
          ))}
        </Stack>
      </Stack>
    </Card>
  );
}

export type PokemonType = {
  name: string;
  number: string;
  imageLink: string;
};
