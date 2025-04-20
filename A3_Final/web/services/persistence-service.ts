import { db, Pokemon, PokemonSkill, initDB } from './cache';
import { POKEMON_LIST, POKEMON_SKILLS } from '../constants/pokemon';

export class PersistenceService {
  private static initialized = false;

  private static async ensureInitialized() {
    if (!this.initialized) {
      await initDB();
      this.initialized = true;
    }
  }

  static async createPokemon(pokemon: Omit<Pokemon, 'id'>) {
    await this.ensureInitialized();
    const id = await db.pokemons.add(pokemon);
    return { id, ...pokemon } as Pokemon;
  }

  static async getPokemon(id: number) {
    await this.ensureInitialized();
    return db.pokemons.get(id);
  }

  static async getAllPokemons() {
    await this.ensureInitialized();
    return db.pokemons.toArray();
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>) {
    await this.ensureInitialized();
    return db.pokemons.update(id, pokemon);
  }

  static async deletePokemon(id: number) {
    await this.ensureInitialized();
    return db.pokemons.delete(id);
  }

  static async getSkill(id: number) {
    await this.ensureInitialized();
    return db.skills.get(id);
  }

  static async getAllSkills() {
    await this.ensureInitialized();
    return db.skills.toArray();
  }

  static async prepopulatePokemons() {
    await this.ensureInitialized();
    
    // Clear existing Pokemon
    await db.pokemons.clear();
    
    const starterPokemons = [
      {
        name: 'Pikachu',
        skills: ['Thunderbolt', 'Thunder Wave', 'Thunder', 'Electric Shield']
      },
      {
        name: 'Charizard',
        skills: ['Flamethrower', 'Fire Blast', 'Will-O-Wisp', 'Flame Guard']
      },
      {
        name: 'Blastoise',
        skills: ['Hydro Pump', 'Surf', 'Aqua Ring', 'Water Veil']
      },
      {
        name: 'Mewtwo',
        skills: ['Psychic', 'Psybeam', 'Calm Mind', 'Barrier']
      }
    ];
    
    const createdPokemons = [];
    
    for (const starter of starterPokemons) {
      const pokemonData = POKEMON_LIST.find(p => p.name === starter.name);
      if (!pokemonData) continue;
      
      const pokemon: Omit<Pokemon, 'id'> = {
        pokemon_name: pokemonData.name,
        pokemon_type: pokemonData.type,
        level: 1,
        hit_points: 100,
        max_hit_points: 100,
        battles_won: 0,
        battles_lost: 0,
        image_url: pokemonData.image_url,
        skills: starter.skills
      };
      
      const id = await db.pokemons.add(pokemon);
      createdPokemons.push({ id, ...pokemon });
    }
    
    return createdPokemons;
  }
}