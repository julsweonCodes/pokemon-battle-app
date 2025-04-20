import { PrismaClient } from '../prisma/generated';
import { db } from './cache';
import type { Pokemon, PokemonSkill } from './cache';

const prisma = new PrismaClient();

export class PersistenceService {
  static async getPokemon(id: number): Promise<Pokemon | null> {
    try {
      const cached = await db.pokemons.get(id);
      if (cached) return cached;

      const fromDb = await prisma.pokemon.findUnique({ where: { id } });
      if (!fromDb) return null;

      const pokemon: Pokemon = {
        id: fromDb.id,
        pokemon_name: fromDb.pokemon_name,
        pokemon_type: fromDb.pokemon_type,
        level: fromDb.level,
        hit_points: fromDb.hit_points,
        max_hit_points: fromDb.max_hit_points,
        battles_won: fromDb.battles_won,
        battles_lost: fromDb.battles_lost,
        image_url: fromDb.image_url || undefined,
        skills: fromDb.skills
      };
      await db.pokemons.put(pokemon);
      return pokemon;
    } catch (error) {
      throw error;
    }
  }

  static async getAllPokemons(): Promise<Pokemon[]> {
    try {
      const cached = await db.pokemons.toArray();
      if (cached.length > 0) return cached;

      const fromDb = await prisma.pokemon.findMany();
      const pokemons = fromDb.map(p => ({
        id: p.id,
        pokemon_name: p.pokemon_name,
        pokemon_type: p.pokemon_type,
        level: p.level,
        hit_points: p.hit_points,
        max_hit_points: p.max_hit_points,
        battles_won: p.battles_won,
        battles_lost: p.battles_lost,
        image_url: p.image_url || undefined,
        skills: p.skills
      }));

      await db.pokemons.bulkPut(pokemons);
      return pokemons;
    } catch (error) {
      throw error;
    }
  }

  static async createPokemon(pokemon: Omit<Pokemon, 'id'>): Promise<Pokemon> {
    try {
      const count = await prisma.pokemon.count();
      const created = await prisma.pokemon.create({
        data: {
          id: count + 1,
          ...pokemon,
          battles_won: 0,
          battles_lost: 0,
          level: pokemon.level || 1,
          hit_points: pokemon.hit_points || 100,
          max_hit_points: pokemon.max_hit_points || 100,
          skills: pokemon.skills || []
        }
      });

      const newPokemon: Pokemon = {
        id: created.id,
        pokemon_name: created.pokemon_name,
        pokemon_type: created.pokemon_type,
        level: created.level,
        hit_points: created.hit_points,
        max_hit_points: created.max_hit_points,
        battles_won: created.battles_won,
        battles_lost: created.battles_lost,
        image_url: created.image_url || undefined,
        skills: created.skills
      };
      await db.pokemons.put(newPokemon);
      return newPokemon;
    } catch (error) {
      throw error;
    }
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>): Promise<void> {
    try {
      await prisma.pokemon.update({
        where: { id },
        data: pokemon
      });

      await db.pokemons.update(id, pokemon);
    } catch (error) {
      throw error;
    }
  }

  static async deletePokemon(id: number): Promise<void> {
    try {
      await prisma.pokemon.delete({ where: { id } });
      await db.pokemons.delete(id);
    } catch (error) {
      throw error;
    }
  }

  static async getSkill(id: number): Promise<PokemonSkill | null> {
    try {
      const cached = await db.skills.get(id);
      if (cached) return cached;

      const fromDb = await prisma.pokemonSkill.findUnique({ where: { id } });
      if (!fromDb) return null;

      const skill: PokemonSkill = {
        id: fromDb.id,
        is_attack: fromDb.is_attack,
        name: fromDb.name,
        pokemon_type: fromDb.pokemon_type,
        damage: fromDb.damage
      };
      await db.skills.put(skill);
      return skill;
    } catch (error) {
      throw error;
    }
  }

  static async getAllSkills(): Promise<PokemonSkill[]> {
    try {
      const cached = await db.skills.toArray();
      if (cached.length > 0) return cached;

      const fromDb = await prisma.pokemonSkill.findMany();
      const skills = fromDb.map(s => ({
        id: s.id,
        is_attack: s.is_attack,
        name: s.name,
        pokemon_type: s.pokemon_type,
        damage: s.damage
      }));
      await db.skills.bulkPut(skills);
      return skills;
    } catch (error) {
      throw error;
    }
  }
} 