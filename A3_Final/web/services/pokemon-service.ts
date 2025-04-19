import { db, Pokemon, PokemonSkill, PokemonBattle } from './cache';

export class PokemonService {
  static async createPokemon(pokemon: Omit<Pokemon, 'id'>) {
    try {
      const pokemonId = await db.pokemons.add({
        ...pokemon,
        battles_won: 0,
        battles_lost: 0,
        level: pokemon.level || 1,
        hit_points: pokemon.hit_points || 100,
        max_hit_points: pokemon.max_hit_points || 100,
        skills: pokemon.skills || []
      });
      return pokemonId;
    } catch (error) {
      throw error;
    }
  }

  static async getPokemon(id: number) {
    try {
      const pokemon = await db.pokemons.get(id);
      return pokemon || null;
    } catch (error) {
      throw error;
    }
  }

  static async getAllPokemons() {
    try {
      return await db.pokemons.toArray();
    } catch (error) {
      throw error;
    }
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>) {
    try {
      await db.pokemons.update(id, pokemon);
    } catch (error) {
      throw error;
    }
  }

  static async deletePokemon(id: number) {
    try {
      await db.pokemons.delete(id);
    } catch (error) {
      throw error;
    }
  }

  static async createBattle(battle: Omit<PokemonBattle, 'id'>) {
    try {
      return await db.battles.add(battle);
    } catch (error) {
      throw error;
    }
  }

  static async getBattle(id: number) {
    try {
      return await db.battles.get(id);
    } catch (error) {
      throw error;
    }
  }

  static async createSkill(skill: Omit<PokemonSkill, 'id'>) {
    try {
      return await db.skills.add(skill);
    } catch (error) {
      throw error;
    }
  }

  static async getSkill(id: number) {
    try {
      return await db.skills.get(id);
    } catch (error) {
      throw error;
    }
  }

  static async getAllSkills() {
    try {
      return await db.skills.toArray();
    } catch (error) {
      throw error;
    }
  }
} 
