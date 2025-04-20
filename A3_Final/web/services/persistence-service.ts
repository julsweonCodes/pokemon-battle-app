import { db, Pokemon, PokemonSkill, initDB } from './cache';
import { POKEMON_LIST, POKEMON_SKILLS } from '../constants/pokemon';
import { PrismaClient } from '@prisma/client';

interface PrismaPokemon {
  id: number;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points: number;
  max_hit_points: number;
  battles_won: number;
  battles_lost: number;
  image_url: string | null;
  skills: string[];
}

interface PokemonData {
  id?: number;
  pokemon_name: string;
  pokemon_type: string;
  level: number;
  hit_points: number;
  max_hit_points: number;
  battles_won: number;
  battles_lost: number;
  image_url: string;
  skills: string[];
  createdAt?: Date;
  dbId?: number;
}

interface PokemonSkillData {
  name: string;
  type: string;
  damage: number;
  is_attack: boolean;
}

interface PokemonListItem {
  name: string;
  type: string;
  image_url: string;
}

let prisma: PrismaClient | null = null;

async function getPrismaClient(): Promise<PrismaClient | null> {
  if (typeof window !== 'undefined') {
    return null;
  }

  if (!prisma) {
    try {
      prisma = new PrismaClient();
      await prisma.$connect();
    } catch (error) {
      console.error('Failed to initialize Prisma client:', error);
      return null;
    }
  }
  return prisma;
}

function getSkillsForType(type: string): string[] {
  return POKEMON_SKILLS
    .filter(skill => skill.type === type)
    .map(skill => skill.name);
}

export class PersistenceService {
  private static isServer = typeof window === 'undefined';
  private static initializationPromise: Promise<void> | null = null;

  private static async initialize() {
    console.log('[persistence-service.ts] initialize() called.');
    try {
      if (!this.isServer) {
        console.log('[persistence-service.ts] Calling initDB()...');
        await initDB();
        console.log('[persistence-service.ts] initDB() finished.');
      }
      console.log('[persistence-service.ts] PersistenceService initialized successfully.');
    } catch (error) {
      console.error('[persistence-service.ts] PersistenceService initialization failed:', error);
      this.initializationPromise = null; 
      throw error;
    }
  }

  private static ensureInitialized() {
    const callId = Math.random().toString(36).substring(7); 
    console.log(`[persistence-service.ts] ensureInitialized() called [${callId}]. Promise exists: ${!!this.initializationPromise}`);
    if (!this.initializationPromise) {
      console.log(`[persistence-service.ts] Creating initializationPromise [${callId}]...`);
      this.initializationPromise = this.initialize();
      this.initializationPromise.then(
        () => console.log(`[persistence-service.ts] InitializationPromise [${callId}] RESOLVED successfully.`),
        (err) => console.error(`[persistence-service.ts] InitializationPromise [${callId}] REJECTED:`, err)
      );
    } else {
        console.log(`[persistence-service.ts] Reusing existing initializationPromise [${callId}].`);
    }
    return this.initializationPromise;
  }

  static async getAllPokemons() {
    const callId = Math.random().toString(36).substring(7);
    console.log(`[persistence-service.ts] getAllPokemons [${callId}] called. Awaiting ensureInitialized...`);
    try {
        await this.ensureInitialized();
        console.log(`[persistence-service.ts] getAllPokemons [${callId}] ensureInitialized resolved. isServer: ${this.isServer}`);
    } catch (initError) {
        console.error(`[persistence-service.ts] getAllPokemons [${callId}] FAILED during initialization:`, initError);
        throw initError; 
    }
    
    if (!this.isServer) {
      // dexie client because indexed db doesnt work server side
      try {
        const isOpen = db.isOpen();
        console.log(`[persistence-service.ts] getAllPokemons [${callId}] - Before Dexie call. db.isOpen(): ${isOpen}`);
        if (!isOpen) {
          console.warn(`[persistence-service.ts] getAllPokemons [${callId}] - DB closed unexpectedly! Attempting recovery open...`);
          await db.open();
          console.log(`[persistence-service.ts] getAllPokemons [${callId}] - Recovery open finished. db.isOpen(): ${db.isOpen()}`);
          if(!db.isOpen()) throw new Error("Recovery open failed!");
        }
        console.log(`[persistence-service.ts] getAllPokemons [${callId}] - Calling db.pokemons.toArray()...`);
        const result = await db.pokemons.toArray();
        console.log(`[persistence-service.ts] getAllPokemons [${callId}] - db.pokemons.toArray() succeeded.`);
        return result;
      } catch (error) {
        console.error(`[persistence-service.ts] getAllPokemons [${callId}] - Error fetching from Dexie:`, error);
        throw error; 
      }
    } else {
       console.log(`[persistence-service.ts] getAllPokemons [${callId}] - Running server-side logic.`);
      try {
        const client = await getPrismaClient();
        if (!client) {
          throw new Error('PostgreSQL client not available on server');
        }
        const dbPokemons = await client.pokemon.findMany({ orderBy: { id: 'desc' } });
        return dbPokemons.map((dbPokemon) => ({
          id: dbPokemon.id,
          dbId: dbPokemon.id,
          pokemon_name: dbPokemon.pokemon_name,
          pokemon_type: dbPokemon.pokemon_type,
          level: dbPokemon.level,
          hit_points: dbPokemon.hit_points,
          max_hit_points: dbPokemon.max_hit_points,
          battles_won: dbPokemon.battles_won,
          battles_lost: dbPokemon.battles_lost,
          image_url: dbPokemon.image_url || '',
          skills: dbPokemon.skills,
          createdAt: new Date() 
        }));
      } catch (error) {
        console.error('[persistence-service.ts] getAllPokemons - Error fetching from PostgreSQL:', error);
        throw error; 
      }
    }
  }

