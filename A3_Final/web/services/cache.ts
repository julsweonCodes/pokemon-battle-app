import Dexie, { Table } from 'dexie';

export interface Pokemon {
  id?: number;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points: number;
  max_hit_points: number;
  battles_won: number;
  battles_lost: number;
  image_url?: string;
  skills: string[];
  createdAt?: Date;
}

export interface PokemonSkill {
  id?: number;
  is_attack: boolean;
  name: string;
  pokemon_type: string;
  damage: number;
}

export interface PokemonBattle {
  id?: number;
  pokemon_1_id: number;
  pokemon_2_id: number;
  pokemon_1_seed: number;
  pokemon_2_seed: number;
  battle_date: Date;
  winner_pokemon_id?: number;
  battle_duration?: string;
  battle_log?: any;
}

export class PokemonDatabase extends Dexie {
  pokemons!: Table<Pokemon>;
  skills!: Table<PokemonSkill>;
  battles!: Table<PokemonBattle>;

  constructor() {
    super('PokemonDB_v2');
    this.version(1).stores({
      pokemons: '++id, pokemon_name, pokemon_type, level, hit_points, max_hit_points, battles_won, battles_lost, image_url, skills, createdAt',
      skills: '++id, is_attack, name, pokemon_type, damage',
      battles: '++id, pokemon_1_id, pokemon_2_id, pokemon_1_seed, pokemon_2_seed, battle_date, winner_pokemon_id'
    });
  }
}

export const db = new PokemonDatabase();

export async function initDB() {
  try {
    await db.open();
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
} 
