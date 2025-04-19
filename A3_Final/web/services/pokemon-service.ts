import { db, Pokemon } from '../../cache';

export class PokemonService {
  static async createPokemon(pokemon: Omit<Pokemon, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const pokemonId = await db.pokemons.add({
        ...pokemon,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await Promise.all(
        pokemon.skills.map((skill) =>
          db.skills.add({
            pokemonId: pokemonId as number,
            name: skill.name,
            type: skill.type,
            power: skill.power,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
        )
      );

      return pokemonId;
    } catch (error) {
      console.error('Error creating Pokemon in IndexedDB:', error);
      throw error;
    }
  }

  static async getPokemon(id: number) {
    try {
      const pokemon = await db.pokemons.get(id);
      if (!pokemon) return null;

      const skills = await db.skills.where('pokemonId').equals(id).toArray();
      return { ...pokemon, skills };
    } catch (error) {
      console.error('Error getting Pokemon from IndexedDB:', error);
      throw error;
    }
  }

  static async getAllPokemons() {
    try {
      const pokemons = await db.pokemons.toArray();
      const pokemonsWithSkills = await Promise.all(
        pokemons.map(async (pokemon) => {
          const skills = await db.skills.where('pokemonId').equals(pokemon.id!).toArray();
          return { ...pokemon, skills };
        })
      );
      return pokemonsWithSkills;
    } catch (error) {
      console.error('Error getting all Pokemons from IndexedDB:', error);
      throw error;
    }
  }

  static async updatePokemon(id: number, pokemon: Partial<Pokemon>) {
    try {
      await db.pokemons.update(id, {
        ...pokemon,
        updatedAt: new Date(),
      });

      if (pokemon.skills) {

        await db.skills.where('pokemonId').equals(id).delete();
      
        await Promise.all(
          pokemon.skills.map((skill) =>
            db.skills.add({
              pokemonId: id,
              name: skill.name,
              type: skill.type,
              power: skill.power,
              createdAt: new Date(),
              updatedAt: new Date(),
            })
          )
        );
      }
    } catch (error) {
      console.error('Error updating Pokemon in IndexedDB:', error);
      throw error;
    }
  }

  static async deletePokemon(id: number) {
    try {
      await db.transaction('rw', db.pokemons, db.skills, async () => {
        await db.skills.where('pokemonId').equals(id).delete();
        await db.pokemons.delete(id);
      });
    } catch (error) {
      console.error('Error deleting Pokemon from IndexedDB:', error);
      throw error;
    }
  }
} 
