export interface PokemonState {
  name: string;
  sprites: {
    front: string;
    back: string;
  };
  hp: number;
  maxHp: number;
  defense: number;
} 