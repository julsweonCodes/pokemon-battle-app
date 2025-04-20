import { POKEMON_SKILLS } from '../constants/pokemon';
import { PrismaClient } from '../prisma/generated';
import type { PokemonSkill } from './cache';

declare global {
  var prisma: PrismaClient | undefined;
}

export interface PokemonData {
  name: any;
  type: any;
  skillIds: any;
  id?: number;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points: number;
  max_hit_points: number;
  battles_won: number;
  battles_lost: number;
  image_url: string | null;
  skills: number[]; 
  seed?: number | null; 
  dbId?: number;
}

async function getPrismaClient(): Promise<PrismaClient> {
  if (!global.prisma) {
     global.prisma = new PrismaClient();
     await global.prisma.$connect();
  }
  try {
     await global.prisma.$queryRaw`SELECT 1`;
  } catch (e) {
     await global.prisma.$connect(); 
  }
  return global.prisma;
}

export class PersistenceService {

  static async getAllPokemons(forceRefresh: boolean): Promise<PokemonData[]> {
      try {
        const client = await getPrismaClient();
        const dbPokemons = await client.pokemon.findMany({
             orderBy: { id: 'desc' } 
         });
        return dbPokemons as unknown as PokemonData[]; 
      } catch (error) {
        console.error('Error fetching from PostgreSQL:', error);
        throw error; 
      }
  }

  static async createPokemon(pokemon: Omit<PokemonData, 'id' | 'dbId'>): Promise<PokemonData> {
      try {
        const client = await getPrismaClient();
        const newPokemon = await client.pokemon.create({ 
           data: pokemon as any 
         });
        return newPokemon as unknown as PokemonData;
      } catch (error) {
        console.error('Error creating Pokemon in PostgreSQL:', error);
        throw error;
      }
  }

  static async getPokemon(id: number): Promise<PokemonData | null> {
      try {
        const client = await getPrismaClient();
        const dbPokemon = await client.pokemon.findUnique({ where: { id } });
        if (!dbPokemon) return null;
        return dbPokemon as unknown as PokemonData;
      } catch (error) {
        console.error('Error fetching from PostgreSQL:', error);
        throw error;
      }
    }

  static async updatePokemon(id: number, updates: Partial<PokemonData>): Promise<boolean> {
       try {
        const client = await getPrismaClient();
        const { id: updatesId, dbId, ...restUpdates } = updates;
        const dataToUpdate: any = restUpdates; 
        Object.keys(dataToUpdate).forEach(key => dataToUpdate[key] === undefined && delete dataToUpdate[key]);

        const result = await client.pokemon.update({ where: { id }, data: dataToUpdate });
        return !!result;
      } catch (error) {
        console.error('Error updating in PostgreSQL:', error);
        throw error;
      }
  }

  static async deletePokemon(id: number): Promise<boolean> {
       try {
        const client = await getPrismaClient();
        const result = await client.pokemon.delete({ where: { id } });
        return !!result;
      } catch (error) {
        console.error('Error deleting from PostgreSQL:', error);
        throw error;
      }
  }

  // Kept skill methods
  static async getSkill(id: number): Promise<PokemonSkill | undefined> {
    const skills = await this.getAllSkills();
    return skills.find(skill => skill.id === id);
  }

  static async getAllSkills(): Promise<PokemonSkill[]> {
    return POKEMON_SKILLS.map((skill, index) => ({
      ...skill,
      id: index + 1, 
      power: skill.damage,
      accuracy: 100,
      pp: 15,
      description: `${skill.name} is a ${skill.type.toLowerCase()} type move that deals ${skill.damage} damage.`
    }));
  }
}