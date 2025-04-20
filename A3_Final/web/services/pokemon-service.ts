import type { Pokemon } from './cache';
import { PersistenceService } from './persistence-service';

export class PokemonService {
  static async createPokemon(pokemon: Omit<Pokemon, 'id'>) {
    return PersistenceService.createPokemon(pokemon);
  }

  static async getPokemon(id: number) {
    return PersistenceService.getPokemon(id);
  }

  static async getAllPokemons() {
    return PersistenceService.getAllPokemons();
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>) {
    return PersistenceService.updatePokemon(id, pokemon);
  }

  static async deletePokemon(id: number) {
    return PersistenceService.deletePokemon(id);
  }

  static async getSkill(id: number) {
    return PersistenceService.getSkill(id);
  }

  static async getAllSkills() {
    return PersistenceService.getAllSkills();
  }
} 
