import Dexie, { Table } from 'dexie';
import { PokemonSchema } from '../validation/jsonSchema/pokemonJsonSchema';

export interface Pokemon extends PokemonSchema {
  id?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Skill {
  id?: number;
  pokemonId: number;
  name: string;
  type: string;
  power: number;
  createdAt: Date;
  updatedAt: Date;
}

export class PokemonDatabase extends Dexie {
  pokemons!: Table<Pokemon>;
  skills!: Table<Skill>;

  constructor() {
    super('PokemonDB');
    this.version(1).stores({
      pokemons: '++id, name, type, level, maxHitPoints, currentHitPoints, battlesWon, battlesLost, image, createdAt, updatedAt',
      skills: '++id, pokemonId, name, type, power, createdAt, updatedAt',
    });
  }
}

export const db = new PokemonDatabase();

export async function initDB() {
  try {
    await db.open();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
} 
