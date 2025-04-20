import type { Pokemon } from './cache';
import { PersistenceService, PokemonData } from './persistence-service';

export class PokemonService {
  static async createPokemon(pokemon: Omit<Pokemon, 'id'>) {
    try {
      const persistenceData: Omit<PokemonData, 'id' | 'instance_name' | 'dbId' | 'createdAt'> = {
        ...pokemon,
        image_url: pokemon.image_url ?? null,
        level: pokemon.level ?? 1,
        hit_points: pokemon.hit_points ?? 100,
        max_hit_points: pokemon.max_hit_points ?? 100,
        battles_won: pokemon.battles_won ?? 0,
        battles_lost: pokemon.battles_lost ?? 0,
      };
      return await PersistenceService.createPokemon(persistenceData as any);
    } catch (error) {
      console.error('Error in PokemonService.createPokemon:', error);
      throw error;
    }
  }

  static async getPokemon(id: number): Promise<Pokemon | null> {
    try {
      const pokemonData = await PersistenceService.getPokemon(id);
      if (!pokemonData) return null;
      return {
        ...pokemonData,
        image_url: pokemonData.image_url ?? undefined
      } as Pokemon;
    } catch (error) {
      console.error('Error in PokemonService.getPokemon:', error);
      throw error;
    }
  }

  static async getAllPokemons(forceRefresh: boolean = false): Promise<Pokemon[]> {
    try {
      console.log(`[PokemonService] getAllPokemons called. forceRefresh: ${forceRefresh}`);
      const pokemons = await PersistenceService.getAllPokemons(forceRefresh);
      console.log(`[PokemonService] getAllPokemons returned ${pokemons.length} Pokemon`);
      return pokemons as Pokemon[];
    } catch (error) {
      console.error('[PokemonService] Error fetching Pokemon:', error);
      return [];
    }
  }

  static async updatePokemon(id: number, pokemonUpdate: Partial<Pokemon>) {
    try {
      const persistenceUpdate: Partial<PokemonData> = {
        ...pokemonUpdate,
        image_url: pokemonUpdate.image_url === undefined ? undefined : (pokemonUpdate.image_url ?? null)
      };
      Object.keys(persistenceUpdate).forEach(key => persistenceUpdate[key as keyof typeof persistenceUpdate] === undefined && delete persistenceUpdate[key as keyof typeof persistenceUpdate]);

      return await PersistenceService.updatePokemon(id, persistenceUpdate);
    } catch (error) {
      console.error('Error in PokemonService.updatePokemon:', error);
      throw error;
    }
  }

  static async deletePokemon(id: number) {
    try {
      return await PersistenceService.deletePokemon(id);
    } catch (error) {
      console.error('Error in PokemonService.deletePokemon:', error);
      throw error;
    }
  }

  static async getSkill(id: number) {
    try {
      return await PersistenceService.getSkill(id);
    } catch (error) {
      console.error('Error in PokemonService.getSkill:', error);
      throw error;
    }
  }

  static async getAllSkills() {
    try {
      return await PersistenceService.getAllSkills();
    } catch (error) {
      console.error('Error in PokemonService.getAllSkills:', error);
      throw error;
    }
  }
} 
