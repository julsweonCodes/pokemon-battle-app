
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 6.6.0
 * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
 */
Prisma.prismaVersion = {
  client: "6.6.0",
  engine: "f676762280b54cd07c770017ed3711ddde35f37a"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.TestScalarFieldEnum = {
  id: 'id',
  title: 'title'
};

exports.Prisma.PokemonScalarFieldEnum = {
  pokemon_id: 'pokemon_id',
  pokemon_name: 'pokemon_name',
  pokemon_type: 'pokemon_type',
  level: 'level',
  hit_points: 'hit_points',
  max_hit_points: 'max_hit_points',
  battles_won: 'battles_won',
  battles_lost: 'battles_lost',
  image_url: 'image_url',
  hp_skills: 'hp_skills',
  skills: 'skills',
<<<<<<< HEAD
  movesperformed: 'movesperformed',
  dictionary_id: 'dictionary_id'
=======
  movesperformed: 'movesperformed'
>>>>>>> main
};

exports.Prisma.PokemonBattleScalarFieldEnum = {
  battle_id: 'battle_id',
  pokemon_1_id: 'pokemon_1_id',
  pokemon_2_id: 'pokemon_2_id',
  battle_date: 'battle_date',
  winner_pokemon_id: 'winner_pokemon_id',
  battle_duration: 'battle_duration',
  battle_log: 'battle_log'
};

exports.Prisma.ArchivedBattlesScalarFieldEnum = {
  battle_id: 'battle_id',
  pokemon_1_id: 'pokemon_1_id',
  pokemon_2_id: 'pokemon_2_id',
  battle_date: 'battle_date',
  archive_date: 'archive_date'
};

exports.Prisma.PokemonSkillScalarFieldEnum = {
  pokemon_skill_id: 'pokemon_skill_id',
  skilltype: 'skilltype',
  skilltype_name: 'skilltype_name',
  damage: 'damage'
};

exports.Prisma.PokemonTypeScalarFieldEnum = {
  pokemon_type_id: 'pokemon_type_id',
  pokemontype: 'pokemontype',
  pokemontype_descr: 'pokemontype_descr'
};

exports.Prisma.PokemonHPSkillScalarFieldEnum = {
  skill_id: 'skill_id',
  skill_name: 'skill_name',
  description: 'description'
};

exports.Prisma.PokemonBattleHistScalarFieldEnum = {
  battlehist_id: 'battlehist_id',
  battle_id: 'battle_id',
  pokemon_1_id: 'pokemon_1_id',
  pokemon_2_id: 'pokemon_2_id',
  battle_date: 'battle_date',
  winner_pokemon_id: 'winner_pokemon_id',
  battle_duration: 'battle_duration',
  battle_log: 'battle_log'
};

<<<<<<< HEAD
exports.Prisma.PokemonDictionaryScalarFieldEnum = {
  id: 'id',
  pokemon_name: 'pokemon_name',
  pokemon_type1: 'pokemon_type1',
  pokemon_type2: 'pokemon_type2'
};

=======
>>>>>>> main
exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.JsonNullValueInput = {
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};


exports.Prisma.ModelName = {
  Test: 'Test',
  Pokemon: 'Pokemon',
  PokemonBattle: 'PokemonBattle',
  ArchivedBattles: 'ArchivedBattles',
  PokemonSkill: 'PokemonSkill',
  PokemonType: 'PokemonType',
  PokemonHPSkill: 'PokemonHPSkill',
<<<<<<< HEAD
  PokemonBattleHist: 'PokemonBattleHist',
  PokemonDictionary: 'PokemonDictionary'
=======
  PokemonBattleHist: 'PokemonBattleHist'
>>>>>>> main
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }

        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
