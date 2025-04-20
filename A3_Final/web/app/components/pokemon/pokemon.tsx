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
              fallbackSrc="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png';
              }}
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

interface PokemonProps {
  name: string;
  number: string;
  type: string;
  level: number;
  skillIds?: number[];
}

interface PokemonSkill {
  name: string;
  is_attack: boolean;
}

export default function Pokemon({ name, number, type, level, skillIds = [] }: PokemonProps) {
  const skills: PokemonSkill[] = (skillIds || []).map(id => {
    const skill = POKEMON_SKILLS[id - 1];
    return skill || { name: 'Unknown Skill', is_attack: false };
  });

  const pokemonData = POKEMON_LIST.find(p => p.name === name);
  const imageUrl = pokemonData?.image_url || "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png";

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Card.Section>
        <div style={{ 
          width: '100%', 
          height: '200px', 
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5'
        }}>
          <Image
            src={imageUrl}
            alt={name}
            fallbackSrc="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png"
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain'
            }}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/0.png";
            }}
          />
        </div>
      </Card.Section>

      <Stack mt="md" gap="xs">
        <Group justify="space-between">
          <Text fw={500} size="lg">{name}</Text>
          <Text size="sm" c="dimmed">#{number}</Text>
        </Group>

        <Group>
          <Badge color="blue" variant="light">{type}</Badge>
          <Badge color="yellow" variant="light">Lv. {level}</Badge>
        </Group>

        <Text size="sm" c="dimmed">Skills:</Text>
        <Group gap="xs">
          {skills.map((skill: PokemonSkill, index: number) => (
            <Badge 
              key={index} 
              color={skill.is_attack ? 'red' : 'green'} 
              variant="light"
            >
              {skill.name}
            </Badge>
          ))}
        </Group>
      </Stack>
    </Card>
  );
}

export type PokemonType = {
  imageLink: unknown;
  name: string;
  number: string;
  image_url: string;
};
