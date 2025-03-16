import type { PokemonState } from '../dtos/pokemonState';
export const getPokemonData = async (name: string): Promise<PokemonState> => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
  );
  
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon: ${name}`);
  }

  const data = await response.json();
  
  return {
    name: data.name,
    sprites: {
      front: data.sprites.front_default,
      back: data.sprites.back_default
    },
    hp: data.stats[0].base_stat,
    maxHp: data.stats[0].base_stat,
    defense: 0
  };
}; 