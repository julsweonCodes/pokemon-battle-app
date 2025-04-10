'use client';
import { Text, Stack } from '@mantine/core';
import { pokemonFactory } from '@/app/components/pokemon/pokemon';
import { BattleCard } from '@/app/components/pokemon/battle';
export default function Page() {
  const samplePokemon1 = pokemonFactory({ name: 'Bulbasaur', number: '001' });
  const samplePokemon2 = pokemonFactory({ name: 'Bulbasaur', number: '001' });
  return (
    <Stack>
      <Text>This is the page where we can select all the battles would be</Text>
      <BattleCard
        pokemon1={samplePokemon1}
        pokemon2={samplePokemon2}
        battleID="1"
      />
    </Stack>
  );
}