  static async createPokemon(pokemon: Omit<PokemonData, 'id'>) {
    await this.ensureInitialized(); 
    
    if (!this.isServer) {
      try {
        if (!db.isOpen()) throw new Error("Dexie DB not open for create");
        const dexieId = await db.pokemons.add({
          ...pokemon,
          createdAt: new Date()
        });
        return { id: dexieId, ...pokemon };
      } catch (error) {
        console.error('Error creating Pokemon in Dexie:', error);
        throw error;
      }
    } else {
      try {
        const client = await getPrismaClient();
        if (!client) throw new Error('PostgreSQL client not available');
        const dbPokemon = await client.pokemon.create({ 
           data: {
              pokemon_name: pokemon.pokemon_name,
              pokemon_type: pokemon.pokemon_type,
              level: pokemon.level,
              hit_points: pokemon.hit_points,
              max_hit_points: pokemon.max_hit_points,
              battles_won: pokemon.battles_won,
              battles_lost: pokemon.battles_lost,
              image_url: pokemon.image_url,
              skills: pokemon.skills
            }
         });
         return {
            id: dbPokemon.id,
            dbId: dbPokemon.id,
            ...pokemon,
            skills: dbPokemon.skills,
            createdAt: new Date()
         };
      } catch (error) {
        console.error('Error creating Pokemon in PostgreSQL:', error);
        throw error;
      }
    }
  }

  static async getPokemon(id: number) {
    await this.ensureInitialized(); 
    
    if (!this.isServer) {
      try {
        if (!db.isOpen()) throw new Error("Dexie DB not open for get");
        return await db.pokemons.get(id);
      } catch (error) {
        console.error('Error fetching from Dexie:', error);
        throw error;
      }
    } else {
      try {
        const client = await getPrismaClient();
        if (!client) throw new Error('PostgreSQL client not available');
        const dbPokemon = await client.pokemon.findUnique({ where: { id } });
        if (!dbPokemon) return null;
        return {
            id: dbPokemon.id,
            dbId: dbPokemon.id,
            pokemon_name: dbPokemon.pokemon_name,
            pokemon_type: dbPokemon.pokemon_type,
            level: dbPokemon.level,
            hit_points: dbPokemon.hit_points,
            max_hit_points: dbPokemon.max_hit_points,
            battles_won: dbPokemon.battles_won,
            battles_lost: dbPokemon.battles_lost,
            image_url: dbPokemon.image_url || '',
            skills: dbPokemon.skills,
            createdAt: new Date()
        };
      } catch (error) {
        console.error('Error fetching from PostgreSQL:', error);
        throw error;
      }
    }
  }

  static async updatePokemon(id: number, updates: Partial<PokemonData>) {
    await this.ensureInitialized(); 
    
    if (!this.isServer) {
      try {
        if (!db.isOpen()) throw new Error("Dexie DB not open for update");
        await db.pokemons.update(id, updates);
        return true;
      } catch (error) {
        console.error('Error updating in Dexie:', error);
        throw error;
      }
    } else {
       try {
        const client = await getPrismaClient();
        if (!client) throw new Error('PostgreSQL client not available');
        const data: any = { ...updates }; 
        await client.pokemon.update({ where: { id }, data });
        return true;
      } catch (error) {
        console.error('Error updating in PostgreSQL:', error);
        throw error;
      }
    }
  }

