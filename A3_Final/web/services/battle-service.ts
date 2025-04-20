import { prismaInstance } from '@/app/api/lib/prisma/prisma-singleton';
import { Pokemon, PokemonBattle, PokemonSkill } from '@/prisma/generated';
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

  const pokemon1RandomSeed = seedrandom(battle.pokemon_1_seed.toString());
  const pokemon2RandomSeed = seedrandom(battle.pokemon_2_seed.toString());

  const pokemon1Skills = pokemon1.skills;
  const pokemon2Skills = pokemon2.skills;

  const pokemon1SkillCollection = await getSkills(pokemon1Skills);
  const pokemon2SkillCollection = await getSkills(pokemon2Skills);

  let currentTurn = 0;
  while (pokemon1.hit_points > 0 && pokemon2.hit_points > 0) {
    if (currentTurn % 2 == 0) {
      // pokemon 1 goes
      const action = decideAction(pokemon1, pokemon1RandomSeed);
      const chosenSkill = pickSkill(
        action,
        pokemon1SkillCollection,
        pokemon1RandomSeed,
      );
    } else {
      // pokemon 2 goes
      const action = decideAction(pokemon2, pokemon2RandomSeed);
      const chosenSkill = pickSkill(
        action,
        pokemon2SkillCollection,
        pokemon2RandomSeed,
      );
    }
    currentTurn++;
  }
}
function pickRandomNumber(outOf: number, randomSeed: seedrandom.PRNG) {
  // Out of x (inclusive)
  return Math.floor(randomSeed() * outOf + 1);
}
type BattleAction = 'attack' | 'defend';
function decideAction(
  pokemon: Pokemon,
  randomSeed: seedrandom.PRNG,
): BattleAction {
  // Get pokemon health ratio
  const healthRatio = pokemon.hit_points / pokemon.max_hit_points;
  const diceRoll = pickRandomNumber(9, randomSeed);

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
type PokemonSkillCollection = {
  Attack: PokemonSkill[];
  Defense: PokemonSkill[];
};
async function getSkills(skillList: number[]): Promise<PokemonSkillCollection> {
  // Sort skills by ascending damage
  const pokemonDefenseSkills = await prismaInstance.pokemonSkill.findMany({
    where: { id: { in: skillList }, is_attack: false },
    orderBy: { damage: 'asc' },
  });
  const pokemonAttackSkills = await prismaInstance.pokemonSkill.findMany({
    where: { id: { in: skillList }, is_attack: true },
    orderBy: { damage: 'asc' },
  });
  const pokemonSkillCollection: PokemonSkillCollection = {
    Attack: pokemonAttackSkills,
    Defense: pokemonDefenseSkills,
  };
  return pokemonSkillCollection;
}

function pickSkill(
  action: BattleAction,
  skillCollection: PokemonSkillCollection,
  randomSeed: seedrandom.PRNG,
) {
  if (action == 'attack') {
    // Choose attack skill at random
    const chosenSkill = pickRandomNumber(
      skillCollection.Attack.length - 1,
      randomSeed,
    );
    return skillCollection.Attack[chosenSkill];
  } else {
    // Choose defense skill at random
    const chosenSkill = pickRandomNumber(
      skillCollection.Defense.length - 1,
      randomSeed,
    );
    return skillCollection.Defense[chosenSkill];
  }
}
