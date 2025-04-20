import { prismaInstance } from '@/app/api/lib/prisma/prisma-singleton';
import { Pokemon, PokemonBattle } from '@/prisma/generated';
import seedrandom from 'seedrandom';
async function createBattle(pokemon_1_id: number, pokemon_2_id: number) {
  const randomSeed = Math.random();

  await prismaInstance.pokemonBattle.create({
    data: {
      pokemon_1_id: pokemon_1_id,
      pokemon_2_id: pokemon_2_id,
      pokemon_1_seed: randomSeed,
      pokemon_2_seed: randomSeed + 1,
    },
  });
}

async function conductPokemonBattle(battle: PokemonBattle) {
  const pokemon1 = await prismaInstance.pokemon.findUnique({
    where: { id: battle.pokemon_1_id },
  });
  const pokemon2 = await prismaInstance.pokemon.findUnique({
    where: { id: battle.pokemon_2_id },
  });

  if (!pokemon1 || !pokemon2) {
    throw new Error('One or both of the pokemon were not found');
  }
  pokemon1.hit_points = pokemon1.max_hit_points;
  pokemon2.hit_points = pokemon2.max_hit_points;

  const p1RandomSeed = seedrandom(battle.pokemon_1_seed.toString());
  const p2RandomSeed = seedrandom(battle.pokemon_2_seed.toString());
  let currentTurn = 0;
  while (pokemon1.hit_points > 0 && pokemon2.hit_points > 0) {
    currentTurn = 1;
    if (currentTurn % 2 == 0) {
      // pokemon 1 goes
      decideAction(pokemon1, p1RandomSeed);
    } else {
      // pokemon 2 goes
      decideAction(pokemon2, p2RandomSeed);
    }
  }
}
type BattleAction = 'attack' | 'defend';
function decideAction(
  pokemon: Pokemon,
  randomSeed: seedrandom.PRNG,
): BattleAction {
  // Get pokemon health ratio
  const healthRatio = pokemon.hit_points / pokemon.max_hit_points;
  const diceRoll = Math.floor(randomSeed() * 10);

  const evaluateAction = (roll: number, threshold: number): BattleAction => {
    if (roll >= threshold) {
      return 'attack';
    } else {
      return 'defend';
    }
  };
  if (healthRatio >= 0.7) {
    // aggressive action
    // 80% chance of attacking
    return evaluateAction(diceRoll, 2);
  } else if (healthRatio >= 0.3) {
    // medium action
    // 50% chance of attacking
    return evaluateAction(diceRoll, 5);
  } else {
    // defensive action
    // 30% chance of attacking
    return evaluateAction(diceRoll, 7);
  }
}