  static async deletePokemon(id: number) {
    await this.ensureInitialized();
    
    if (!this.isServer) {
      try {
        if (!db.isOpen()) throw new Error("Dexie DB not open for delete");
        await db.pokemons.delete(id);
        return true;
      } catch (error) {
        console.error('Error deleting from Dexie:', error);
        throw error;
      }
    } else {
       try {
        const client = await getPrismaClient();
        if (!client) throw new Error('PostgreSQL client not available');
        await client.pokemon.delete({ where: { id } });
        return true;
      } catch (error) {
        console.error('Error deleting from PostgreSQL:', error);
        throw error;
      }
    }
  }

  static async recordBattleResult(winnerId: number, loserId: number) {
    await this.ensureInitialized(); 
    console.log(`[persistence-service.ts] recordBattleResult called: Winner ID ${winnerId}, Loser ID ${loserId}`);

    if (!this.isServer) {
      let dexieSuccess = false;
      try {
        if (!db.isOpen()) throw new Error("[persistence-service.ts] Dexie DB not open for recordBattleResult");
        console.log(`[persistence-service.ts] Starting Dexie transaction for battle result...`);
        await db.transaction('rw', db.pokemons, async () => {
          console.log(`[persistence-service.ts] Dexie transaction: Updating winner ${winnerId}`);
          await db.pokemons.where('id').equals(winnerId).modify({ $inc: { battles_won: 1 } });
          console.log(`[persistence-service.ts] Dexie transaction: Updating loser ${loserId}`);
          await db.pokemons.where('id').equals(loserId).modify({ $inc: { battles_lost: 1 } });
          console.log(`[persistence-service.ts] Dexie transaction: Modifications complete.`);
        });
        console.log(`[persistence-service.ts] Dexie transaction committed. Dexie updated for battle: Winner ${winnerId}, Loser ${loserId}`);
        dexieSuccess = true;
      } catch (error) {
        console.error('[persistence-service.ts] Error recording battle result in Dexie:', error);
      }

      if (dexieSuccess) { 
          console.log(`[persistence-service.ts] Calling API route /api/battle/record to update PostgreSQL...`);
          try {
              const response = await fetch('/api/battle/record', {
                  method: 'POST',
                  headers: {
                      'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({ winnerId, loserId }),
              });

              if (!response.ok) {
                  const errorData = await response.json();
                  throw new Error(errorData.error || `API request failed with status ${response.status}`);
              }
              const result = await response.json();
              console.log(`[persistence-service.ts] API route response:`, result);
              return true; 
          } catch (error) {
              console.error('[persistence-service.ts] Error calling /api/battle/record:', error);
              return false;
          }
      } else {
          console.warn('[persistence-service.ts] Skipping PostgreSQL update via API because Dexie update failed.');
          return false; 
      }

    } else {
      return false; 
    }
  }

  static async getSkill(id: number) {
    await this.ensureInitialized(); 
    if (!db.isOpen()) throw new Error("Dexie DB not open for getSkill");
    return db.skills.get(id);
  }

  static async getAllSkills() {
    await this.ensureInitialized(); 
    if (!db.isOpen()) throw new Error("Dexie DB not open for getAllSkills");
    return db.skills.toArray();
  }

  static async prepopulatePokemons() {
    await this.ensureInitialized(); 
    
    if (!this.isServer) {
      try {
        if (!db.isOpen()) throw new Error("Dexie DB not open for prepopulate");
        const count = await db.pokemons.count();
        if (count === 0) {
          for (const pokemon of POKEMON_LIST) {
            await db.pokemons.add({
              pokemon_name: pokemon.name,
              pokemon_type: pokemon.type,
              level: Math.floor(Math.random() * 50) + 1,
              hit_points: Math.floor(Math.random() * 100) + 50,
              max_hit_points: Math.floor(Math.random() * 100) + 50,
              battles_won: 0,
              battles_lost: 0,
              image_url: pokemon.image_url,
              skills: getSkillsForType(pokemon.type),
              createdAt: new Date()
            });
          }
        }
        return true;
      } catch (error) {
        console.error('Error prepopulating Dexie:', error);
        throw error;
      }
    } else {
      try {
        const client = await getPrismaClient();
        if (!client) throw new Error('PostgreSQL client not available');
        const count = await client.pokemon.count();
        if (count === 0) {
          for (const pokemon of POKEMON_LIST) {
            await client.pokemon.create({
              data: {
                pokemon_name: pokemon.name,
                pokemon_type: pokemon.type,
                level: Math.floor(Math.random() * 50) + 1,
                hit_points: Math.floor(Math.random() * 100) + 50,
                max_hit_points: Math.floor(Math.random() * 100) + 50,
                battles_won: 0,
                battles_lost: 0,
                image_url: pokemon.image_url,
                skills: getSkillsForType(pokemon.type)
              }
            });
          }
        }
        return true;
      } catch (error) {
        console.error('Error prepopulating PostgreSQL:', error);
        throw error;
      }
    }
  }
}