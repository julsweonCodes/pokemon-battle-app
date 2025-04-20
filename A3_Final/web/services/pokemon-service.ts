import type { Pokemon } from './cache';
import { PersistenceService, PokemonData } from './persistence-service';

export class PokemonService {
  static async createPokemon(pokemon: Omit<Pokemon, 'id'>) {
    try {
      return await PersistenceService.createPokemon(pokemon);
    } catch (error) {
      console.error('Error in PokemonService.createPokemon:', error);
      throw error;
    }
  }

  static async getPokemon(id: number) {
    try {
      return await PersistenceService.getPokemon(id);
    } catch (error) {
      console.error('Error in PokemonService.getPokemon:', error);
      throw error;
    }
  }

  static async getAllPokemons() {
    try {
      const pokemons = await PersistenceService.getAllPokemons();
      if (!pokemons || !Array.isArray(pokemons)) {
        console.warn('No pokemons found or invalid response');
        return [];
      }
      return pokemons;
    } catch (error) {
      console.error('Error in PokemonService.getAllPokemons:', error);
      return [];
    }
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>) {
    try {
      return await PersistenceService.updatePokemon(id, pokemon);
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
