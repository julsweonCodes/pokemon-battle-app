
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Test
 * 
 */
export type Test = $Result.DefaultSelection<Prisma.$TestPayload>
/**
 * Model Pokemon
 * 
 */
export type Pokemon = $Result.DefaultSelection<Prisma.$PokemonPayload>
/**
 * Model PokemonBattle
 * 
 */
export type PokemonBattle = $Result.DefaultSelection<Prisma.$PokemonBattlePayload>
/**
 * Model ArchivedBattles
 * 
 */
export type ArchivedBattles = $Result.DefaultSelection<Prisma.$ArchivedBattlesPayload>
/**
 * Model PokemonSkill
 * 
 */
export type PokemonSkill = $Result.DefaultSelection<Prisma.$PokemonSkillPayload>
/**
 * Model PokemonType
 * 
 */
export type PokemonType = $Result.DefaultSelection<Prisma.$PokemonTypePayload>
/**
 * Model PokemonHPSkill
 * 
 */
export type PokemonHPSkill = $Result.DefaultSelection<Prisma.$PokemonHPSkillPayload>
/**
 * Model PokemonBattleHist
 * 
 */
export type PokemonBattleHist = $Result.DefaultSelection<Prisma.$PokemonBattleHistPayload>
<<<<<<< HEAD
/**
 * Model PokemonDictionary
 * 
 */
export type PokemonDictionary = $Result.DefaultSelection<Prisma.$PokemonDictionaryPayload>
=======
>>>>>>> main

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Tests
 * const tests = await prisma.test.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Tests
   * const tests = await prisma.test.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.test`: Exposes CRUD operations for the **Test** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tests
    * const tests = await prisma.test.findMany()
    * ```
    */
  get test(): Prisma.TestDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemon`: Exposes CRUD operations for the **Pokemon** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pokemon
    * const pokemon = await prisma.pokemon.findMany()
    * ```
    */
  get pokemon(): Prisma.PokemonDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemonBattle`: Exposes CRUD operations for the **PokemonBattle** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonBattles
    * const pokemonBattles = await prisma.pokemonBattle.findMany()
    * ```
    */
  get pokemonBattle(): Prisma.PokemonBattleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.archivedBattles`: Exposes CRUD operations for the **ArchivedBattles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ArchivedBattles
    * const archivedBattles = await prisma.archivedBattles.findMany()
    * ```
    */
  get archivedBattles(): Prisma.ArchivedBattlesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemonSkill`: Exposes CRUD operations for the **PokemonSkill** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonSkills
    * const pokemonSkills = await prisma.pokemonSkill.findMany()
    * ```
    */
  get pokemonSkill(): Prisma.PokemonSkillDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemonType`: Exposes CRUD operations for the **PokemonType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonTypes
    * const pokemonTypes = await prisma.pokemonType.findMany()
    * ```
    */
  get pokemonType(): Prisma.PokemonTypeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemonHPSkill`: Exposes CRUD operations for the **PokemonHPSkill** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonHPSkills
    * const pokemonHPSkills = await prisma.pokemonHPSkill.findMany()
    * ```
    */
  get pokemonHPSkill(): Prisma.PokemonHPSkillDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pokemonBattleHist`: Exposes CRUD operations for the **PokemonBattleHist** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonBattleHists
    * const pokemonBattleHists = await prisma.pokemonBattleHist.findMany()
    * ```
    */
  get pokemonBattleHist(): Prisma.PokemonBattleHistDelegate<ExtArgs, ClientOptions>;
<<<<<<< HEAD

  /**
   * `prisma.pokemonDictionary`: Exposes CRUD operations for the **PokemonDictionary** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PokemonDictionaries
    * const pokemonDictionaries = await prisma.pokemonDictionary.findMany()
    * ```
    */
  get pokemonDictionary(): Prisma.PokemonDictionaryDelegate<ExtArgs, ClientOptions>;
=======
>>>>>>> main
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.6.0
   * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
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

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
<<<<<<< HEAD
      modelProps: "test" | "pokemon" | "pokemonBattle" | "archivedBattles" | "pokemonSkill" | "pokemonType" | "pokemonHPSkill" | "pokemonBattleHist" | "pokemonDictionary"
=======
      modelProps: "test" | "pokemon" | "pokemonBattle" | "archivedBattles" | "pokemonSkill" | "pokemonType" | "pokemonHPSkill" | "pokemonBattleHist"
>>>>>>> main
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Test: {
        payload: Prisma.$TestPayload<ExtArgs>
        fields: Prisma.TestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TestFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TestFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          findFirst: {
            args: Prisma.TestFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TestFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          findMany: {
            args: Prisma.TestFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          create: {
            args: Prisma.TestCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          createMany: {
            args: Prisma.TestCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TestCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          delete: {
            args: Prisma.TestDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          update: {
            args: Prisma.TestUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          deleteMany: {
            args: Prisma.TestDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TestUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TestUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>[]
          }
          upsert: {
            args: Prisma.TestUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TestPayload>
          }
          aggregate: {
            args: Prisma.TestAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTest>
          }
          groupBy: {
            args: Prisma.TestGroupByArgs<ExtArgs>
            result: $Utils.Optional<TestGroupByOutputType>[]
          }
          count: {
            args: Prisma.TestCountArgs<ExtArgs>
            result: $Utils.Optional<TestCountAggregateOutputType> | number
          }
        }
      }
      Pokemon: {
        payload: Prisma.$PokemonPayload<ExtArgs>
        fields: Prisma.PokemonFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          findFirst: {
            args: Prisma.PokemonFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          findMany: {
            args: Prisma.PokemonFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>[]
          }
          create: {
            args: Prisma.PokemonCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          createMany: {
            args: Prisma.PokemonCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>[]
          }
          delete: {
            args: Prisma.PokemonDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          update: {
            args: Prisma.PokemonUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          deleteMany: {
            args: Prisma.PokemonDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>[]
          }
          upsert: {
            args: Prisma.PokemonUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonPayload>
          }
          aggregate: {
            args: Prisma.PokemonAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemon>
          }
          groupBy: {
            args: Prisma.PokemonGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonCountAggregateOutputType> | number
          }
        }
      }
      PokemonBattle: {
        payload: Prisma.$PokemonBattlePayload<ExtArgs>
        fields: Prisma.PokemonBattleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonBattleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonBattleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          findFirst: {
            args: Prisma.PokemonBattleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonBattleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          findMany: {
            args: Prisma.PokemonBattleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>[]
          }
          create: {
            args: Prisma.PokemonBattleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          createMany: {
            args: Prisma.PokemonBattleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonBattleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>[]
          }
          delete: {
            args: Prisma.PokemonBattleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          update: {
            args: Prisma.PokemonBattleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          deleteMany: {
            args: Prisma.PokemonBattleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonBattleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonBattleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>[]
          }
          upsert: {
            args: Prisma.PokemonBattleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattlePayload>
          }
          aggregate: {
            args: Prisma.PokemonBattleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonBattle>
          }
          groupBy: {
            args: Prisma.PokemonBattleGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonBattleGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonBattleCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonBattleCountAggregateOutputType> | number
          }
        }
      }
      ArchivedBattles: {
        payload: Prisma.$ArchivedBattlesPayload<ExtArgs>
        fields: Prisma.ArchivedBattlesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ArchivedBattlesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ArchivedBattlesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          findFirst: {
            args: Prisma.ArchivedBattlesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ArchivedBattlesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          findMany: {
            args: Prisma.ArchivedBattlesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>[]
          }
          create: {
            args: Prisma.ArchivedBattlesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          createMany: {
            args: Prisma.ArchivedBattlesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ArchivedBattlesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>[]
          }
          delete: {
            args: Prisma.ArchivedBattlesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          update: {
            args: Prisma.ArchivedBattlesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          deleteMany: {
            args: Prisma.ArchivedBattlesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ArchivedBattlesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ArchivedBattlesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>[]
          }
          upsert: {
            args: Prisma.ArchivedBattlesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ArchivedBattlesPayload>
          }
          aggregate: {
            args: Prisma.ArchivedBattlesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArchivedBattles>
          }
          groupBy: {
            args: Prisma.ArchivedBattlesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArchivedBattlesGroupByOutputType>[]
          }
          count: {
            args: Prisma.ArchivedBattlesCountArgs<ExtArgs>
            result: $Utils.Optional<ArchivedBattlesCountAggregateOutputType> | number
          }
        }
      }
      PokemonSkill: {
        payload: Prisma.$PokemonSkillPayload<ExtArgs>
        fields: Prisma.PokemonSkillFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonSkillFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonSkillFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          findFirst: {
            args: Prisma.PokemonSkillFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonSkillFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          findMany: {
            args: Prisma.PokemonSkillFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>[]
          }
          create: {
            args: Prisma.PokemonSkillCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          createMany: {
            args: Prisma.PokemonSkillCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonSkillCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>[]
          }
          delete: {
            args: Prisma.PokemonSkillDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          update: {
            args: Prisma.PokemonSkillUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          deleteMany: {
            args: Prisma.PokemonSkillDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonSkillUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonSkillUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>[]
          }
          upsert: {
            args: Prisma.PokemonSkillUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonSkillPayload>
          }
          aggregate: {
            args: Prisma.PokemonSkillAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonSkill>
          }
          groupBy: {
            args: Prisma.PokemonSkillGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonSkillGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonSkillCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonSkillCountAggregateOutputType> | number
          }
        }
      }
      PokemonType: {
        payload: Prisma.$PokemonTypePayload<ExtArgs>
        fields: Prisma.PokemonTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          findFirst: {
            args: Prisma.PokemonTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          findMany: {
            args: Prisma.PokemonTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>[]
          }
          create: {
            args: Prisma.PokemonTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          createMany: {
            args: Prisma.PokemonTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>[]
          }
          delete: {
            args: Prisma.PokemonTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          update: {
            args: Prisma.PokemonTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          deleteMany: {
            args: Prisma.PokemonTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonTypeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>[]
          }
          upsert: {
            args: Prisma.PokemonTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonTypePayload>
          }
          aggregate: {
            args: Prisma.PokemonTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonType>
          }
          groupBy: {
            args: Prisma.PokemonTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonTypeCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonTypeCountAggregateOutputType> | number
          }
        }
      }
      PokemonHPSkill: {
        payload: Prisma.$PokemonHPSkillPayload<ExtArgs>
        fields: Prisma.PokemonHPSkillFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonHPSkillFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonHPSkillFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          findFirst: {
            args: Prisma.PokemonHPSkillFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonHPSkillFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          findMany: {
            args: Prisma.PokemonHPSkillFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>[]
          }
          create: {
            args: Prisma.PokemonHPSkillCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          createMany: {
            args: Prisma.PokemonHPSkillCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonHPSkillCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>[]
          }
          delete: {
            args: Prisma.PokemonHPSkillDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          update: {
            args: Prisma.PokemonHPSkillUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          deleteMany: {
            args: Prisma.PokemonHPSkillDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonHPSkillUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonHPSkillUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>[]
          }
          upsert: {
            args: Prisma.PokemonHPSkillUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonHPSkillPayload>
          }
          aggregate: {
            args: Prisma.PokemonHPSkillAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonHPSkill>
          }
          groupBy: {
            args: Prisma.PokemonHPSkillGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonHPSkillGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonHPSkillCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonHPSkillCountAggregateOutputType> | number
          }
        }
      }
      PokemonBattleHist: {
        payload: Prisma.$PokemonBattleHistPayload<ExtArgs>
        fields: Prisma.PokemonBattleHistFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonBattleHistFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonBattleHistFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          findFirst: {
            args: Prisma.PokemonBattleHistFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonBattleHistFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          findMany: {
            args: Prisma.PokemonBattleHistFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>[]
          }
          create: {
            args: Prisma.PokemonBattleHistCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          createMany: {
            args: Prisma.PokemonBattleHistCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonBattleHistCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>[]
          }
          delete: {
            args: Prisma.PokemonBattleHistDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          update: {
            args: Prisma.PokemonBattleHistUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          deleteMany: {
            args: Prisma.PokemonBattleHistDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonBattleHistUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonBattleHistUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>[]
          }
          upsert: {
            args: Prisma.PokemonBattleHistUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonBattleHistPayload>
          }
          aggregate: {
            args: Prisma.PokemonBattleHistAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonBattleHist>
          }
          groupBy: {
            args: Prisma.PokemonBattleHistGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonBattleHistGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonBattleHistCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonBattleHistCountAggregateOutputType> | number
          }
        }
      }
<<<<<<< HEAD
      PokemonDictionary: {
        payload: Prisma.$PokemonDictionaryPayload<ExtArgs>
        fields: Prisma.PokemonDictionaryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PokemonDictionaryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PokemonDictionaryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          findFirst: {
            args: Prisma.PokemonDictionaryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PokemonDictionaryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          findMany: {
            args: Prisma.PokemonDictionaryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>[]
          }
          create: {
            args: Prisma.PokemonDictionaryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          createMany: {
            args: Prisma.PokemonDictionaryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PokemonDictionaryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>[]
          }
          delete: {
            args: Prisma.PokemonDictionaryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          update: {
            args: Prisma.PokemonDictionaryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          deleteMany: {
            args: Prisma.PokemonDictionaryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PokemonDictionaryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PokemonDictionaryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>[]
          }
          upsert: {
            args: Prisma.PokemonDictionaryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PokemonDictionaryPayload>
          }
          aggregate: {
            args: Prisma.PokemonDictionaryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePokemonDictionary>
          }
          groupBy: {
            args: Prisma.PokemonDictionaryGroupByArgs<ExtArgs>
            result: $Utils.Optional<PokemonDictionaryGroupByOutputType>[]
          }
          count: {
            args: Prisma.PokemonDictionaryCountArgs<ExtArgs>
            result: $Utils.Optional<PokemonDictionaryCountAggregateOutputType> | number
          }
        }
      }
=======
>>>>>>> main
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    test?: TestOmit
    pokemon?: PokemonOmit
    pokemonBattle?: PokemonBattleOmit
    archivedBattles?: ArchivedBattlesOmit
    pokemonSkill?: PokemonSkillOmit
    pokemonType?: PokemonTypeOmit
    pokemonHPSkill?: PokemonHPSkillOmit
    pokemonBattleHist?: PokemonBattleHistOmit
<<<<<<< HEAD
    pokemonDictionary?: PokemonDictionaryOmit
=======
>>>>>>> main
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type PokemonCountOutputType
   */

  export type PokemonCountOutputType = {
    PokemonBattle1: number
    PokemonBattle2: number
    WinnerPokemonBattle: number
  }

  export type PokemonCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    PokemonBattle1?: boolean | PokemonCountOutputTypeCountPokemonBattle1Args
    PokemonBattle2?: boolean | PokemonCountOutputTypeCountPokemonBattle2Args
    WinnerPokemonBattle?: boolean | PokemonCountOutputTypeCountWinnerPokemonBattleArgs
  }

  // Custom InputTypes
  /**
   * PokemonCountOutputType without action
   */
  export type PokemonCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonCountOutputType
     */
    select?: PokemonCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PokemonCountOutputType without action
   */
  export type PokemonCountOutputTypeCountPokemonBattle1Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonBattleWhereInput
  }

  /**
   * PokemonCountOutputType without action
   */
  export type PokemonCountOutputTypeCountPokemonBattle2Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonBattleWhereInput
  }

  /**
   * PokemonCountOutputType without action
   */
  export type PokemonCountOutputTypeCountWinnerPokemonBattleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonBattleWhereInput
  }

<<<<<<< HEAD

  /**
   * Count Type PokemonDictionaryCountOutputType
   */

  export type PokemonDictionaryCountOutputType = {
    Pokemon: number
  }

  export type PokemonDictionaryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Pokemon?: boolean | PokemonDictionaryCountOutputTypeCountPokemonArgs
  }

  // Custom InputTypes
  /**
   * PokemonDictionaryCountOutputType without action
   */
  export type PokemonDictionaryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionaryCountOutputType
     */
    select?: PokemonDictionaryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PokemonDictionaryCountOutputType without action
   */
  export type PokemonDictionaryCountOutputTypeCountPokemonArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonWhereInput
  }

=======
>>>>>>> main

  /**
   * Models
   */

  /**
   * Model Test
   */

  export type AggregateTest = {
    _count: TestCountAggregateOutputType | null
    _avg: TestAvgAggregateOutputType | null
    _sum: TestSumAggregateOutputType | null
    _min: TestMinAggregateOutputType | null
    _max: TestMaxAggregateOutputType | null
  }

  export type TestAvgAggregateOutputType = {
    id: number | null
  }

  export type TestSumAggregateOutputType = {
    id: number | null
  }

  export type TestMinAggregateOutputType = {
    id: number | null
    title: string | null
  }

  export type TestMaxAggregateOutputType = {
    id: number | null
    title: string | null
  }

  export type TestCountAggregateOutputType = {
    id: number
    title: number
    _all: number
  }


  export type TestAvgAggregateInputType = {
    id?: true
  }

  export type TestSumAggregateInputType = {
    id?: true
  }

  export type TestMinAggregateInputType = {
    id?: true
    title?: true
  }

  export type TestMaxAggregateInputType = {
    id?: true
    title?: true
  }

  export type TestCountAggregateInputType = {
    id?: true
    title?: true
    _all?: true
  }

  export type TestAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Test to aggregate.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Tests
    **/
    _count?: true | TestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TestAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TestSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TestMaxAggregateInputType
  }

  export type GetTestAggregateType<T extends TestAggregateArgs> = {
        [P in keyof T & keyof AggregateTest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTest[P]>
      : GetScalarType<T[P], AggregateTest[P]>
  }




  export type TestGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TestWhereInput
    orderBy?: TestOrderByWithAggregationInput | TestOrderByWithAggregationInput[]
    by: TestScalarFieldEnum[] | TestScalarFieldEnum
    having?: TestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TestCountAggregateInputType | true
    _avg?: TestAvgAggregateInputType
    _sum?: TestSumAggregateInputType
    _min?: TestMinAggregateInputType
    _max?: TestMaxAggregateInputType
  }

  export type TestGroupByOutputType = {
    id: number
    title: string
    _count: TestCountAggregateOutputType | null
    _avg: TestAvgAggregateOutputType | null
    _sum: TestSumAggregateOutputType | null
    _min: TestMinAggregateOutputType | null
    _max: TestMaxAggregateOutputType | null
  }

  type GetTestGroupByPayload<T extends TestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TestGroupByOutputType[P]>
            : GetScalarType<T[P], TestGroupByOutputType[P]>
        }
      >
    >


  export type TestSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
  }, ExtArgs["result"]["test"]>

  export type TestSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
  }, ExtArgs["result"]["test"]>

  export type TestSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
  }, ExtArgs["result"]["test"]>

  export type TestSelectScalar = {
    id?: boolean
    title?: boolean
  }

  export type TestOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title", ExtArgs["result"]["test"]>

  export type $TestPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Test"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
    }, ExtArgs["result"]["test"]>
    composites: {}
  }

  type TestGetPayload<S extends boolean | null | undefined | TestDefaultArgs> = $Result.GetResult<Prisma.$TestPayload, S>

  type TestCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TestCountAggregateInputType | true
    }

  export interface TestDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Test'], meta: { name: 'Test' } }
    /**
     * Find zero or one Test that matches the filter.
     * @param {TestFindUniqueArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TestFindUniqueArgs>(args: SelectSubset<T, TestFindUniqueArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Test that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TestFindUniqueOrThrowArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TestFindUniqueOrThrowArgs>(args: SelectSubset<T, TestFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Test that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindFirstArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TestFindFirstArgs>(args?: SelectSubset<T, TestFindFirstArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Test that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindFirstOrThrowArgs} args - Arguments to find a Test
     * @example
     * // Get one Test
     * const test = await prisma.test.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TestFindFirstOrThrowArgs>(args?: SelectSubset<T, TestFindFirstOrThrowArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tests
     * const tests = await prisma.test.findMany()
     * 
     * // Get first 10 Tests
     * const tests = await prisma.test.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const testWithIdOnly = await prisma.test.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TestFindManyArgs>(args?: SelectSubset<T, TestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Test.
     * @param {TestCreateArgs} args - Arguments to create a Test.
     * @example
     * // Create one Test
     * const Test = await prisma.test.create({
     *   data: {
     *     // ... data to create a Test
     *   }
     * })
     * 
     */
    create<T extends TestCreateArgs>(args: SelectSubset<T, TestCreateArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tests.
     * @param {TestCreateManyArgs} args - Arguments to create many Tests.
     * @example
     * // Create many Tests
     * const test = await prisma.test.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TestCreateManyArgs>(args?: SelectSubset<T, TestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tests and returns the data saved in the database.
     * @param {TestCreateManyAndReturnArgs} args - Arguments to create many Tests.
     * @example
     * // Create many Tests
     * const test = await prisma.test.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tests and only return the `id`
     * const testWithIdOnly = await prisma.test.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TestCreateManyAndReturnArgs>(args?: SelectSubset<T, TestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Test.
     * @param {TestDeleteArgs} args - Arguments to delete one Test.
     * @example
     * // Delete one Test
     * const Test = await prisma.test.delete({
     *   where: {
     *     // ... filter to delete one Test
     *   }
     * })
     * 
     */
    delete<T extends TestDeleteArgs>(args: SelectSubset<T, TestDeleteArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Test.
     * @param {TestUpdateArgs} args - Arguments to update one Test.
     * @example
     * // Update one Test
     * const test = await prisma.test.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TestUpdateArgs>(args: SelectSubset<T, TestUpdateArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tests.
     * @param {TestDeleteManyArgs} args - Arguments to filter Tests to delete.
     * @example
     * // Delete a few Tests
     * const { count } = await prisma.test.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TestDeleteManyArgs>(args?: SelectSubset<T, TestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tests
     * const test = await prisma.test.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TestUpdateManyArgs>(args: SelectSubset<T, TestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tests and returns the data updated in the database.
     * @param {TestUpdateManyAndReturnArgs} args - Arguments to update many Tests.
     * @example
     * // Update many Tests
     * const test = await prisma.test.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tests and only return the `id`
     * const testWithIdOnly = await prisma.test.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TestUpdateManyAndReturnArgs>(args: SelectSubset<T, TestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Test.
     * @param {TestUpsertArgs} args - Arguments to update or create a Test.
     * @example
     * // Update or create a Test
     * const test = await prisma.test.upsert({
     *   create: {
     *     // ... data to create a Test
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Test we want to update
     *   }
     * })
     */
    upsert<T extends TestUpsertArgs>(args: SelectSubset<T, TestUpsertArgs<ExtArgs>>): Prisma__TestClient<$Result.GetResult<Prisma.$TestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestCountArgs} args - Arguments to filter Tests to count.
     * @example
     * // Count the number of Tests
     * const count = await prisma.test.count({
     *   where: {
     *     // ... the filter for the Tests we want to count
     *   }
     * })
    **/
    count<T extends TestCountArgs>(
      args?: Subset<T, TestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Test.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TestAggregateArgs>(args: Subset<T, TestAggregateArgs>): Prisma.PrismaPromise<GetTestAggregateType<T>>

    /**
     * Group by Test.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TestGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TestGroupByArgs['orderBy'] }
        : { orderBy?: TestGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Test model
   */
  readonly fields: TestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Test.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TestClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Test model
   */
  interface TestFieldRefs {
    readonly id: FieldRef<"Test", 'Int'>
    readonly title: FieldRef<"Test", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Test findUnique
   */
  export type TestFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test findUniqueOrThrow
   */
  export type TestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test findFirst
   */
  export type TestFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tests.
     */
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test findFirstOrThrow
   */
  export type TestFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter, which Test to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Tests.
     */
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test findMany
   */
  export type TestFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter, which Tests to fetch.
     */
    where?: TestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Tests to fetch.
     */
    orderBy?: TestOrderByWithRelationInput | TestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Tests.
     */
    cursor?: TestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Tests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Tests.
     */
    skip?: number
    distinct?: TestScalarFieldEnum | TestScalarFieldEnum[]
  }

  /**
   * Test create
   */
  export type TestCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data needed to create a Test.
     */
    data: XOR<TestCreateInput, TestUncheckedCreateInput>
  }

  /**
   * Test createMany
   */
  export type TestCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Tests.
     */
    data: TestCreateManyInput | TestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Test createManyAndReturn
   */
  export type TestCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data used to create many Tests.
     */
    data: TestCreateManyInput | TestCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Test update
   */
  export type TestUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data needed to update a Test.
     */
    data: XOR<TestUpdateInput, TestUncheckedUpdateInput>
    /**
     * Choose, which Test to update.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test updateMany
   */
  export type TestUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Tests.
     */
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyInput>
    /**
     * Filter which Tests to update
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to update.
     */
    limit?: number
  }

  /**
   * Test updateManyAndReturn
   */
  export type TestUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The data used to update Tests.
     */
    data: XOR<TestUpdateManyMutationInput, TestUncheckedUpdateManyInput>
    /**
     * Filter which Tests to update
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to update.
     */
    limit?: number
  }

  /**
   * Test upsert
   */
  export type TestUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * The filter to search for the Test to update in case it exists.
     */
    where: TestWhereUniqueInput
    /**
     * In case the Test found by the `where` argument doesn't exist, create a new Test with this data.
     */
    create: XOR<TestCreateInput, TestUncheckedCreateInput>
    /**
     * In case the Test was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TestUpdateInput, TestUncheckedUpdateInput>
  }

  /**
   * Test delete
   */
  export type TestDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
    /**
     * Filter which Test to delete.
     */
    where: TestWhereUniqueInput
  }

  /**
   * Test deleteMany
   */
  export type TestDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Tests to delete
     */
    where?: TestWhereInput
    /**
     * Limit how many Tests to delete.
     */
    limit?: number
  }

  /**
   * Test without action
   */
  export type TestDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Test
     */
    select?: TestSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Test
     */
    omit?: TestOmit<ExtArgs> | null
  }


  /**
   * Model Pokemon
   */

  export type AggregatePokemon = {
    _count: PokemonCountAggregateOutputType | null
    _avg: PokemonAvgAggregateOutputType | null
    _sum: PokemonSumAggregateOutputType | null
    _min: PokemonMinAggregateOutputType | null
    _max: PokemonMaxAggregateOutputType | null
  }

  export type PokemonAvgAggregateOutputType = {
    pokemon_id: number | null
    level: number | null
    hit_points: number | null
    max_hit_points: number | null
    battles_won: number | null
    battles_lost: number | null
<<<<<<< HEAD
    dictionary_id: number | null
=======
>>>>>>> main
  }

  export type PokemonSumAggregateOutputType = {
    pokemon_id: number | null
    level: number | null
    hit_points: number | null
    max_hit_points: number | null
    battles_won: number | null
    battles_lost: number | null
<<<<<<< HEAD
    dictionary_id: number | null
=======
>>>>>>> main
  }

  export type PokemonMinAggregateOutputType = {
    pokemon_id: number | null
    pokemon_name: string | null
    pokemon_type: string | null
    level: number | null
    hit_points: number | null
    max_hit_points: number | null
    battles_won: number | null
    battles_lost: number | null
    image_url: string | null
<<<<<<< HEAD
    dictionary_id: number | null
=======
>>>>>>> main
  }

  export type PokemonMaxAggregateOutputType = {
    pokemon_id: number | null
    pokemon_name: string | null
    pokemon_type: string | null
    level: number | null
    hit_points: number | null
    max_hit_points: number | null
    battles_won: number | null
    battles_lost: number | null
    image_url: string | null
<<<<<<< HEAD
    dictionary_id: number | null
=======
>>>>>>> main
  }

  export type PokemonCountAggregateOutputType = {
    pokemon_id: number
    pokemon_name: number
    pokemon_type: number
    level: number
    hit_points: number
    max_hit_points: number
    battles_won: number
    battles_lost: number
    image_url: number
    hp_skills: number
    skills: number
    movesperformed: number
<<<<<<< HEAD
    dictionary_id: number
=======
>>>>>>> main
    _all: number
  }


  export type PokemonAvgAggregateInputType = {
    pokemon_id?: true
    level?: true
    hit_points?: true
    max_hit_points?: true
    battles_won?: true
    battles_lost?: true
<<<<<<< HEAD
    dictionary_id?: true
=======
>>>>>>> main
  }

  export type PokemonSumAggregateInputType = {
    pokemon_id?: true
    level?: true
    hit_points?: true
    max_hit_points?: true
    battles_won?: true
    battles_lost?: true
<<<<<<< HEAD
    dictionary_id?: true
=======
>>>>>>> main
  }

  export type PokemonMinAggregateInputType = {
    pokemon_id?: true
    pokemon_name?: true
    pokemon_type?: true
    level?: true
    hit_points?: true
    max_hit_points?: true
    battles_won?: true
    battles_lost?: true
    image_url?: true
<<<<<<< HEAD
    dictionary_id?: true
=======
>>>>>>> main
  }

  export type PokemonMaxAggregateInputType = {
    pokemon_id?: true
    pokemon_name?: true
    pokemon_type?: true
    level?: true
    hit_points?: true
    max_hit_points?: true
    battles_won?: true
    battles_lost?: true
    image_url?: true
<<<<<<< HEAD
    dictionary_id?: true
=======
>>>>>>> main
  }

  export type PokemonCountAggregateInputType = {
    pokemon_id?: true
    pokemon_name?: true
    pokemon_type?: true
    level?: true
    hit_points?: true
    max_hit_points?: true
    battles_won?: true
    battles_lost?: true
    image_url?: true
    hp_skills?: true
    skills?: true
    movesperformed?: true
<<<<<<< HEAD
    dictionary_id?: true
=======
>>>>>>> main
    _all?: true
  }

  export type PokemonAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pokemon to aggregate.
     */
    where?: PokemonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pokemon to fetch.
     */
    orderBy?: PokemonOrderByWithRelationInput | PokemonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pokemon from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pokemon.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Pokemon
    **/
    _count?: true | PokemonCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonMaxAggregateInputType
  }

  export type GetPokemonAggregateType<T extends PokemonAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemon]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemon[P]>
      : GetScalarType<T[P], AggregatePokemon[P]>
  }




  export type PokemonGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonWhereInput
    orderBy?: PokemonOrderByWithAggregationInput | PokemonOrderByWithAggregationInput[]
    by: PokemonScalarFieldEnum[] | PokemonScalarFieldEnum
    having?: PokemonScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonCountAggregateInputType | true
    _avg?: PokemonAvgAggregateInputType
    _sum?: PokemonSumAggregateInputType
    _min?: PokemonMinAggregateInputType
    _max?: PokemonMaxAggregateInputType
  }

  export type PokemonGroupByOutputType = {
    pokemon_id: number
    pokemon_name: string
    pokemon_type: string
    level: number
    hit_points: number
    max_hit_points: number
    battles_won: number
    battles_lost: number
    image_url: string | null
    hp_skills: string[]
    skills: string[]
    movesperformed: string[]
<<<<<<< HEAD
    dictionary_id: number | null
=======
>>>>>>> main
    _count: PokemonCountAggregateOutputType | null
    _avg: PokemonAvgAggregateOutputType | null
    _sum: PokemonSumAggregateOutputType | null
    _min: PokemonMinAggregateOutputType | null
    _max: PokemonMaxAggregateOutputType | null
  }

  type GetPokemonGroupByPayload<T extends PokemonGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonGroupByOutputType[P]>
        }
      >
    >


  export type PokemonSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_id?: boolean
    pokemon_name?: boolean
    pokemon_type?: boolean
    level?: boolean
    hit_points?: boolean
    max_hit_points?: boolean
    battles_won?: boolean
    battles_lost?: boolean
    image_url?: boolean
    hp_skills?: boolean
    skills?: boolean
    movesperformed?: boolean
<<<<<<< HEAD
    dictionary_id?: boolean
    PokemonBattle1?: boolean | Pokemon$PokemonBattle1Args<ExtArgs>
    PokemonBattle2?: boolean | Pokemon$PokemonBattle2Args<ExtArgs>
    WinnerPokemonBattle?: boolean | Pokemon$WinnerPokemonBattleArgs<ExtArgs>
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
=======
    PokemonBattle1?: boolean | Pokemon$PokemonBattle1Args<ExtArgs>
    PokemonBattle2?: boolean | Pokemon$PokemonBattle2Args<ExtArgs>
    WinnerPokemonBattle?: boolean | Pokemon$WinnerPokemonBattleArgs<ExtArgs>
>>>>>>> main
    _count?: boolean | PokemonCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pokemon"]>

  export type PokemonSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_id?: boolean
    pokemon_name?: boolean
    pokemon_type?: boolean
    level?: boolean
    hit_points?: boolean
    max_hit_points?: boolean
    battles_won?: boolean
    battles_lost?: boolean
    image_url?: boolean
    hp_skills?: boolean
    skills?: boolean
    movesperformed?: boolean
<<<<<<< HEAD
    dictionary_id?: boolean
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
=======
>>>>>>> main
  }, ExtArgs["result"]["pokemon"]>

  export type PokemonSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_id?: boolean
    pokemon_name?: boolean
    pokemon_type?: boolean
    level?: boolean
    hit_points?: boolean
    max_hit_points?: boolean
    battles_won?: boolean
    battles_lost?: boolean
    image_url?: boolean
    hp_skills?: boolean
    skills?: boolean
    movesperformed?: boolean
<<<<<<< HEAD
    dictionary_id?: boolean
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
=======
>>>>>>> main
  }, ExtArgs["result"]["pokemon"]>

  export type PokemonSelectScalar = {
    pokemon_id?: boolean
    pokemon_name?: boolean
    pokemon_type?: boolean
    level?: boolean
    hit_points?: boolean
    max_hit_points?: boolean
    battles_won?: boolean
    battles_lost?: boolean
    image_url?: boolean
    hp_skills?: boolean
    skills?: boolean
    movesperformed?: boolean
<<<<<<< HEAD
    dictionary_id?: boolean
  }

  export type PokemonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"pokemon_id" | "pokemon_name" | "pokemon_type" | "level" | "hit_points" | "max_hit_points" | "battles_won" | "battles_lost" | "image_url" | "hp_skills" | "skills" | "movesperformed" | "dictionary_id", ExtArgs["result"]["pokemon"]>
=======
  }

  export type PokemonOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"pokemon_id" | "pokemon_name" | "pokemon_type" | "level" | "hit_points" | "max_hit_points" | "battles_won" | "battles_lost" | "image_url" | "hp_skills" | "skills" | "movesperformed", ExtArgs["result"]["pokemon"]>
>>>>>>> main
  export type PokemonInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    PokemonBattle1?: boolean | Pokemon$PokemonBattle1Args<ExtArgs>
    PokemonBattle2?: boolean | Pokemon$PokemonBattle2Args<ExtArgs>
    WinnerPokemonBattle?: boolean | Pokemon$WinnerPokemonBattleArgs<ExtArgs>
<<<<<<< HEAD
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
    _count?: boolean | PokemonCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PokemonIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
  }
  export type PokemonIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    dictionary?: boolean | Pokemon$dictionaryArgs<ExtArgs>
  }
=======
    _count?: boolean | PokemonCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PokemonIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PokemonIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
>>>>>>> main

  export type $PokemonPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Pokemon"
    objects: {
      PokemonBattle1: Prisma.$PokemonBattlePayload<ExtArgs>[]
      PokemonBattle2: Prisma.$PokemonBattlePayload<ExtArgs>[]
      WinnerPokemonBattle: Prisma.$PokemonBattlePayload<ExtArgs>[]
<<<<<<< HEAD
      dictionary: Prisma.$PokemonDictionaryPayload<ExtArgs> | null
=======
>>>>>>> main
    }
    scalars: $Extensions.GetPayloadResult<{
      pokemon_id: number
      pokemon_name: string
      pokemon_type: string
      level: number
      hit_points: number
      max_hit_points: number
      battles_won: number
      battles_lost: number
      image_url: string | null
      hp_skills: string[]
      skills: string[]
      movesperformed: string[]
<<<<<<< HEAD
      dictionary_id: number | null
=======
>>>>>>> main
    }, ExtArgs["result"]["pokemon"]>
    composites: {}
  }

  type PokemonGetPayload<S extends boolean | null | undefined | PokemonDefaultArgs> = $Result.GetResult<Prisma.$PokemonPayload, S>

  type PokemonCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonCountAggregateInputType | true
    }

  export interface PokemonDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Pokemon'], meta: { name: 'Pokemon' } }
    /**
     * Find zero or one Pokemon that matches the filter.
     * @param {PokemonFindUniqueArgs} args - Arguments to find a Pokemon
     * @example
     * // Get one Pokemon
     * const pokemon = await prisma.pokemon.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonFindUniqueArgs>(args: SelectSubset<T, PokemonFindUniqueArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pokemon that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonFindUniqueOrThrowArgs} args - Arguments to find a Pokemon
     * @example
     * // Get one Pokemon
     * const pokemon = await prisma.pokemon.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pokemon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonFindFirstArgs} args - Arguments to find a Pokemon
     * @example
     * // Get one Pokemon
     * const pokemon = await prisma.pokemon.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonFindFirstArgs>(args?: SelectSubset<T, PokemonFindFirstArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pokemon that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonFindFirstOrThrowArgs} args - Arguments to find a Pokemon
     * @example
     * // Get one Pokemon
     * const pokemon = await prisma.pokemon.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pokemon that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pokemon
     * const pokemon = await prisma.pokemon.findMany()
     * 
     * // Get first 10 Pokemon
     * const pokemon = await prisma.pokemon.findMany({ take: 10 })
     * 
     * // Only select the `pokemon_id`
     * const pokemonWithPokemon_idOnly = await prisma.pokemon.findMany({ select: { pokemon_id: true } })
     * 
     */
    findMany<T extends PokemonFindManyArgs>(args?: SelectSubset<T, PokemonFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pokemon.
     * @param {PokemonCreateArgs} args - Arguments to create a Pokemon.
     * @example
     * // Create one Pokemon
     * const Pokemon = await prisma.pokemon.create({
     *   data: {
     *     // ... data to create a Pokemon
     *   }
     * })
     * 
     */
    create<T extends PokemonCreateArgs>(args: SelectSubset<T, PokemonCreateArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pokemon.
     * @param {PokemonCreateManyArgs} args - Arguments to create many Pokemon.
     * @example
     * // Create many Pokemon
     * const pokemon = await prisma.pokemon.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonCreateManyArgs>(args?: SelectSubset<T, PokemonCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Pokemon and returns the data saved in the database.
     * @param {PokemonCreateManyAndReturnArgs} args - Arguments to create many Pokemon.
     * @example
     * // Create many Pokemon
     * const pokemon = await prisma.pokemon.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Pokemon and only return the `pokemon_id`
     * const pokemonWithPokemon_idOnly = await prisma.pokemon.createManyAndReturn({
     *   select: { pokemon_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Pokemon.
     * @param {PokemonDeleteArgs} args - Arguments to delete one Pokemon.
     * @example
     * // Delete one Pokemon
     * const Pokemon = await prisma.pokemon.delete({
     *   where: {
     *     // ... filter to delete one Pokemon
     *   }
     * })
     * 
     */
    delete<T extends PokemonDeleteArgs>(args: SelectSubset<T, PokemonDeleteArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pokemon.
     * @param {PokemonUpdateArgs} args - Arguments to update one Pokemon.
     * @example
     * // Update one Pokemon
     * const pokemon = await prisma.pokemon.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonUpdateArgs>(args: SelectSubset<T, PokemonUpdateArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pokemon.
     * @param {PokemonDeleteManyArgs} args - Arguments to filter Pokemon to delete.
     * @example
     * // Delete a few Pokemon
     * const { count } = await prisma.pokemon.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonDeleteManyArgs>(args?: SelectSubset<T, PokemonDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pokemon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pokemon
     * const pokemon = await prisma.pokemon.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonUpdateManyArgs>(args: SelectSubset<T, PokemonUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pokemon and returns the data updated in the database.
     * @param {PokemonUpdateManyAndReturnArgs} args - Arguments to update many Pokemon.
     * @example
     * // Update many Pokemon
     * const pokemon = await prisma.pokemon.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Pokemon and only return the `pokemon_id`
     * const pokemonWithPokemon_idOnly = await prisma.pokemon.updateManyAndReturn({
     *   select: { pokemon_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Pokemon.
     * @param {PokemonUpsertArgs} args - Arguments to update or create a Pokemon.
     * @example
     * // Update or create a Pokemon
     * const pokemon = await prisma.pokemon.upsert({
     *   create: {
     *     // ... data to create a Pokemon
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pokemon we want to update
     *   }
     * })
     */
    upsert<T extends PokemonUpsertArgs>(args: SelectSubset<T, PokemonUpsertArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pokemon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonCountArgs} args - Arguments to filter Pokemon to count.
     * @example
     * // Count the number of Pokemon
     * const count = await prisma.pokemon.count({
     *   where: {
     *     // ... the filter for the Pokemon we want to count
     *   }
     * })
    **/
    count<T extends PokemonCountArgs>(
      args?: Subset<T, PokemonCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pokemon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonAggregateArgs>(args: Subset<T, PokemonAggregateArgs>): Prisma.PrismaPromise<GetPokemonAggregateType<T>>

    /**
     * Group by Pokemon.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonGroupByArgs['orderBy'] }
        : { orderBy?: PokemonGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Pokemon model
   */
  readonly fields: PokemonFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Pokemon.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    PokemonBattle1<T extends Pokemon$PokemonBattle1Args<ExtArgs> = {}>(args?: Subset<T, Pokemon$PokemonBattle1Args<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    PokemonBattle2<T extends Pokemon$PokemonBattle2Args<ExtArgs> = {}>(args?: Subset<T, Pokemon$PokemonBattle2Args<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    WinnerPokemonBattle<T extends Pokemon$WinnerPokemonBattleArgs<ExtArgs> = {}>(args?: Subset<T, Pokemon$WinnerPokemonBattleArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
<<<<<<< HEAD
    dictionary<T extends Pokemon$dictionaryArgs<ExtArgs> = {}>(args?: Subset<T, Pokemon$dictionaryArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
=======
>>>>>>> main
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Pokemon model
   */
  interface PokemonFieldRefs {
    readonly pokemon_id: FieldRef<"Pokemon", 'Int'>
    readonly pokemon_name: FieldRef<"Pokemon", 'String'>
    readonly pokemon_type: FieldRef<"Pokemon", 'String'>
    readonly level: FieldRef<"Pokemon", 'Int'>
    readonly hit_points: FieldRef<"Pokemon", 'Int'>
    readonly max_hit_points: FieldRef<"Pokemon", 'Int'>
    readonly battles_won: FieldRef<"Pokemon", 'Int'>
    readonly battles_lost: FieldRef<"Pokemon", 'Int'>
    readonly image_url: FieldRef<"Pokemon", 'String'>
    readonly hp_skills: FieldRef<"Pokemon", 'String[]'>
    readonly skills: FieldRef<"Pokemon", 'String[]'>
    readonly movesperformed: FieldRef<"Pokemon", 'String[]'>
<<<<<<< HEAD
    readonly dictionary_id: FieldRef<"Pokemon", 'Int'>
=======
>>>>>>> main
  }
    

  // Custom InputTypes
  /**
   * Pokemon findUnique
   */
  export type PokemonFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter, which Pokemon to fetch.
     */
    where: PokemonWhereUniqueInput
  }

  /**
   * Pokemon findUniqueOrThrow
   */
  export type PokemonFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter, which Pokemon to fetch.
     */
    where: PokemonWhereUniqueInput
  }

  /**
   * Pokemon findFirst
   */
  export type PokemonFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter, which Pokemon to fetch.
     */
    where?: PokemonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pokemon to fetch.
     */
    orderBy?: PokemonOrderByWithRelationInput | PokemonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pokemon.
     */
    cursor?: PokemonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pokemon from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pokemon.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pokemon.
     */
    distinct?: PokemonScalarFieldEnum | PokemonScalarFieldEnum[]
  }

  /**
   * Pokemon findFirstOrThrow
   */
  export type PokemonFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter, which Pokemon to fetch.
     */
    where?: PokemonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pokemon to fetch.
     */
    orderBy?: PokemonOrderByWithRelationInput | PokemonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Pokemon.
     */
    cursor?: PokemonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pokemon from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pokemon.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Pokemon.
     */
    distinct?: PokemonScalarFieldEnum | PokemonScalarFieldEnum[]
  }

  /**
   * Pokemon findMany
   */
  export type PokemonFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter, which Pokemon to fetch.
     */
    where?: PokemonWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Pokemon to fetch.
     */
    orderBy?: PokemonOrderByWithRelationInput | PokemonOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Pokemon.
     */
    cursor?: PokemonWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Pokemon from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Pokemon.
     */
    skip?: number
    distinct?: PokemonScalarFieldEnum | PokemonScalarFieldEnum[]
  }

  /**
   * Pokemon create
   */
  export type PokemonCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * The data needed to create a Pokemon.
     */
    data: XOR<PokemonCreateInput, PokemonUncheckedCreateInput>
  }

  /**
   * Pokemon createMany
   */
  export type PokemonCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Pokemon.
     */
    data: PokemonCreateManyInput | PokemonCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Pokemon createManyAndReturn
   */
  export type PokemonCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * The data used to create many Pokemon.
     */
    data: PokemonCreateManyInput | PokemonCreateManyInput[]
    skipDuplicates?: boolean
<<<<<<< HEAD
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonIncludeCreateManyAndReturn<ExtArgs> | null
=======
>>>>>>> main
  }

  /**
   * Pokemon update
   */
  export type PokemonUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * The data needed to update a Pokemon.
     */
    data: XOR<PokemonUpdateInput, PokemonUncheckedUpdateInput>
    /**
     * Choose, which Pokemon to update.
     */
    where: PokemonWhereUniqueInput
  }

  /**
   * Pokemon updateMany
   */
  export type PokemonUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Pokemon.
     */
    data: XOR<PokemonUpdateManyMutationInput, PokemonUncheckedUpdateManyInput>
    /**
     * Filter which Pokemon to update
     */
    where?: PokemonWhereInput
    /**
     * Limit how many Pokemon to update.
     */
    limit?: number
  }

  /**
   * Pokemon updateManyAndReturn
   */
  export type PokemonUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * The data used to update Pokemon.
     */
    data: XOR<PokemonUpdateManyMutationInput, PokemonUncheckedUpdateManyInput>
    /**
     * Filter which Pokemon to update
     */
    where?: PokemonWhereInput
    /**
     * Limit how many Pokemon to update.
     */
    limit?: number
<<<<<<< HEAD
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonIncludeUpdateManyAndReturn<ExtArgs> | null
=======
>>>>>>> main
  }

  /**
   * Pokemon upsert
   */
  export type PokemonUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * The filter to search for the Pokemon to update in case it exists.
     */
    where: PokemonWhereUniqueInput
    /**
     * In case the Pokemon found by the `where` argument doesn't exist, create a new Pokemon with this data.
     */
    create: XOR<PokemonCreateInput, PokemonUncheckedCreateInput>
    /**
     * In case the Pokemon was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonUpdateInput, PokemonUncheckedUpdateInput>
  }

  /**
   * Pokemon delete
   */
  export type PokemonDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    /**
     * Filter which Pokemon to delete.
     */
    where: PokemonWhereUniqueInput
  }

  /**
   * Pokemon deleteMany
   */
  export type PokemonDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Pokemon to delete
     */
    where?: PokemonWhereInput
    /**
     * Limit how many Pokemon to delete.
     */
    limit?: number
  }

  /**
   * Pokemon.PokemonBattle1
   */
  export type Pokemon$PokemonBattle1Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    where?: PokemonBattleWhereInput
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    cursor?: PokemonBattleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
   * Pokemon.PokemonBattle2
   */
  export type Pokemon$PokemonBattle2Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    where?: PokemonBattleWhereInput
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    cursor?: PokemonBattleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
   * Pokemon.WinnerPokemonBattle
   */
  export type Pokemon$WinnerPokemonBattleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    where?: PokemonBattleWhereInput
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    cursor?: PokemonBattleWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
<<<<<<< HEAD
   * Pokemon.dictionary
   */
  export type Pokemon$dictionaryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    where?: PokemonDictionaryWhereInput
  }

  /**
=======
>>>>>>> main
   * Pokemon without action
   */
  export type PokemonDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
  }


  /**
   * Model PokemonBattle
   */

  export type AggregatePokemonBattle = {
    _count: PokemonBattleCountAggregateOutputType | null
    _avg: PokemonBattleAvgAggregateOutputType | null
    _sum: PokemonBattleSumAggregateOutputType | null
    _min: PokemonBattleMinAggregateOutputType | null
    _max: PokemonBattleMaxAggregateOutputType | null
  }

  export type PokemonBattleAvgAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    winner_pokemon_id: number | null
  }

  export type PokemonBattleSumAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    winner_pokemon_id: number | null
  }

  export type PokemonBattleMinAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    winner_pokemon_id: number | null
    battle_duration: string | null
  }

  export type PokemonBattleMaxAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    winner_pokemon_id: number | null
    battle_duration: string | null
  }

  export type PokemonBattleCountAggregateOutputType = {
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: number
    winner_pokemon_id: number
    battle_duration: number
    battle_log: number
    _all: number
  }


  export type PokemonBattleAvgAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    winner_pokemon_id?: true
  }

  export type PokemonBattleSumAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    winner_pokemon_id?: true
  }

  export type PokemonBattleMinAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
  }

  export type PokemonBattleMaxAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
  }

  export type PokemonBattleCountAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
    battle_log?: true
    _all?: true
  }

  export type PokemonBattleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonBattle to aggregate.
     */
    where?: PokemonBattleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattles to fetch.
     */
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonBattleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonBattles
    **/
    _count?: true | PokemonBattleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonBattleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonBattleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonBattleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonBattleMaxAggregateInputType
  }

  export type GetPokemonBattleAggregateType<T extends PokemonBattleAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonBattle]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonBattle[P]>
      : GetScalarType<T[P], AggregatePokemonBattle[P]>
  }




  export type PokemonBattleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonBattleWhereInput
    orderBy?: PokemonBattleOrderByWithAggregationInput | PokemonBattleOrderByWithAggregationInput[]
    by: PokemonBattleScalarFieldEnum[] | PokemonBattleScalarFieldEnum
    having?: PokemonBattleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonBattleCountAggregateInputType | true
    _avg?: PokemonBattleAvgAggregateInputType
    _sum?: PokemonBattleSumAggregateInputType
    _min?: PokemonBattleMinAggregateInputType
    _max?: PokemonBattleMaxAggregateInputType
  }

  export type PokemonBattleGroupByOutputType = {
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: Date
    winner_pokemon_id: number | null
    battle_duration: string | null
    battle_log: JsonValue | null
    _count: PokemonBattleCountAggregateOutputType | null
    _avg: PokemonBattleAvgAggregateOutputType | null
    _sum: PokemonBattleSumAggregateOutputType | null
    _min: PokemonBattleMinAggregateOutputType | null
    _max: PokemonBattleMaxAggregateOutputType | null
  }

  type GetPokemonBattleGroupByPayload<T extends PokemonBattleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonBattleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonBattleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonBattleGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonBattleGroupByOutputType[P]>
        }
      >
    >


  export type PokemonBattleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }, ExtArgs["result"]["pokemonBattle"]>

  export type PokemonBattleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }, ExtArgs["result"]["pokemonBattle"]>

  export type PokemonBattleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }, ExtArgs["result"]["pokemonBattle"]>

  export type PokemonBattleSelectScalar = {
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
  }

  export type PokemonBattleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"battle_id" | "pokemon_1_id" | "pokemon_2_id" | "battle_date" | "winner_pokemon_id" | "battle_duration" | "battle_log", ExtArgs["result"]["pokemonBattle"]>
  export type PokemonBattleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }
  export type PokemonBattleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }
  export type PokemonBattleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Pokemon1?: boolean | PokemonDefaultArgs<ExtArgs>
    Pokemon2?: boolean | PokemonDefaultArgs<ExtArgs>
    WinnerPokemon?: boolean | PokemonBattle$WinnerPokemonArgs<ExtArgs>
  }

  export type $PokemonBattlePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonBattle"
    objects: {
      Pokemon1: Prisma.$PokemonPayload<ExtArgs>
      Pokemon2: Prisma.$PokemonPayload<ExtArgs>
      WinnerPokemon: Prisma.$PokemonPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      battle_id: number
      pokemon_1_id: number
      pokemon_2_id: number
      battle_date: Date
      winner_pokemon_id: number | null
      battle_duration: string | null
      battle_log: Prisma.JsonValue | null
    }, ExtArgs["result"]["pokemonBattle"]>
    composites: {}
  }

  type PokemonBattleGetPayload<S extends boolean | null | undefined | PokemonBattleDefaultArgs> = $Result.GetResult<Prisma.$PokemonBattlePayload, S>

  type PokemonBattleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonBattleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonBattleCountAggregateInputType | true
    }

  export interface PokemonBattleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonBattle'], meta: { name: 'PokemonBattle' } }
    /**
     * Find zero or one PokemonBattle that matches the filter.
     * @param {PokemonBattleFindUniqueArgs} args - Arguments to find a PokemonBattle
     * @example
     * // Get one PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonBattleFindUniqueArgs>(args: SelectSubset<T, PokemonBattleFindUniqueArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonBattle that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonBattleFindUniqueOrThrowArgs} args - Arguments to find a PokemonBattle
     * @example
     * // Get one PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonBattleFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonBattleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonBattle that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleFindFirstArgs} args - Arguments to find a PokemonBattle
     * @example
     * // Get one PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonBattleFindFirstArgs>(args?: SelectSubset<T, PokemonBattleFindFirstArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonBattle that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleFindFirstOrThrowArgs} args - Arguments to find a PokemonBattle
     * @example
     * // Get one PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonBattleFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonBattleFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonBattles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonBattles
     * const pokemonBattles = await prisma.pokemonBattle.findMany()
     * 
     * // Get first 10 PokemonBattles
     * const pokemonBattles = await prisma.pokemonBattle.findMany({ take: 10 })
     * 
     * // Only select the `battle_id`
     * const pokemonBattleWithBattle_idOnly = await prisma.pokemonBattle.findMany({ select: { battle_id: true } })
     * 
     */
    findMany<T extends PokemonBattleFindManyArgs>(args?: SelectSubset<T, PokemonBattleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonBattle.
     * @param {PokemonBattleCreateArgs} args - Arguments to create a PokemonBattle.
     * @example
     * // Create one PokemonBattle
     * const PokemonBattle = await prisma.pokemonBattle.create({
     *   data: {
     *     // ... data to create a PokemonBattle
     *   }
     * })
     * 
     */
    create<T extends PokemonBattleCreateArgs>(args: SelectSubset<T, PokemonBattleCreateArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonBattles.
     * @param {PokemonBattleCreateManyArgs} args - Arguments to create many PokemonBattles.
     * @example
     * // Create many PokemonBattles
     * const pokemonBattle = await prisma.pokemonBattle.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonBattleCreateManyArgs>(args?: SelectSubset<T, PokemonBattleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonBattles and returns the data saved in the database.
     * @param {PokemonBattleCreateManyAndReturnArgs} args - Arguments to create many PokemonBattles.
     * @example
     * // Create many PokemonBattles
     * const pokemonBattle = await prisma.pokemonBattle.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonBattles and only return the `battle_id`
     * const pokemonBattleWithBattle_idOnly = await prisma.pokemonBattle.createManyAndReturn({
     *   select: { battle_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonBattleCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonBattleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonBattle.
     * @param {PokemonBattleDeleteArgs} args - Arguments to delete one PokemonBattle.
     * @example
     * // Delete one PokemonBattle
     * const PokemonBattle = await prisma.pokemonBattle.delete({
     *   where: {
     *     // ... filter to delete one PokemonBattle
     *   }
     * })
     * 
     */
    delete<T extends PokemonBattleDeleteArgs>(args: SelectSubset<T, PokemonBattleDeleteArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonBattle.
     * @param {PokemonBattleUpdateArgs} args - Arguments to update one PokemonBattle.
     * @example
     * // Update one PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonBattleUpdateArgs>(args: SelectSubset<T, PokemonBattleUpdateArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonBattles.
     * @param {PokemonBattleDeleteManyArgs} args - Arguments to filter PokemonBattles to delete.
     * @example
     * // Delete a few PokemonBattles
     * const { count } = await prisma.pokemonBattle.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonBattleDeleteManyArgs>(args?: SelectSubset<T, PokemonBattleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonBattles
     * const pokemonBattle = await prisma.pokemonBattle.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonBattleUpdateManyArgs>(args: SelectSubset<T, PokemonBattleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonBattles and returns the data updated in the database.
     * @param {PokemonBattleUpdateManyAndReturnArgs} args - Arguments to update many PokemonBattles.
     * @example
     * // Update many PokemonBattles
     * const pokemonBattle = await prisma.pokemonBattle.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonBattles and only return the `battle_id`
     * const pokemonBattleWithBattle_idOnly = await prisma.pokemonBattle.updateManyAndReturn({
     *   select: { battle_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonBattleUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonBattleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonBattle.
     * @param {PokemonBattleUpsertArgs} args - Arguments to update or create a PokemonBattle.
     * @example
     * // Update or create a PokemonBattle
     * const pokemonBattle = await prisma.pokemonBattle.upsert({
     *   create: {
     *     // ... data to create a PokemonBattle
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonBattle we want to update
     *   }
     * })
     */
    upsert<T extends PokemonBattleUpsertArgs>(args: SelectSubset<T, PokemonBattleUpsertArgs<ExtArgs>>): Prisma__PokemonBattleClient<$Result.GetResult<Prisma.$PokemonBattlePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleCountArgs} args - Arguments to filter PokemonBattles to count.
     * @example
     * // Count the number of PokemonBattles
     * const count = await prisma.pokemonBattle.count({
     *   where: {
     *     // ... the filter for the PokemonBattles we want to count
     *   }
     * })
    **/
    count<T extends PokemonBattleCountArgs>(
      args?: Subset<T, PokemonBattleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonBattleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonBattle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonBattleAggregateArgs>(args: Subset<T, PokemonBattleAggregateArgs>): Prisma.PrismaPromise<GetPokemonBattleAggregateType<T>>

    /**
     * Group by PokemonBattle.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonBattleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonBattleGroupByArgs['orderBy'] }
        : { orderBy?: PokemonBattleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonBattleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonBattleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonBattle model
   */
  readonly fields: PokemonBattleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonBattle.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonBattleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Pokemon1<T extends PokemonDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PokemonDefaultArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    Pokemon2<T extends PokemonDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PokemonDefaultArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    WinnerPokemon<T extends PokemonBattle$WinnerPokemonArgs<ExtArgs> = {}>(args?: Subset<T, PokemonBattle$WinnerPokemonArgs<ExtArgs>>): Prisma__PokemonClient<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonBattle model
   */
  interface PokemonBattleFieldRefs {
    readonly battle_id: FieldRef<"PokemonBattle", 'Int'>
    readonly pokemon_1_id: FieldRef<"PokemonBattle", 'Int'>
    readonly pokemon_2_id: FieldRef<"PokemonBattle", 'Int'>
    readonly battle_date: FieldRef<"PokemonBattle", 'DateTime'>
    readonly winner_pokemon_id: FieldRef<"PokemonBattle", 'Int'>
    readonly battle_duration: FieldRef<"PokemonBattle", 'String'>
    readonly battle_log: FieldRef<"PokemonBattle", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * PokemonBattle findUnique
   */
  export type PokemonBattleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter, which PokemonBattle to fetch.
     */
    where: PokemonBattleWhereUniqueInput
  }

  /**
   * PokemonBattle findUniqueOrThrow
   */
  export type PokemonBattleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter, which PokemonBattle to fetch.
     */
    where: PokemonBattleWhereUniqueInput
  }

  /**
   * PokemonBattle findFirst
   */
  export type PokemonBattleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter, which PokemonBattle to fetch.
     */
    where?: PokemonBattleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattles to fetch.
     */
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonBattles.
     */
    cursor?: PokemonBattleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonBattles.
     */
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
   * PokemonBattle findFirstOrThrow
   */
  export type PokemonBattleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter, which PokemonBattle to fetch.
     */
    where?: PokemonBattleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattles to fetch.
     */
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonBattles.
     */
    cursor?: PokemonBattleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonBattles.
     */
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
   * PokemonBattle findMany
   */
  export type PokemonBattleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter, which PokemonBattles to fetch.
     */
    where?: PokemonBattleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattles to fetch.
     */
    orderBy?: PokemonBattleOrderByWithRelationInput | PokemonBattleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonBattles.
     */
    cursor?: PokemonBattleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattles.
     */
    skip?: number
    distinct?: PokemonBattleScalarFieldEnum | PokemonBattleScalarFieldEnum[]
  }

  /**
   * PokemonBattle create
   */
  export type PokemonBattleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * The data needed to create a PokemonBattle.
     */
    data: XOR<PokemonBattleCreateInput, PokemonBattleUncheckedCreateInput>
  }

  /**
   * PokemonBattle createMany
   */
  export type PokemonBattleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonBattles.
     */
    data: PokemonBattleCreateManyInput | PokemonBattleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonBattle createManyAndReturn
   */
  export type PokemonBattleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonBattles.
     */
    data: PokemonBattleCreateManyInput | PokemonBattleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PokemonBattle update
   */
  export type PokemonBattleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * The data needed to update a PokemonBattle.
     */
    data: XOR<PokemonBattleUpdateInput, PokemonBattleUncheckedUpdateInput>
    /**
     * Choose, which PokemonBattle to update.
     */
    where: PokemonBattleWhereUniqueInput
  }

  /**
   * PokemonBattle updateMany
   */
  export type PokemonBattleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonBattles.
     */
    data: XOR<PokemonBattleUpdateManyMutationInput, PokemonBattleUncheckedUpdateManyInput>
    /**
     * Filter which PokemonBattles to update
     */
    where?: PokemonBattleWhereInput
    /**
     * Limit how many PokemonBattles to update.
     */
    limit?: number
  }

  /**
   * PokemonBattle updateManyAndReturn
   */
  export type PokemonBattleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * The data used to update PokemonBattles.
     */
    data: XOR<PokemonBattleUpdateManyMutationInput, PokemonBattleUncheckedUpdateManyInput>
    /**
     * Filter which PokemonBattles to update
     */
    where?: PokemonBattleWhereInput
    /**
     * Limit how many PokemonBattles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PokemonBattle upsert
   */
  export type PokemonBattleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * The filter to search for the PokemonBattle to update in case it exists.
     */
    where: PokemonBattleWhereUniqueInput
    /**
     * In case the PokemonBattle found by the `where` argument doesn't exist, create a new PokemonBattle with this data.
     */
    create: XOR<PokemonBattleCreateInput, PokemonBattleUncheckedCreateInput>
    /**
     * In case the PokemonBattle was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonBattleUpdateInput, PokemonBattleUncheckedUpdateInput>
  }

  /**
   * PokemonBattle delete
   */
  export type PokemonBattleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
    /**
     * Filter which PokemonBattle to delete.
     */
    where: PokemonBattleWhereUniqueInput
  }

  /**
   * PokemonBattle deleteMany
   */
  export type PokemonBattleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonBattles to delete
     */
    where?: PokemonBattleWhereInput
    /**
     * Limit how many PokemonBattles to delete.
     */
    limit?: number
  }

  /**
   * PokemonBattle.WinnerPokemon
   */
  export type PokemonBattle$WinnerPokemonArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    where?: PokemonWhereInput
  }

  /**
   * PokemonBattle without action
   */
  export type PokemonBattleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattle
     */
    select?: PokemonBattleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattle
     */
    omit?: PokemonBattleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonBattleInclude<ExtArgs> | null
  }


  /**
   * Model ArchivedBattles
   */

  export type AggregateArchivedBattles = {
    _count: ArchivedBattlesCountAggregateOutputType | null
    _avg: ArchivedBattlesAvgAggregateOutputType | null
    _sum: ArchivedBattlesSumAggregateOutputType | null
    _min: ArchivedBattlesMinAggregateOutputType | null
    _max: ArchivedBattlesMaxAggregateOutputType | null
  }

  export type ArchivedBattlesAvgAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
  }

  export type ArchivedBattlesSumAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
  }

  export type ArchivedBattlesMinAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    archive_date: Date | null
  }

  export type ArchivedBattlesMaxAggregateOutputType = {
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    archive_date: Date | null
  }

  export type ArchivedBattlesCountAggregateOutputType = {
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: number
    archive_date: number
    _all: number
  }


  export type ArchivedBattlesAvgAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
  }

  export type ArchivedBattlesSumAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
  }

  export type ArchivedBattlesMinAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    archive_date?: true
  }

  export type ArchivedBattlesMaxAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    archive_date?: true
  }

  export type ArchivedBattlesCountAggregateInputType = {
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    archive_date?: true
    _all?: true
  }

  export type ArchivedBattlesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedBattles to aggregate.
     */
    where?: ArchivedBattlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedBattles to fetch.
     */
    orderBy?: ArchivedBattlesOrderByWithRelationInput | ArchivedBattlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ArchivedBattlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ArchivedBattles
    **/
    _count?: true | ArchivedBattlesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArchivedBattlesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArchivedBattlesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArchivedBattlesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArchivedBattlesMaxAggregateInputType
  }

  export type GetArchivedBattlesAggregateType<T extends ArchivedBattlesAggregateArgs> = {
        [P in keyof T & keyof AggregateArchivedBattles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArchivedBattles[P]>
      : GetScalarType<T[P], AggregateArchivedBattles[P]>
  }




  export type ArchivedBattlesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ArchivedBattlesWhereInput
    orderBy?: ArchivedBattlesOrderByWithAggregationInput | ArchivedBattlesOrderByWithAggregationInput[]
    by: ArchivedBattlesScalarFieldEnum[] | ArchivedBattlesScalarFieldEnum
    having?: ArchivedBattlesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArchivedBattlesCountAggregateInputType | true
    _avg?: ArchivedBattlesAvgAggregateInputType
    _sum?: ArchivedBattlesSumAggregateInputType
    _min?: ArchivedBattlesMinAggregateInputType
    _max?: ArchivedBattlesMaxAggregateInputType
  }

  export type ArchivedBattlesGroupByOutputType = {
    battle_id: number
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date
    archive_date: Date
    _count: ArchivedBattlesCountAggregateOutputType | null
    _avg: ArchivedBattlesAvgAggregateOutputType | null
    _sum: ArchivedBattlesSumAggregateOutputType | null
    _min: ArchivedBattlesMinAggregateOutputType | null
    _max: ArchivedBattlesMaxAggregateOutputType | null
  }

  type GetArchivedBattlesGroupByPayload<T extends ArchivedBattlesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArchivedBattlesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArchivedBattlesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArchivedBattlesGroupByOutputType[P]>
            : GetScalarType<T[P], ArchivedBattlesGroupByOutputType[P]>
        }
      >
    >


  export type ArchivedBattlesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    archive_date?: boolean
  }, ExtArgs["result"]["archivedBattles"]>

  export type ArchivedBattlesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    archive_date?: boolean
  }, ExtArgs["result"]["archivedBattles"]>

  export type ArchivedBattlesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    archive_date?: boolean
  }, ExtArgs["result"]["archivedBattles"]>

  export type ArchivedBattlesSelectScalar = {
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    archive_date?: boolean
  }

  export type ArchivedBattlesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"battle_id" | "pokemon_1_id" | "pokemon_2_id" | "battle_date" | "archive_date", ExtArgs["result"]["archivedBattles"]>

  export type $ArchivedBattlesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ArchivedBattles"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      battle_id: number
      pokemon_1_id: number | null
      pokemon_2_id: number | null
      battle_date: Date
      archive_date: Date
    }, ExtArgs["result"]["archivedBattles"]>
    composites: {}
  }

  type ArchivedBattlesGetPayload<S extends boolean | null | undefined | ArchivedBattlesDefaultArgs> = $Result.GetResult<Prisma.$ArchivedBattlesPayload, S>

  type ArchivedBattlesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ArchivedBattlesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArchivedBattlesCountAggregateInputType | true
    }

  export interface ArchivedBattlesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ArchivedBattles'], meta: { name: 'ArchivedBattles' } }
    /**
     * Find zero or one ArchivedBattles that matches the filter.
     * @param {ArchivedBattlesFindUniqueArgs} args - Arguments to find a ArchivedBattles
     * @example
     * // Get one ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ArchivedBattlesFindUniqueArgs>(args: SelectSubset<T, ArchivedBattlesFindUniqueArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ArchivedBattles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ArchivedBattlesFindUniqueOrThrowArgs} args - Arguments to find a ArchivedBattles
     * @example
     * // Get one ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ArchivedBattlesFindUniqueOrThrowArgs>(args: SelectSubset<T, ArchivedBattlesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedBattles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesFindFirstArgs} args - Arguments to find a ArchivedBattles
     * @example
     * // Get one ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ArchivedBattlesFindFirstArgs>(args?: SelectSubset<T, ArchivedBattlesFindFirstArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ArchivedBattles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesFindFirstOrThrowArgs} args - Arguments to find a ArchivedBattles
     * @example
     * // Get one ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ArchivedBattlesFindFirstOrThrowArgs>(args?: SelectSubset<T, ArchivedBattlesFindFirstOrThrowArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ArchivedBattles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findMany()
     * 
     * // Get first 10 ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.findMany({ take: 10 })
     * 
     * // Only select the `battle_id`
     * const archivedBattlesWithBattle_idOnly = await prisma.archivedBattles.findMany({ select: { battle_id: true } })
     * 
     */
    findMany<T extends ArchivedBattlesFindManyArgs>(args?: SelectSubset<T, ArchivedBattlesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ArchivedBattles.
     * @param {ArchivedBattlesCreateArgs} args - Arguments to create a ArchivedBattles.
     * @example
     * // Create one ArchivedBattles
     * const ArchivedBattles = await prisma.archivedBattles.create({
     *   data: {
     *     // ... data to create a ArchivedBattles
     *   }
     * })
     * 
     */
    create<T extends ArchivedBattlesCreateArgs>(args: SelectSubset<T, ArchivedBattlesCreateArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ArchivedBattles.
     * @param {ArchivedBattlesCreateManyArgs} args - Arguments to create many ArchivedBattles.
     * @example
     * // Create many ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ArchivedBattlesCreateManyArgs>(args?: SelectSubset<T, ArchivedBattlesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ArchivedBattles and returns the data saved in the database.
     * @param {ArchivedBattlesCreateManyAndReturnArgs} args - Arguments to create many ArchivedBattles.
     * @example
     * // Create many ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ArchivedBattles and only return the `battle_id`
     * const archivedBattlesWithBattle_idOnly = await prisma.archivedBattles.createManyAndReturn({
     *   select: { battle_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ArchivedBattlesCreateManyAndReturnArgs>(args?: SelectSubset<T, ArchivedBattlesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ArchivedBattles.
     * @param {ArchivedBattlesDeleteArgs} args - Arguments to delete one ArchivedBattles.
     * @example
     * // Delete one ArchivedBattles
     * const ArchivedBattles = await prisma.archivedBattles.delete({
     *   where: {
     *     // ... filter to delete one ArchivedBattles
     *   }
     * })
     * 
     */
    delete<T extends ArchivedBattlesDeleteArgs>(args: SelectSubset<T, ArchivedBattlesDeleteArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ArchivedBattles.
     * @param {ArchivedBattlesUpdateArgs} args - Arguments to update one ArchivedBattles.
     * @example
     * // Update one ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ArchivedBattlesUpdateArgs>(args: SelectSubset<T, ArchivedBattlesUpdateArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ArchivedBattles.
     * @param {ArchivedBattlesDeleteManyArgs} args - Arguments to filter ArchivedBattles to delete.
     * @example
     * // Delete a few ArchivedBattles
     * const { count } = await prisma.archivedBattles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ArchivedBattlesDeleteManyArgs>(args?: SelectSubset<T, ArchivedBattlesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchivedBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ArchivedBattlesUpdateManyArgs>(args: SelectSubset<T, ArchivedBattlesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ArchivedBattles and returns the data updated in the database.
     * @param {ArchivedBattlesUpdateManyAndReturnArgs} args - Arguments to update many ArchivedBattles.
     * @example
     * // Update many ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ArchivedBattles and only return the `battle_id`
     * const archivedBattlesWithBattle_idOnly = await prisma.archivedBattles.updateManyAndReturn({
     *   select: { battle_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ArchivedBattlesUpdateManyAndReturnArgs>(args: SelectSubset<T, ArchivedBattlesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ArchivedBattles.
     * @param {ArchivedBattlesUpsertArgs} args - Arguments to update or create a ArchivedBattles.
     * @example
     * // Update or create a ArchivedBattles
     * const archivedBattles = await prisma.archivedBattles.upsert({
     *   create: {
     *     // ... data to create a ArchivedBattles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ArchivedBattles we want to update
     *   }
     * })
     */
    upsert<T extends ArchivedBattlesUpsertArgs>(args: SelectSubset<T, ArchivedBattlesUpsertArgs<ExtArgs>>): Prisma__ArchivedBattlesClient<$Result.GetResult<Prisma.$ArchivedBattlesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ArchivedBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesCountArgs} args - Arguments to filter ArchivedBattles to count.
     * @example
     * // Count the number of ArchivedBattles
     * const count = await prisma.archivedBattles.count({
     *   where: {
     *     // ... the filter for the ArchivedBattles we want to count
     *   }
     * })
    **/
    count<T extends ArchivedBattlesCountArgs>(
      args?: Subset<T, ArchivedBattlesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArchivedBattlesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ArchivedBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArchivedBattlesAggregateArgs>(args: Subset<T, ArchivedBattlesAggregateArgs>): Prisma.PrismaPromise<GetArchivedBattlesAggregateType<T>>

    /**
     * Group by ArchivedBattles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArchivedBattlesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ArchivedBattlesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ArchivedBattlesGroupByArgs['orderBy'] }
        : { orderBy?: ArchivedBattlesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ArchivedBattlesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArchivedBattlesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ArchivedBattles model
   */
  readonly fields: ArchivedBattlesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ArchivedBattles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ArchivedBattlesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ArchivedBattles model
   */
  interface ArchivedBattlesFieldRefs {
    readonly battle_id: FieldRef<"ArchivedBattles", 'Int'>
    readonly pokemon_1_id: FieldRef<"ArchivedBattles", 'Int'>
    readonly pokemon_2_id: FieldRef<"ArchivedBattles", 'Int'>
    readonly battle_date: FieldRef<"ArchivedBattles", 'DateTime'>
    readonly archive_date: FieldRef<"ArchivedBattles", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ArchivedBattles findUnique
   */
  export type ArchivedBattlesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter, which ArchivedBattles to fetch.
     */
    where: ArchivedBattlesWhereUniqueInput
  }

  /**
   * ArchivedBattles findUniqueOrThrow
   */
  export type ArchivedBattlesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter, which ArchivedBattles to fetch.
     */
    where: ArchivedBattlesWhereUniqueInput
  }

  /**
   * ArchivedBattles findFirst
   */
  export type ArchivedBattlesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter, which ArchivedBattles to fetch.
     */
    where?: ArchivedBattlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedBattles to fetch.
     */
    orderBy?: ArchivedBattlesOrderByWithRelationInput | ArchivedBattlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedBattles.
     */
    cursor?: ArchivedBattlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedBattles.
     */
    distinct?: ArchivedBattlesScalarFieldEnum | ArchivedBattlesScalarFieldEnum[]
  }

  /**
   * ArchivedBattles findFirstOrThrow
   */
  export type ArchivedBattlesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter, which ArchivedBattles to fetch.
     */
    where?: ArchivedBattlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedBattles to fetch.
     */
    orderBy?: ArchivedBattlesOrderByWithRelationInput | ArchivedBattlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ArchivedBattles.
     */
    cursor?: ArchivedBattlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedBattles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ArchivedBattles.
     */
    distinct?: ArchivedBattlesScalarFieldEnum | ArchivedBattlesScalarFieldEnum[]
  }

  /**
   * ArchivedBattles findMany
   */
  export type ArchivedBattlesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter, which ArchivedBattles to fetch.
     */
    where?: ArchivedBattlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ArchivedBattles to fetch.
     */
    orderBy?: ArchivedBattlesOrderByWithRelationInput | ArchivedBattlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ArchivedBattles.
     */
    cursor?: ArchivedBattlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ArchivedBattles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ArchivedBattles.
     */
    skip?: number
    distinct?: ArchivedBattlesScalarFieldEnum | ArchivedBattlesScalarFieldEnum[]
  }

  /**
   * ArchivedBattles create
   */
  export type ArchivedBattlesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * The data needed to create a ArchivedBattles.
     */
    data: XOR<ArchivedBattlesCreateInput, ArchivedBattlesUncheckedCreateInput>
  }

  /**
   * ArchivedBattles createMany
   */
  export type ArchivedBattlesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ArchivedBattles.
     */
    data: ArchivedBattlesCreateManyInput | ArchivedBattlesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchivedBattles createManyAndReturn
   */
  export type ArchivedBattlesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * The data used to create many ArchivedBattles.
     */
    data: ArchivedBattlesCreateManyInput | ArchivedBattlesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ArchivedBattles update
   */
  export type ArchivedBattlesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * The data needed to update a ArchivedBattles.
     */
    data: XOR<ArchivedBattlesUpdateInput, ArchivedBattlesUncheckedUpdateInput>
    /**
     * Choose, which ArchivedBattles to update.
     */
    where: ArchivedBattlesWhereUniqueInput
  }

  /**
   * ArchivedBattles updateMany
   */
  export type ArchivedBattlesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ArchivedBattles.
     */
    data: XOR<ArchivedBattlesUpdateManyMutationInput, ArchivedBattlesUncheckedUpdateManyInput>
    /**
     * Filter which ArchivedBattles to update
     */
    where?: ArchivedBattlesWhereInput
    /**
     * Limit how many ArchivedBattles to update.
     */
    limit?: number
  }

  /**
   * ArchivedBattles updateManyAndReturn
   */
  export type ArchivedBattlesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * The data used to update ArchivedBattles.
     */
    data: XOR<ArchivedBattlesUpdateManyMutationInput, ArchivedBattlesUncheckedUpdateManyInput>
    /**
     * Filter which ArchivedBattles to update
     */
    where?: ArchivedBattlesWhereInput
    /**
     * Limit how many ArchivedBattles to update.
     */
    limit?: number
  }

  /**
   * ArchivedBattles upsert
   */
  export type ArchivedBattlesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * The filter to search for the ArchivedBattles to update in case it exists.
     */
    where: ArchivedBattlesWhereUniqueInput
    /**
     * In case the ArchivedBattles found by the `where` argument doesn't exist, create a new ArchivedBattles with this data.
     */
    create: XOR<ArchivedBattlesCreateInput, ArchivedBattlesUncheckedCreateInput>
    /**
     * In case the ArchivedBattles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ArchivedBattlesUpdateInput, ArchivedBattlesUncheckedUpdateInput>
  }

  /**
   * ArchivedBattles delete
   */
  export type ArchivedBattlesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
    /**
     * Filter which ArchivedBattles to delete.
     */
    where: ArchivedBattlesWhereUniqueInput
  }

  /**
   * ArchivedBattles deleteMany
   */
  export type ArchivedBattlesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ArchivedBattles to delete
     */
    where?: ArchivedBattlesWhereInput
    /**
     * Limit how many ArchivedBattles to delete.
     */
    limit?: number
  }

  /**
   * ArchivedBattles without action
   */
  export type ArchivedBattlesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ArchivedBattles
     */
    select?: ArchivedBattlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ArchivedBattles
     */
    omit?: ArchivedBattlesOmit<ExtArgs> | null
  }


  /**
   * Model PokemonSkill
   */

  export type AggregatePokemonSkill = {
    _count: PokemonSkillCountAggregateOutputType | null
    _avg: PokemonSkillAvgAggregateOutputType | null
    _sum: PokemonSkillSumAggregateOutputType | null
    _min: PokemonSkillMinAggregateOutputType | null
    _max: PokemonSkillMaxAggregateOutputType | null
  }

  export type PokemonSkillAvgAggregateOutputType = {
    pokemon_skill_id: number | null
    damage: number | null
  }

  export type PokemonSkillSumAggregateOutputType = {
    pokemon_skill_id: number | null
    damage: number | null
  }

  export type PokemonSkillMinAggregateOutputType = {
    pokemon_skill_id: number | null
    skilltype: string | null
    skilltype_name: string | null
    damage: number | null
  }

  export type PokemonSkillMaxAggregateOutputType = {
    pokemon_skill_id: number | null
    skilltype: string | null
    skilltype_name: string | null
    damage: number | null
  }

  export type PokemonSkillCountAggregateOutputType = {
    pokemon_skill_id: number
    skilltype: number
    skilltype_name: number
    damage: number
    _all: number
  }


  export type PokemonSkillAvgAggregateInputType = {
    pokemon_skill_id?: true
    damage?: true
  }

  export type PokemonSkillSumAggregateInputType = {
    pokemon_skill_id?: true
    damage?: true
  }

  export type PokemonSkillMinAggregateInputType = {
    pokemon_skill_id?: true
    skilltype?: true
    skilltype_name?: true
    damage?: true
  }

  export type PokemonSkillMaxAggregateInputType = {
    pokemon_skill_id?: true
    skilltype?: true
    skilltype_name?: true
    damage?: true
  }

  export type PokemonSkillCountAggregateInputType = {
    pokemon_skill_id?: true
    skilltype?: true
    skilltype_name?: true
    damage?: true
    _all?: true
  }

  export type PokemonSkillAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonSkill to aggregate.
     */
    where?: PokemonSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonSkills to fetch.
     */
    orderBy?: PokemonSkillOrderByWithRelationInput | PokemonSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonSkills
    **/
    _count?: true | PokemonSkillCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonSkillAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonSkillSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonSkillMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonSkillMaxAggregateInputType
  }

  export type GetPokemonSkillAggregateType<T extends PokemonSkillAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonSkill]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonSkill[P]>
      : GetScalarType<T[P], AggregatePokemonSkill[P]>
  }




  export type PokemonSkillGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonSkillWhereInput
    orderBy?: PokemonSkillOrderByWithAggregationInput | PokemonSkillOrderByWithAggregationInput[]
    by: PokemonSkillScalarFieldEnum[] | PokemonSkillScalarFieldEnum
    having?: PokemonSkillScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonSkillCountAggregateInputType | true
    _avg?: PokemonSkillAvgAggregateInputType
    _sum?: PokemonSkillSumAggregateInputType
    _min?: PokemonSkillMinAggregateInputType
    _max?: PokemonSkillMaxAggregateInputType
  }

  export type PokemonSkillGroupByOutputType = {
    pokemon_skill_id: number
    skilltype: string
    skilltype_name: string
    damage: number
    _count: PokemonSkillCountAggregateOutputType | null
    _avg: PokemonSkillAvgAggregateOutputType | null
    _sum: PokemonSkillSumAggregateOutputType | null
    _min: PokemonSkillMinAggregateOutputType | null
    _max: PokemonSkillMaxAggregateOutputType | null
  }

  type GetPokemonSkillGroupByPayload<T extends PokemonSkillGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonSkillGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonSkillGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonSkillGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonSkillGroupByOutputType[P]>
        }
      >
    >


  export type PokemonSkillSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_skill_id?: boolean
    skilltype?: boolean
    skilltype_name?: boolean
    damage?: boolean
  }, ExtArgs["result"]["pokemonSkill"]>

  export type PokemonSkillSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_skill_id?: boolean
    skilltype?: boolean
    skilltype_name?: boolean
    damage?: boolean
  }, ExtArgs["result"]["pokemonSkill"]>

  export type PokemonSkillSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_skill_id?: boolean
    skilltype?: boolean
    skilltype_name?: boolean
    damage?: boolean
  }, ExtArgs["result"]["pokemonSkill"]>

  export type PokemonSkillSelectScalar = {
    pokemon_skill_id?: boolean
    skilltype?: boolean
    skilltype_name?: boolean
    damage?: boolean
  }

  export type PokemonSkillOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"pokemon_skill_id" | "skilltype" | "skilltype_name" | "damage", ExtArgs["result"]["pokemonSkill"]>

  export type $PokemonSkillPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonSkill"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      pokemon_skill_id: number
      skilltype: string
      skilltype_name: string
      damage: number
    }, ExtArgs["result"]["pokemonSkill"]>
    composites: {}
  }

  type PokemonSkillGetPayload<S extends boolean | null | undefined | PokemonSkillDefaultArgs> = $Result.GetResult<Prisma.$PokemonSkillPayload, S>

  type PokemonSkillCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonSkillFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonSkillCountAggregateInputType | true
    }

  export interface PokemonSkillDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonSkill'], meta: { name: 'PokemonSkill' } }
    /**
     * Find zero or one PokemonSkill that matches the filter.
     * @param {PokemonSkillFindUniqueArgs} args - Arguments to find a PokemonSkill
     * @example
     * // Get one PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonSkillFindUniqueArgs>(args: SelectSubset<T, PokemonSkillFindUniqueArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonSkill that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonSkillFindUniqueOrThrowArgs} args - Arguments to find a PokemonSkill
     * @example
     * // Get one PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonSkillFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonSkillFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonSkill that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillFindFirstArgs} args - Arguments to find a PokemonSkill
     * @example
     * // Get one PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonSkillFindFirstArgs>(args?: SelectSubset<T, PokemonSkillFindFirstArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonSkill that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillFindFirstOrThrowArgs} args - Arguments to find a PokemonSkill
     * @example
     * // Get one PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonSkillFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonSkillFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonSkills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonSkills
     * const pokemonSkills = await prisma.pokemonSkill.findMany()
     * 
     * // Get first 10 PokemonSkills
     * const pokemonSkills = await prisma.pokemonSkill.findMany({ take: 10 })
     * 
     * // Only select the `pokemon_skill_id`
     * const pokemonSkillWithPokemon_skill_idOnly = await prisma.pokemonSkill.findMany({ select: { pokemon_skill_id: true } })
     * 
     */
    findMany<T extends PokemonSkillFindManyArgs>(args?: SelectSubset<T, PokemonSkillFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonSkill.
     * @param {PokemonSkillCreateArgs} args - Arguments to create a PokemonSkill.
     * @example
     * // Create one PokemonSkill
     * const PokemonSkill = await prisma.pokemonSkill.create({
     *   data: {
     *     // ... data to create a PokemonSkill
     *   }
     * })
     * 
     */
    create<T extends PokemonSkillCreateArgs>(args: SelectSubset<T, PokemonSkillCreateArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonSkills.
     * @param {PokemonSkillCreateManyArgs} args - Arguments to create many PokemonSkills.
     * @example
     * // Create many PokemonSkills
     * const pokemonSkill = await prisma.pokemonSkill.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonSkillCreateManyArgs>(args?: SelectSubset<T, PokemonSkillCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonSkills and returns the data saved in the database.
     * @param {PokemonSkillCreateManyAndReturnArgs} args - Arguments to create many PokemonSkills.
     * @example
     * // Create many PokemonSkills
     * const pokemonSkill = await prisma.pokemonSkill.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonSkills and only return the `pokemon_skill_id`
     * const pokemonSkillWithPokemon_skill_idOnly = await prisma.pokemonSkill.createManyAndReturn({
     *   select: { pokemon_skill_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonSkillCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonSkillCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonSkill.
     * @param {PokemonSkillDeleteArgs} args - Arguments to delete one PokemonSkill.
     * @example
     * // Delete one PokemonSkill
     * const PokemonSkill = await prisma.pokemonSkill.delete({
     *   where: {
     *     // ... filter to delete one PokemonSkill
     *   }
     * })
     * 
     */
    delete<T extends PokemonSkillDeleteArgs>(args: SelectSubset<T, PokemonSkillDeleteArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonSkill.
     * @param {PokemonSkillUpdateArgs} args - Arguments to update one PokemonSkill.
     * @example
     * // Update one PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonSkillUpdateArgs>(args: SelectSubset<T, PokemonSkillUpdateArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonSkills.
     * @param {PokemonSkillDeleteManyArgs} args - Arguments to filter PokemonSkills to delete.
     * @example
     * // Delete a few PokemonSkills
     * const { count } = await prisma.pokemonSkill.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonSkillDeleteManyArgs>(args?: SelectSubset<T, PokemonSkillDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonSkills
     * const pokemonSkill = await prisma.pokemonSkill.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonSkillUpdateManyArgs>(args: SelectSubset<T, PokemonSkillUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonSkills and returns the data updated in the database.
     * @param {PokemonSkillUpdateManyAndReturnArgs} args - Arguments to update many PokemonSkills.
     * @example
     * // Update many PokemonSkills
     * const pokemonSkill = await prisma.pokemonSkill.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonSkills and only return the `pokemon_skill_id`
     * const pokemonSkillWithPokemon_skill_idOnly = await prisma.pokemonSkill.updateManyAndReturn({
     *   select: { pokemon_skill_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonSkillUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonSkillUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonSkill.
     * @param {PokemonSkillUpsertArgs} args - Arguments to update or create a PokemonSkill.
     * @example
     * // Update or create a PokemonSkill
     * const pokemonSkill = await prisma.pokemonSkill.upsert({
     *   create: {
     *     // ... data to create a PokemonSkill
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonSkill we want to update
     *   }
     * })
     */
    upsert<T extends PokemonSkillUpsertArgs>(args: SelectSubset<T, PokemonSkillUpsertArgs<ExtArgs>>): Prisma__PokemonSkillClient<$Result.GetResult<Prisma.$PokemonSkillPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillCountArgs} args - Arguments to filter PokemonSkills to count.
     * @example
     * // Count the number of PokemonSkills
     * const count = await prisma.pokemonSkill.count({
     *   where: {
     *     // ... the filter for the PokemonSkills we want to count
     *   }
     * })
    **/
    count<T extends PokemonSkillCountArgs>(
      args?: Subset<T, PokemonSkillCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonSkillCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonSkillAggregateArgs>(args: Subset<T, PokemonSkillAggregateArgs>): Prisma.PrismaPromise<GetPokemonSkillAggregateType<T>>

    /**
     * Group by PokemonSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonSkillGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonSkillGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonSkillGroupByArgs['orderBy'] }
        : { orderBy?: PokemonSkillGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonSkillGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonSkillGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonSkill model
   */
  readonly fields: PokemonSkillFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonSkill.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonSkillClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonSkill model
   */
  interface PokemonSkillFieldRefs {
    readonly pokemon_skill_id: FieldRef<"PokemonSkill", 'Int'>
    readonly skilltype: FieldRef<"PokemonSkill", 'String'>
    readonly skilltype_name: FieldRef<"PokemonSkill", 'String'>
    readonly damage: FieldRef<"PokemonSkill", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * PokemonSkill findUnique
   */
  export type PokemonSkillFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonSkill to fetch.
     */
    where: PokemonSkillWhereUniqueInput
  }

  /**
   * PokemonSkill findUniqueOrThrow
   */
  export type PokemonSkillFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonSkill to fetch.
     */
    where: PokemonSkillWhereUniqueInput
  }

  /**
   * PokemonSkill findFirst
   */
  export type PokemonSkillFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonSkill to fetch.
     */
    where?: PokemonSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonSkills to fetch.
     */
    orderBy?: PokemonSkillOrderByWithRelationInput | PokemonSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonSkills.
     */
    cursor?: PokemonSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonSkills.
     */
    distinct?: PokemonSkillScalarFieldEnum | PokemonSkillScalarFieldEnum[]
  }

  /**
   * PokemonSkill findFirstOrThrow
   */
  export type PokemonSkillFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonSkill to fetch.
     */
    where?: PokemonSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonSkills to fetch.
     */
    orderBy?: PokemonSkillOrderByWithRelationInput | PokemonSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonSkills.
     */
    cursor?: PokemonSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonSkills.
     */
    distinct?: PokemonSkillScalarFieldEnum | PokemonSkillScalarFieldEnum[]
  }

  /**
   * PokemonSkill findMany
   */
  export type PokemonSkillFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonSkills to fetch.
     */
    where?: PokemonSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonSkills to fetch.
     */
    orderBy?: PokemonSkillOrderByWithRelationInput | PokemonSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonSkills.
     */
    cursor?: PokemonSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonSkills.
     */
    skip?: number
    distinct?: PokemonSkillScalarFieldEnum | PokemonSkillScalarFieldEnum[]
  }

  /**
   * PokemonSkill create
   */
  export type PokemonSkillCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * The data needed to create a PokemonSkill.
     */
    data: XOR<PokemonSkillCreateInput, PokemonSkillUncheckedCreateInput>
  }

  /**
   * PokemonSkill createMany
   */
  export type PokemonSkillCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonSkills.
     */
    data: PokemonSkillCreateManyInput | PokemonSkillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonSkill createManyAndReturn
   */
  export type PokemonSkillCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonSkills.
     */
    data: PokemonSkillCreateManyInput | PokemonSkillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonSkill update
   */
  export type PokemonSkillUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * The data needed to update a PokemonSkill.
     */
    data: XOR<PokemonSkillUpdateInput, PokemonSkillUncheckedUpdateInput>
    /**
     * Choose, which PokemonSkill to update.
     */
    where: PokemonSkillWhereUniqueInput
  }

  /**
   * PokemonSkill updateMany
   */
  export type PokemonSkillUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonSkills.
     */
    data: XOR<PokemonSkillUpdateManyMutationInput, PokemonSkillUncheckedUpdateManyInput>
    /**
     * Filter which PokemonSkills to update
     */
    where?: PokemonSkillWhereInput
    /**
     * Limit how many PokemonSkills to update.
     */
    limit?: number
  }

  /**
   * PokemonSkill updateManyAndReturn
   */
  export type PokemonSkillUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * The data used to update PokemonSkills.
     */
    data: XOR<PokemonSkillUpdateManyMutationInput, PokemonSkillUncheckedUpdateManyInput>
    /**
     * Filter which PokemonSkills to update
     */
    where?: PokemonSkillWhereInput
    /**
     * Limit how many PokemonSkills to update.
     */
    limit?: number
  }

  /**
   * PokemonSkill upsert
   */
  export type PokemonSkillUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * The filter to search for the PokemonSkill to update in case it exists.
     */
    where: PokemonSkillWhereUniqueInput
    /**
     * In case the PokemonSkill found by the `where` argument doesn't exist, create a new PokemonSkill with this data.
     */
    create: XOR<PokemonSkillCreateInput, PokemonSkillUncheckedCreateInput>
    /**
     * In case the PokemonSkill was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonSkillUpdateInput, PokemonSkillUncheckedUpdateInput>
  }

  /**
   * PokemonSkill delete
   */
  export type PokemonSkillDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
    /**
     * Filter which PokemonSkill to delete.
     */
    where: PokemonSkillWhereUniqueInput
  }

  /**
   * PokemonSkill deleteMany
   */
  export type PokemonSkillDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonSkills to delete
     */
    where?: PokemonSkillWhereInput
    /**
     * Limit how many PokemonSkills to delete.
     */
    limit?: number
  }

  /**
   * PokemonSkill without action
   */
  export type PokemonSkillDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonSkill
     */
    select?: PokemonSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonSkill
     */
    omit?: PokemonSkillOmit<ExtArgs> | null
  }


  /**
   * Model PokemonType
   */

  export type AggregatePokemonType = {
    _count: PokemonTypeCountAggregateOutputType | null
    _avg: PokemonTypeAvgAggregateOutputType | null
    _sum: PokemonTypeSumAggregateOutputType | null
    _min: PokemonTypeMinAggregateOutputType | null
    _max: PokemonTypeMaxAggregateOutputType | null
  }

  export type PokemonTypeAvgAggregateOutputType = {
    pokemon_type_id: number | null
  }

  export type PokemonTypeSumAggregateOutputType = {
    pokemon_type_id: number | null
  }

  export type PokemonTypeMinAggregateOutputType = {
    pokemon_type_id: number | null
    pokemontype: string | null
    pokemontype_descr: string | null
  }

  export type PokemonTypeMaxAggregateOutputType = {
    pokemon_type_id: number | null
    pokemontype: string | null
    pokemontype_descr: string | null
  }

  export type PokemonTypeCountAggregateOutputType = {
    pokemon_type_id: number
    pokemontype: number
    pokemontype_descr: number
    _all: number
  }


  export type PokemonTypeAvgAggregateInputType = {
    pokemon_type_id?: true
  }

  export type PokemonTypeSumAggregateInputType = {
    pokemon_type_id?: true
  }

  export type PokemonTypeMinAggregateInputType = {
    pokemon_type_id?: true
    pokemontype?: true
    pokemontype_descr?: true
  }

  export type PokemonTypeMaxAggregateInputType = {
    pokemon_type_id?: true
    pokemontype?: true
    pokemontype_descr?: true
  }

  export type PokemonTypeCountAggregateInputType = {
    pokemon_type_id?: true
    pokemontype?: true
    pokemontype_descr?: true
    _all?: true
  }

  export type PokemonTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonType to aggregate.
     */
    where?: PokemonTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonTypes to fetch.
     */
    orderBy?: PokemonTypeOrderByWithRelationInput | PokemonTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonTypes
    **/
    _count?: true | PokemonTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonTypeMaxAggregateInputType
  }

  export type GetPokemonTypeAggregateType<T extends PokemonTypeAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonType[P]>
      : GetScalarType<T[P], AggregatePokemonType[P]>
  }




  export type PokemonTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonTypeWhereInput
    orderBy?: PokemonTypeOrderByWithAggregationInput | PokemonTypeOrderByWithAggregationInput[]
    by: PokemonTypeScalarFieldEnum[] | PokemonTypeScalarFieldEnum
    having?: PokemonTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonTypeCountAggregateInputType | true
    _avg?: PokemonTypeAvgAggregateInputType
    _sum?: PokemonTypeSumAggregateInputType
    _min?: PokemonTypeMinAggregateInputType
    _max?: PokemonTypeMaxAggregateInputType
  }

  export type PokemonTypeGroupByOutputType = {
    pokemon_type_id: number
    pokemontype: string
    pokemontype_descr: string
    _count: PokemonTypeCountAggregateOutputType | null
    _avg: PokemonTypeAvgAggregateOutputType | null
    _sum: PokemonTypeSumAggregateOutputType | null
    _min: PokemonTypeMinAggregateOutputType | null
    _max: PokemonTypeMaxAggregateOutputType | null
  }

  type GetPokemonTypeGroupByPayload<T extends PokemonTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonTypeGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonTypeGroupByOutputType[P]>
        }
      >
    >


  export type PokemonTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_type_id?: boolean
    pokemontype?: boolean
    pokemontype_descr?: boolean
  }, ExtArgs["result"]["pokemonType"]>

  export type PokemonTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_type_id?: boolean
    pokemontype?: boolean
    pokemontype_descr?: boolean
  }, ExtArgs["result"]["pokemonType"]>

  export type PokemonTypeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    pokemon_type_id?: boolean
    pokemontype?: boolean
    pokemontype_descr?: boolean
  }, ExtArgs["result"]["pokemonType"]>

  export type PokemonTypeSelectScalar = {
    pokemon_type_id?: boolean
    pokemontype?: boolean
    pokemontype_descr?: boolean
  }

  export type PokemonTypeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"pokemon_type_id" | "pokemontype" | "pokemontype_descr", ExtArgs["result"]["pokemonType"]>

  export type $PokemonTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonType"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      pokemon_type_id: number
      pokemontype: string
      pokemontype_descr: string
    }, ExtArgs["result"]["pokemonType"]>
    composites: {}
  }

  type PokemonTypeGetPayload<S extends boolean | null | undefined | PokemonTypeDefaultArgs> = $Result.GetResult<Prisma.$PokemonTypePayload, S>

  type PokemonTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonTypeCountAggregateInputType | true
    }

  export interface PokemonTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonType'], meta: { name: 'PokemonType' } }
    /**
     * Find zero or one PokemonType that matches the filter.
     * @param {PokemonTypeFindUniqueArgs} args - Arguments to find a PokemonType
     * @example
     * // Get one PokemonType
     * const pokemonType = await prisma.pokemonType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonTypeFindUniqueArgs>(args: SelectSubset<T, PokemonTypeFindUniqueArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonType that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonTypeFindUniqueOrThrowArgs} args - Arguments to find a PokemonType
     * @example
     * // Get one PokemonType
     * const pokemonType = await prisma.pokemonType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeFindFirstArgs} args - Arguments to find a PokemonType
     * @example
     * // Get one PokemonType
     * const pokemonType = await prisma.pokemonType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonTypeFindFirstArgs>(args?: SelectSubset<T, PokemonTypeFindFirstArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeFindFirstOrThrowArgs} args - Arguments to find a PokemonType
     * @example
     * // Get one PokemonType
     * const pokemonType = await prisma.pokemonType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonTypes
     * const pokemonTypes = await prisma.pokemonType.findMany()
     * 
     * // Get first 10 PokemonTypes
     * const pokemonTypes = await prisma.pokemonType.findMany({ take: 10 })
     * 
     * // Only select the `pokemon_type_id`
     * const pokemonTypeWithPokemon_type_idOnly = await prisma.pokemonType.findMany({ select: { pokemon_type_id: true } })
     * 
     */
    findMany<T extends PokemonTypeFindManyArgs>(args?: SelectSubset<T, PokemonTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonType.
     * @param {PokemonTypeCreateArgs} args - Arguments to create a PokemonType.
     * @example
     * // Create one PokemonType
     * const PokemonType = await prisma.pokemonType.create({
     *   data: {
     *     // ... data to create a PokemonType
     *   }
     * })
     * 
     */
    create<T extends PokemonTypeCreateArgs>(args: SelectSubset<T, PokemonTypeCreateArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonTypes.
     * @param {PokemonTypeCreateManyArgs} args - Arguments to create many PokemonTypes.
     * @example
     * // Create many PokemonTypes
     * const pokemonType = await prisma.pokemonType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonTypeCreateManyArgs>(args?: SelectSubset<T, PokemonTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonTypes and returns the data saved in the database.
     * @param {PokemonTypeCreateManyAndReturnArgs} args - Arguments to create many PokemonTypes.
     * @example
     * // Create many PokemonTypes
     * const pokemonType = await prisma.pokemonType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonTypes and only return the `pokemon_type_id`
     * const pokemonTypeWithPokemon_type_idOnly = await prisma.pokemonType.createManyAndReturn({
     *   select: { pokemon_type_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonType.
     * @param {PokemonTypeDeleteArgs} args - Arguments to delete one PokemonType.
     * @example
     * // Delete one PokemonType
     * const PokemonType = await prisma.pokemonType.delete({
     *   where: {
     *     // ... filter to delete one PokemonType
     *   }
     * })
     * 
     */
    delete<T extends PokemonTypeDeleteArgs>(args: SelectSubset<T, PokemonTypeDeleteArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonType.
     * @param {PokemonTypeUpdateArgs} args - Arguments to update one PokemonType.
     * @example
     * // Update one PokemonType
     * const pokemonType = await prisma.pokemonType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonTypeUpdateArgs>(args: SelectSubset<T, PokemonTypeUpdateArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonTypes.
     * @param {PokemonTypeDeleteManyArgs} args - Arguments to filter PokemonTypes to delete.
     * @example
     * // Delete a few PokemonTypes
     * const { count } = await prisma.pokemonType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonTypeDeleteManyArgs>(args?: SelectSubset<T, PokemonTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonTypes
     * const pokemonType = await prisma.pokemonType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonTypeUpdateManyArgs>(args: SelectSubset<T, PokemonTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonTypes and returns the data updated in the database.
     * @param {PokemonTypeUpdateManyAndReturnArgs} args - Arguments to update many PokemonTypes.
     * @example
     * // Update many PokemonTypes
     * const pokemonType = await prisma.pokemonType.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonTypes and only return the `pokemon_type_id`
     * const pokemonTypeWithPokemon_type_idOnly = await prisma.pokemonType.updateManyAndReturn({
     *   select: { pokemon_type_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonTypeUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonType.
     * @param {PokemonTypeUpsertArgs} args - Arguments to update or create a PokemonType.
     * @example
     * // Update or create a PokemonType
     * const pokemonType = await prisma.pokemonType.upsert({
     *   create: {
     *     // ... data to create a PokemonType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonType we want to update
     *   }
     * })
     */
    upsert<T extends PokemonTypeUpsertArgs>(args: SelectSubset<T, PokemonTypeUpsertArgs<ExtArgs>>): Prisma__PokemonTypeClient<$Result.GetResult<Prisma.$PokemonTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeCountArgs} args - Arguments to filter PokemonTypes to count.
     * @example
     * // Count the number of PokemonTypes
     * const count = await prisma.pokemonType.count({
     *   where: {
     *     // ... the filter for the PokemonTypes we want to count
     *   }
     * })
    **/
    count<T extends PokemonTypeCountArgs>(
      args?: Subset<T, PokemonTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonTypeAggregateArgs>(args: Subset<T, PokemonTypeAggregateArgs>): Prisma.PrismaPromise<GetPokemonTypeAggregateType<T>>

    /**
     * Group by PokemonType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonTypeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonTypeGroupByArgs['orderBy'] }
        : { orderBy?: PokemonTypeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonType model
   */
  readonly fields: PokemonTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonType model
   */
  interface PokemonTypeFieldRefs {
    readonly pokemon_type_id: FieldRef<"PokemonType", 'Int'>
    readonly pokemontype: FieldRef<"PokemonType", 'String'>
    readonly pokemontype_descr: FieldRef<"PokemonType", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PokemonType findUnique
   */
  export type PokemonTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter, which PokemonType to fetch.
     */
    where: PokemonTypeWhereUniqueInput
  }

  /**
   * PokemonType findUniqueOrThrow
   */
  export type PokemonTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter, which PokemonType to fetch.
     */
    where: PokemonTypeWhereUniqueInput
  }

  /**
   * PokemonType findFirst
   */
  export type PokemonTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter, which PokemonType to fetch.
     */
    where?: PokemonTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonTypes to fetch.
     */
    orderBy?: PokemonTypeOrderByWithRelationInput | PokemonTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonTypes.
     */
    cursor?: PokemonTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonTypes.
     */
    distinct?: PokemonTypeScalarFieldEnum | PokemonTypeScalarFieldEnum[]
  }

  /**
   * PokemonType findFirstOrThrow
   */
  export type PokemonTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter, which PokemonType to fetch.
     */
    where?: PokemonTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonTypes to fetch.
     */
    orderBy?: PokemonTypeOrderByWithRelationInput | PokemonTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonTypes.
     */
    cursor?: PokemonTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonTypes.
     */
    distinct?: PokemonTypeScalarFieldEnum | PokemonTypeScalarFieldEnum[]
  }

  /**
   * PokemonType findMany
   */
  export type PokemonTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter, which PokemonTypes to fetch.
     */
    where?: PokemonTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonTypes to fetch.
     */
    orderBy?: PokemonTypeOrderByWithRelationInput | PokemonTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonTypes.
     */
    cursor?: PokemonTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonTypes.
     */
    skip?: number
    distinct?: PokemonTypeScalarFieldEnum | PokemonTypeScalarFieldEnum[]
  }

  /**
   * PokemonType create
   */
  export type PokemonTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * The data needed to create a PokemonType.
     */
    data: XOR<PokemonTypeCreateInput, PokemonTypeUncheckedCreateInput>
  }

  /**
   * PokemonType createMany
   */
  export type PokemonTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonTypes.
     */
    data: PokemonTypeCreateManyInput | PokemonTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonType createManyAndReturn
   */
  export type PokemonTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonTypes.
     */
    data: PokemonTypeCreateManyInput | PokemonTypeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonType update
   */
  export type PokemonTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * The data needed to update a PokemonType.
     */
    data: XOR<PokemonTypeUpdateInput, PokemonTypeUncheckedUpdateInput>
    /**
     * Choose, which PokemonType to update.
     */
    where: PokemonTypeWhereUniqueInput
  }

  /**
   * PokemonType updateMany
   */
  export type PokemonTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonTypes.
     */
    data: XOR<PokemonTypeUpdateManyMutationInput, PokemonTypeUncheckedUpdateManyInput>
    /**
     * Filter which PokemonTypes to update
     */
    where?: PokemonTypeWhereInput
    /**
     * Limit how many PokemonTypes to update.
     */
    limit?: number
  }

  /**
   * PokemonType updateManyAndReturn
   */
  export type PokemonTypeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * The data used to update PokemonTypes.
     */
    data: XOR<PokemonTypeUpdateManyMutationInput, PokemonTypeUncheckedUpdateManyInput>
    /**
     * Filter which PokemonTypes to update
     */
    where?: PokemonTypeWhereInput
    /**
     * Limit how many PokemonTypes to update.
     */
    limit?: number
  }

  /**
   * PokemonType upsert
   */
  export type PokemonTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * The filter to search for the PokemonType to update in case it exists.
     */
    where: PokemonTypeWhereUniqueInput
    /**
     * In case the PokemonType found by the `where` argument doesn't exist, create a new PokemonType with this data.
     */
    create: XOR<PokemonTypeCreateInput, PokemonTypeUncheckedCreateInput>
    /**
     * In case the PokemonType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonTypeUpdateInput, PokemonTypeUncheckedUpdateInput>
  }

  /**
   * PokemonType delete
   */
  export type PokemonTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
    /**
     * Filter which PokemonType to delete.
     */
    where: PokemonTypeWhereUniqueInput
  }

  /**
   * PokemonType deleteMany
   */
  export type PokemonTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonTypes to delete
     */
    where?: PokemonTypeWhereInput
    /**
     * Limit how many PokemonTypes to delete.
     */
    limit?: number
  }

  /**
   * PokemonType without action
   */
  export type PokemonTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonType
     */
    select?: PokemonTypeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonType
     */
    omit?: PokemonTypeOmit<ExtArgs> | null
  }


  /**
   * Model PokemonHPSkill
   */

  export type AggregatePokemonHPSkill = {
    _count: PokemonHPSkillCountAggregateOutputType | null
    _avg: PokemonHPSkillAvgAggregateOutputType | null
    _sum: PokemonHPSkillSumAggregateOutputType | null
    _min: PokemonHPSkillMinAggregateOutputType | null
    _max: PokemonHPSkillMaxAggregateOutputType | null
  }

  export type PokemonHPSkillAvgAggregateOutputType = {
    skill_id: number | null
  }

  export type PokemonHPSkillSumAggregateOutputType = {
    skill_id: number | null
  }

  export type PokemonHPSkillMinAggregateOutputType = {
    skill_id: number | null
    skill_name: string | null
    description: string | null
  }

  export type PokemonHPSkillMaxAggregateOutputType = {
    skill_id: number | null
    skill_name: string | null
    description: string | null
  }

  export type PokemonHPSkillCountAggregateOutputType = {
    skill_id: number
    skill_name: number
    description: number
    _all: number
  }


  export type PokemonHPSkillAvgAggregateInputType = {
    skill_id?: true
  }

  export type PokemonHPSkillSumAggregateInputType = {
    skill_id?: true
  }

  export type PokemonHPSkillMinAggregateInputType = {
    skill_id?: true
    skill_name?: true
    description?: true
  }

  export type PokemonHPSkillMaxAggregateInputType = {
    skill_id?: true
    skill_name?: true
    description?: true
  }

  export type PokemonHPSkillCountAggregateInputType = {
    skill_id?: true
    skill_name?: true
    description?: true
    _all?: true
  }

  export type PokemonHPSkillAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonHPSkill to aggregate.
     */
    where?: PokemonHPSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonHPSkills to fetch.
     */
    orderBy?: PokemonHPSkillOrderByWithRelationInput | PokemonHPSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonHPSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonHPSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonHPSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonHPSkills
    **/
    _count?: true | PokemonHPSkillCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonHPSkillAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonHPSkillSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonHPSkillMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonHPSkillMaxAggregateInputType
  }

  export type GetPokemonHPSkillAggregateType<T extends PokemonHPSkillAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonHPSkill]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonHPSkill[P]>
      : GetScalarType<T[P], AggregatePokemonHPSkill[P]>
  }




  export type PokemonHPSkillGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonHPSkillWhereInput
    orderBy?: PokemonHPSkillOrderByWithAggregationInput | PokemonHPSkillOrderByWithAggregationInput[]
    by: PokemonHPSkillScalarFieldEnum[] | PokemonHPSkillScalarFieldEnum
    having?: PokemonHPSkillScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonHPSkillCountAggregateInputType | true
    _avg?: PokemonHPSkillAvgAggregateInputType
    _sum?: PokemonHPSkillSumAggregateInputType
    _min?: PokemonHPSkillMinAggregateInputType
    _max?: PokemonHPSkillMaxAggregateInputType
  }

  export type PokemonHPSkillGroupByOutputType = {
    skill_id: number
    skill_name: string
    description: string
    _count: PokemonHPSkillCountAggregateOutputType | null
    _avg: PokemonHPSkillAvgAggregateOutputType | null
    _sum: PokemonHPSkillSumAggregateOutputType | null
    _min: PokemonHPSkillMinAggregateOutputType | null
    _max: PokemonHPSkillMaxAggregateOutputType | null
  }

  type GetPokemonHPSkillGroupByPayload<T extends PokemonHPSkillGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonHPSkillGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonHPSkillGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonHPSkillGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonHPSkillGroupByOutputType[P]>
        }
      >
    >


  export type PokemonHPSkillSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    skill_id?: boolean
    skill_name?: boolean
    description?: boolean
  }, ExtArgs["result"]["pokemonHPSkill"]>

  export type PokemonHPSkillSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    skill_id?: boolean
    skill_name?: boolean
    description?: boolean
  }, ExtArgs["result"]["pokemonHPSkill"]>

  export type PokemonHPSkillSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    skill_id?: boolean
    skill_name?: boolean
    description?: boolean
  }, ExtArgs["result"]["pokemonHPSkill"]>

  export type PokemonHPSkillSelectScalar = {
    skill_id?: boolean
    skill_name?: boolean
    description?: boolean
  }

  export type PokemonHPSkillOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"skill_id" | "skill_name" | "description", ExtArgs["result"]["pokemonHPSkill"]>

  export type $PokemonHPSkillPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonHPSkill"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      skill_id: number
      skill_name: string
      description: string
    }, ExtArgs["result"]["pokemonHPSkill"]>
    composites: {}
  }

  type PokemonHPSkillGetPayload<S extends boolean | null | undefined | PokemonHPSkillDefaultArgs> = $Result.GetResult<Prisma.$PokemonHPSkillPayload, S>

  type PokemonHPSkillCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonHPSkillFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonHPSkillCountAggregateInputType | true
    }

  export interface PokemonHPSkillDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonHPSkill'], meta: { name: 'PokemonHPSkill' } }
    /**
     * Find zero or one PokemonHPSkill that matches the filter.
     * @param {PokemonHPSkillFindUniqueArgs} args - Arguments to find a PokemonHPSkill
     * @example
     * // Get one PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonHPSkillFindUniqueArgs>(args: SelectSubset<T, PokemonHPSkillFindUniqueArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonHPSkill that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonHPSkillFindUniqueOrThrowArgs} args - Arguments to find a PokemonHPSkill
     * @example
     * // Get one PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonHPSkillFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonHPSkillFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonHPSkill that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillFindFirstArgs} args - Arguments to find a PokemonHPSkill
     * @example
     * // Get one PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonHPSkillFindFirstArgs>(args?: SelectSubset<T, PokemonHPSkillFindFirstArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonHPSkill that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillFindFirstOrThrowArgs} args - Arguments to find a PokemonHPSkill
     * @example
     * // Get one PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonHPSkillFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonHPSkillFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonHPSkills that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonHPSkills
     * const pokemonHPSkills = await prisma.pokemonHPSkill.findMany()
     * 
     * // Get first 10 PokemonHPSkills
     * const pokemonHPSkills = await prisma.pokemonHPSkill.findMany({ take: 10 })
     * 
     * // Only select the `skill_id`
     * const pokemonHPSkillWithSkill_idOnly = await prisma.pokemonHPSkill.findMany({ select: { skill_id: true } })
     * 
     */
    findMany<T extends PokemonHPSkillFindManyArgs>(args?: SelectSubset<T, PokemonHPSkillFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonHPSkill.
     * @param {PokemonHPSkillCreateArgs} args - Arguments to create a PokemonHPSkill.
     * @example
     * // Create one PokemonHPSkill
     * const PokemonHPSkill = await prisma.pokemonHPSkill.create({
     *   data: {
     *     // ... data to create a PokemonHPSkill
     *   }
     * })
     * 
     */
    create<T extends PokemonHPSkillCreateArgs>(args: SelectSubset<T, PokemonHPSkillCreateArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonHPSkills.
     * @param {PokemonHPSkillCreateManyArgs} args - Arguments to create many PokemonHPSkills.
     * @example
     * // Create many PokemonHPSkills
     * const pokemonHPSkill = await prisma.pokemonHPSkill.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonHPSkillCreateManyArgs>(args?: SelectSubset<T, PokemonHPSkillCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonHPSkills and returns the data saved in the database.
     * @param {PokemonHPSkillCreateManyAndReturnArgs} args - Arguments to create many PokemonHPSkills.
     * @example
     * // Create many PokemonHPSkills
     * const pokemonHPSkill = await prisma.pokemonHPSkill.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonHPSkills and only return the `skill_id`
     * const pokemonHPSkillWithSkill_idOnly = await prisma.pokemonHPSkill.createManyAndReturn({
     *   select: { skill_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonHPSkillCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonHPSkillCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonHPSkill.
     * @param {PokemonHPSkillDeleteArgs} args - Arguments to delete one PokemonHPSkill.
     * @example
     * // Delete one PokemonHPSkill
     * const PokemonHPSkill = await prisma.pokemonHPSkill.delete({
     *   where: {
     *     // ... filter to delete one PokemonHPSkill
     *   }
     * })
     * 
     */
    delete<T extends PokemonHPSkillDeleteArgs>(args: SelectSubset<T, PokemonHPSkillDeleteArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonHPSkill.
     * @param {PokemonHPSkillUpdateArgs} args - Arguments to update one PokemonHPSkill.
     * @example
     * // Update one PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonHPSkillUpdateArgs>(args: SelectSubset<T, PokemonHPSkillUpdateArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonHPSkills.
     * @param {PokemonHPSkillDeleteManyArgs} args - Arguments to filter PokemonHPSkills to delete.
     * @example
     * // Delete a few PokemonHPSkills
     * const { count } = await prisma.pokemonHPSkill.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonHPSkillDeleteManyArgs>(args?: SelectSubset<T, PokemonHPSkillDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonHPSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonHPSkills
     * const pokemonHPSkill = await prisma.pokemonHPSkill.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonHPSkillUpdateManyArgs>(args: SelectSubset<T, PokemonHPSkillUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonHPSkills and returns the data updated in the database.
     * @param {PokemonHPSkillUpdateManyAndReturnArgs} args - Arguments to update many PokemonHPSkills.
     * @example
     * // Update many PokemonHPSkills
     * const pokemonHPSkill = await prisma.pokemonHPSkill.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonHPSkills and only return the `skill_id`
     * const pokemonHPSkillWithSkill_idOnly = await prisma.pokemonHPSkill.updateManyAndReturn({
     *   select: { skill_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonHPSkillUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonHPSkillUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonHPSkill.
     * @param {PokemonHPSkillUpsertArgs} args - Arguments to update or create a PokemonHPSkill.
     * @example
     * // Update or create a PokemonHPSkill
     * const pokemonHPSkill = await prisma.pokemonHPSkill.upsert({
     *   create: {
     *     // ... data to create a PokemonHPSkill
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonHPSkill we want to update
     *   }
     * })
     */
    upsert<T extends PokemonHPSkillUpsertArgs>(args: SelectSubset<T, PokemonHPSkillUpsertArgs<ExtArgs>>): Prisma__PokemonHPSkillClient<$Result.GetResult<Prisma.$PokemonHPSkillPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonHPSkills.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillCountArgs} args - Arguments to filter PokemonHPSkills to count.
     * @example
     * // Count the number of PokemonHPSkills
     * const count = await prisma.pokemonHPSkill.count({
     *   where: {
     *     // ... the filter for the PokemonHPSkills we want to count
     *   }
     * })
    **/
    count<T extends PokemonHPSkillCountArgs>(
      args?: Subset<T, PokemonHPSkillCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonHPSkillCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonHPSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonHPSkillAggregateArgs>(args: Subset<T, PokemonHPSkillAggregateArgs>): Prisma.PrismaPromise<GetPokemonHPSkillAggregateType<T>>

    /**
     * Group by PokemonHPSkill.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonHPSkillGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonHPSkillGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonHPSkillGroupByArgs['orderBy'] }
        : { orderBy?: PokemonHPSkillGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonHPSkillGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonHPSkillGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonHPSkill model
   */
  readonly fields: PokemonHPSkillFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonHPSkill.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonHPSkillClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonHPSkill model
   */
  interface PokemonHPSkillFieldRefs {
    readonly skill_id: FieldRef<"PokemonHPSkill", 'Int'>
    readonly skill_name: FieldRef<"PokemonHPSkill", 'String'>
    readonly description: FieldRef<"PokemonHPSkill", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PokemonHPSkill findUnique
   */
  export type PokemonHPSkillFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonHPSkill to fetch.
     */
    where: PokemonHPSkillWhereUniqueInput
  }

  /**
   * PokemonHPSkill findUniqueOrThrow
   */
  export type PokemonHPSkillFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonHPSkill to fetch.
     */
    where: PokemonHPSkillWhereUniqueInput
  }

  /**
   * PokemonHPSkill findFirst
   */
  export type PokemonHPSkillFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonHPSkill to fetch.
     */
    where?: PokemonHPSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonHPSkills to fetch.
     */
    orderBy?: PokemonHPSkillOrderByWithRelationInput | PokemonHPSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonHPSkills.
     */
    cursor?: PokemonHPSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonHPSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonHPSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonHPSkills.
     */
    distinct?: PokemonHPSkillScalarFieldEnum | PokemonHPSkillScalarFieldEnum[]
  }

  /**
   * PokemonHPSkill findFirstOrThrow
   */
  export type PokemonHPSkillFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonHPSkill to fetch.
     */
    where?: PokemonHPSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonHPSkills to fetch.
     */
    orderBy?: PokemonHPSkillOrderByWithRelationInput | PokemonHPSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonHPSkills.
     */
    cursor?: PokemonHPSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonHPSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonHPSkills.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonHPSkills.
     */
    distinct?: PokemonHPSkillScalarFieldEnum | PokemonHPSkillScalarFieldEnum[]
  }

  /**
   * PokemonHPSkill findMany
   */
  export type PokemonHPSkillFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter, which PokemonHPSkills to fetch.
     */
    where?: PokemonHPSkillWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonHPSkills to fetch.
     */
    orderBy?: PokemonHPSkillOrderByWithRelationInput | PokemonHPSkillOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonHPSkills.
     */
    cursor?: PokemonHPSkillWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonHPSkills from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonHPSkills.
     */
    skip?: number
    distinct?: PokemonHPSkillScalarFieldEnum | PokemonHPSkillScalarFieldEnum[]
  }

  /**
   * PokemonHPSkill create
   */
  export type PokemonHPSkillCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * The data needed to create a PokemonHPSkill.
     */
    data: XOR<PokemonHPSkillCreateInput, PokemonHPSkillUncheckedCreateInput>
  }

  /**
   * PokemonHPSkill createMany
   */
  export type PokemonHPSkillCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonHPSkills.
     */
    data: PokemonHPSkillCreateManyInput | PokemonHPSkillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonHPSkill createManyAndReturn
   */
  export type PokemonHPSkillCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonHPSkills.
     */
    data: PokemonHPSkillCreateManyInput | PokemonHPSkillCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonHPSkill update
   */
  export type PokemonHPSkillUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * The data needed to update a PokemonHPSkill.
     */
    data: XOR<PokemonHPSkillUpdateInput, PokemonHPSkillUncheckedUpdateInput>
    /**
     * Choose, which PokemonHPSkill to update.
     */
    where: PokemonHPSkillWhereUniqueInput
  }

  /**
   * PokemonHPSkill updateMany
   */
  export type PokemonHPSkillUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonHPSkills.
     */
    data: XOR<PokemonHPSkillUpdateManyMutationInput, PokemonHPSkillUncheckedUpdateManyInput>
    /**
     * Filter which PokemonHPSkills to update
     */
    where?: PokemonHPSkillWhereInput
    /**
     * Limit how many PokemonHPSkills to update.
     */
    limit?: number
  }

  /**
   * PokemonHPSkill updateManyAndReturn
   */
  export type PokemonHPSkillUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * The data used to update PokemonHPSkills.
     */
    data: XOR<PokemonHPSkillUpdateManyMutationInput, PokemonHPSkillUncheckedUpdateManyInput>
    /**
     * Filter which PokemonHPSkills to update
     */
    where?: PokemonHPSkillWhereInput
    /**
     * Limit how many PokemonHPSkills to update.
     */
    limit?: number
  }

  /**
   * PokemonHPSkill upsert
   */
  export type PokemonHPSkillUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * The filter to search for the PokemonHPSkill to update in case it exists.
     */
    where: PokemonHPSkillWhereUniqueInput
    /**
     * In case the PokemonHPSkill found by the `where` argument doesn't exist, create a new PokemonHPSkill with this data.
     */
    create: XOR<PokemonHPSkillCreateInput, PokemonHPSkillUncheckedCreateInput>
    /**
     * In case the PokemonHPSkill was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonHPSkillUpdateInput, PokemonHPSkillUncheckedUpdateInput>
  }

  /**
   * PokemonHPSkill delete
   */
  export type PokemonHPSkillDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
    /**
     * Filter which PokemonHPSkill to delete.
     */
    where: PokemonHPSkillWhereUniqueInput
  }

  /**
   * PokemonHPSkill deleteMany
   */
  export type PokemonHPSkillDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonHPSkills to delete
     */
    where?: PokemonHPSkillWhereInput
    /**
     * Limit how many PokemonHPSkills to delete.
     */
    limit?: number
  }

  /**
   * PokemonHPSkill without action
   */
  export type PokemonHPSkillDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonHPSkill
     */
    select?: PokemonHPSkillSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonHPSkill
     */
    omit?: PokemonHPSkillOmit<ExtArgs> | null
  }


  /**
   * Model PokemonBattleHist
   */

  export type AggregatePokemonBattleHist = {
    _count: PokemonBattleHistCountAggregateOutputType | null
    _avg: PokemonBattleHistAvgAggregateOutputType | null
    _sum: PokemonBattleHistSumAggregateOutputType | null
    _min: PokemonBattleHistMinAggregateOutputType | null
    _max: PokemonBattleHistMaxAggregateOutputType | null
  }

  export type PokemonBattleHistAvgAggregateOutputType = {
    battlehist_id: number | null
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    winner_pokemon_id: number | null
  }

  export type PokemonBattleHistSumAggregateOutputType = {
    battlehist_id: number | null
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    winner_pokemon_id: number | null
  }

  export type PokemonBattleHistMinAggregateOutputType = {
    battlehist_id: number | null
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    winner_pokemon_id: number | null
    battle_duration: string | null
  }

  export type PokemonBattleHistMaxAggregateOutputType = {
    battlehist_id: number | null
    battle_id: number | null
    pokemon_1_id: number | null
    pokemon_2_id: number | null
    battle_date: Date | null
    winner_pokemon_id: number | null
    battle_duration: string | null
  }

  export type PokemonBattleHistCountAggregateOutputType = {
    battlehist_id: number
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: number
    winner_pokemon_id: number
    battle_duration: number
    battle_log: number
    _all: number
  }


  export type PokemonBattleHistAvgAggregateInputType = {
    battlehist_id?: true
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    winner_pokemon_id?: true
  }

  export type PokemonBattleHistSumAggregateInputType = {
    battlehist_id?: true
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    winner_pokemon_id?: true
  }

  export type PokemonBattleHistMinAggregateInputType = {
    battlehist_id?: true
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
  }

  export type PokemonBattleHistMaxAggregateInputType = {
    battlehist_id?: true
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
  }

  export type PokemonBattleHistCountAggregateInputType = {
    battlehist_id?: true
    battle_id?: true
    pokemon_1_id?: true
    pokemon_2_id?: true
    battle_date?: true
    winner_pokemon_id?: true
    battle_duration?: true
    battle_log?: true
    _all?: true
  }

  export type PokemonBattleHistAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonBattleHist to aggregate.
     */
    where?: PokemonBattleHistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattleHists to fetch.
     */
    orderBy?: PokemonBattleHistOrderByWithRelationInput | PokemonBattleHistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonBattleHistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattleHists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattleHists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonBattleHists
    **/
    _count?: true | PokemonBattleHistCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonBattleHistAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonBattleHistSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonBattleHistMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonBattleHistMaxAggregateInputType
  }

  export type GetPokemonBattleHistAggregateType<T extends PokemonBattleHistAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonBattleHist]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonBattleHist[P]>
      : GetScalarType<T[P], AggregatePokemonBattleHist[P]>
  }




  export type PokemonBattleHistGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonBattleHistWhereInput
    orderBy?: PokemonBattleHistOrderByWithAggregationInput | PokemonBattleHistOrderByWithAggregationInput[]
    by: PokemonBattleHistScalarFieldEnum[] | PokemonBattleHistScalarFieldEnum
    having?: PokemonBattleHistScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonBattleHistCountAggregateInputType | true
    _avg?: PokemonBattleHistAvgAggregateInputType
    _sum?: PokemonBattleHistSumAggregateInputType
    _min?: PokemonBattleHistMinAggregateInputType
    _max?: PokemonBattleHistMaxAggregateInputType
  }

  export type PokemonBattleHistGroupByOutputType = {
    battlehist_id: number
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: Date
    winner_pokemon_id: number
    battle_duration: string
    battle_log: JsonValue
    _count: PokemonBattleHistCountAggregateOutputType | null
    _avg: PokemonBattleHistAvgAggregateOutputType | null
    _sum: PokemonBattleHistSumAggregateOutputType | null
    _min: PokemonBattleHistMinAggregateOutputType | null
    _max: PokemonBattleHistMaxAggregateOutputType | null
  }

  type GetPokemonBattleHistGroupByPayload<T extends PokemonBattleHistGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonBattleHistGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonBattleHistGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonBattleHistGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonBattleHistGroupByOutputType[P]>
        }
      >
    >


  export type PokemonBattleHistSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battlehist_id?: boolean
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
  }, ExtArgs["result"]["pokemonBattleHist"]>

  export type PokemonBattleHistSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battlehist_id?: boolean
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
  }, ExtArgs["result"]["pokemonBattleHist"]>

  export type PokemonBattleHistSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    battlehist_id?: boolean
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
  }, ExtArgs["result"]["pokemonBattleHist"]>

  export type PokemonBattleHistSelectScalar = {
    battlehist_id?: boolean
    battle_id?: boolean
    pokemon_1_id?: boolean
    pokemon_2_id?: boolean
    battle_date?: boolean
    winner_pokemon_id?: boolean
    battle_duration?: boolean
    battle_log?: boolean
  }

  export type PokemonBattleHistOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"battlehist_id" | "battle_id" | "pokemon_1_id" | "pokemon_2_id" | "battle_date" | "winner_pokemon_id" | "battle_duration" | "battle_log", ExtArgs["result"]["pokemonBattleHist"]>

  export type $PokemonBattleHistPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonBattleHist"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      battlehist_id: number
      battle_id: number
      pokemon_1_id: number
      pokemon_2_id: number
      battle_date: Date
      winner_pokemon_id: number
      battle_duration: string
      battle_log: Prisma.JsonValue
    }, ExtArgs["result"]["pokemonBattleHist"]>
    composites: {}
  }

  type PokemonBattleHistGetPayload<S extends boolean | null | undefined | PokemonBattleHistDefaultArgs> = $Result.GetResult<Prisma.$PokemonBattleHistPayload, S>

  type PokemonBattleHistCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonBattleHistFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonBattleHistCountAggregateInputType | true
    }

  export interface PokemonBattleHistDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonBattleHist'], meta: { name: 'PokemonBattleHist' } }
    /**
     * Find zero or one PokemonBattleHist that matches the filter.
     * @param {PokemonBattleHistFindUniqueArgs} args - Arguments to find a PokemonBattleHist
     * @example
     * // Get one PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonBattleHistFindUniqueArgs>(args: SelectSubset<T, PokemonBattleHistFindUniqueArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonBattleHist that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonBattleHistFindUniqueOrThrowArgs} args - Arguments to find a PokemonBattleHist
     * @example
     * // Get one PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonBattleHistFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonBattleHistFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonBattleHist that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistFindFirstArgs} args - Arguments to find a PokemonBattleHist
     * @example
     * // Get one PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonBattleHistFindFirstArgs>(args?: SelectSubset<T, PokemonBattleHistFindFirstArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonBattleHist that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistFindFirstOrThrowArgs} args - Arguments to find a PokemonBattleHist
     * @example
     * // Get one PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonBattleHistFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonBattleHistFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonBattleHists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonBattleHists
     * const pokemonBattleHists = await prisma.pokemonBattleHist.findMany()
     * 
     * // Get first 10 PokemonBattleHists
     * const pokemonBattleHists = await prisma.pokemonBattleHist.findMany({ take: 10 })
     * 
     * // Only select the `battlehist_id`
     * const pokemonBattleHistWithBattlehist_idOnly = await prisma.pokemonBattleHist.findMany({ select: { battlehist_id: true } })
     * 
     */
    findMany<T extends PokemonBattleHistFindManyArgs>(args?: SelectSubset<T, PokemonBattleHistFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonBattleHist.
     * @param {PokemonBattleHistCreateArgs} args - Arguments to create a PokemonBattleHist.
     * @example
     * // Create one PokemonBattleHist
     * const PokemonBattleHist = await prisma.pokemonBattleHist.create({
     *   data: {
     *     // ... data to create a PokemonBattleHist
     *   }
     * })
     * 
     */
    create<T extends PokemonBattleHistCreateArgs>(args: SelectSubset<T, PokemonBattleHistCreateArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonBattleHists.
     * @param {PokemonBattleHistCreateManyArgs} args - Arguments to create many PokemonBattleHists.
     * @example
     * // Create many PokemonBattleHists
     * const pokemonBattleHist = await prisma.pokemonBattleHist.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonBattleHistCreateManyArgs>(args?: SelectSubset<T, PokemonBattleHistCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonBattleHists and returns the data saved in the database.
     * @param {PokemonBattleHistCreateManyAndReturnArgs} args - Arguments to create many PokemonBattleHists.
     * @example
     * // Create many PokemonBattleHists
     * const pokemonBattleHist = await prisma.pokemonBattleHist.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonBattleHists and only return the `battlehist_id`
     * const pokemonBattleHistWithBattlehist_idOnly = await prisma.pokemonBattleHist.createManyAndReturn({
     *   select: { battlehist_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonBattleHistCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonBattleHistCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonBattleHist.
     * @param {PokemonBattleHistDeleteArgs} args - Arguments to delete one PokemonBattleHist.
     * @example
     * // Delete one PokemonBattleHist
     * const PokemonBattleHist = await prisma.pokemonBattleHist.delete({
     *   where: {
     *     // ... filter to delete one PokemonBattleHist
     *   }
     * })
     * 
     */
    delete<T extends PokemonBattleHistDeleteArgs>(args: SelectSubset<T, PokemonBattleHistDeleteArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonBattleHist.
     * @param {PokemonBattleHistUpdateArgs} args - Arguments to update one PokemonBattleHist.
     * @example
     * // Update one PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonBattleHistUpdateArgs>(args: SelectSubset<T, PokemonBattleHistUpdateArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonBattleHists.
     * @param {PokemonBattleHistDeleteManyArgs} args - Arguments to filter PokemonBattleHists to delete.
     * @example
     * // Delete a few PokemonBattleHists
     * const { count } = await prisma.pokemonBattleHist.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonBattleHistDeleteManyArgs>(args?: SelectSubset<T, PokemonBattleHistDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonBattleHists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonBattleHists
     * const pokemonBattleHist = await prisma.pokemonBattleHist.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonBattleHistUpdateManyArgs>(args: SelectSubset<T, PokemonBattleHistUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonBattleHists and returns the data updated in the database.
     * @param {PokemonBattleHistUpdateManyAndReturnArgs} args - Arguments to update many PokemonBattleHists.
     * @example
     * // Update many PokemonBattleHists
     * const pokemonBattleHist = await prisma.pokemonBattleHist.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonBattleHists and only return the `battlehist_id`
     * const pokemonBattleHistWithBattlehist_idOnly = await prisma.pokemonBattleHist.updateManyAndReturn({
     *   select: { battlehist_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonBattleHistUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonBattleHistUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonBattleHist.
     * @param {PokemonBattleHistUpsertArgs} args - Arguments to update or create a PokemonBattleHist.
     * @example
     * // Update or create a PokemonBattleHist
     * const pokemonBattleHist = await prisma.pokemonBattleHist.upsert({
     *   create: {
     *     // ... data to create a PokemonBattleHist
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonBattleHist we want to update
     *   }
     * })
     */
    upsert<T extends PokemonBattleHistUpsertArgs>(args: SelectSubset<T, PokemonBattleHistUpsertArgs<ExtArgs>>): Prisma__PokemonBattleHistClient<$Result.GetResult<Prisma.$PokemonBattleHistPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonBattleHists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistCountArgs} args - Arguments to filter PokemonBattleHists to count.
     * @example
     * // Count the number of PokemonBattleHists
     * const count = await prisma.pokemonBattleHist.count({
     *   where: {
     *     // ... the filter for the PokemonBattleHists we want to count
     *   }
     * })
    **/
    count<T extends PokemonBattleHistCountArgs>(
      args?: Subset<T, PokemonBattleHistCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonBattleHistCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonBattleHist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonBattleHistAggregateArgs>(args: Subset<T, PokemonBattleHistAggregateArgs>): Prisma.PrismaPromise<GetPokemonBattleHistAggregateType<T>>

    /**
     * Group by PokemonBattleHist.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonBattleHistGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonBattleHistGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonBattleHistGroupByArgs['orderBy'] }
        : { orderBy?: PokemonBattleHistGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonBattleHistGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonBattleHistGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonBattleHist model
   */
  readonly fields: PokemonBattleHistFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonBattleHist.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonBattleHistClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonBattleHist model
   */
  interface PokemonBattleHistFieldRefs {
    readonly battlehist_id: FieldRef<"PokemonBattleHist", 'Int'>
    readonly battle_id: FieldRef<"PokemonBattleHist", 'Int'>
    readonly pokemon_1_id: FieldRef<"PokemonBattleHist", 'Int'>
    readonly pokemon_2_id: FieldRef<"PokemonBattleHist", 'Int'>
    readonly battle_date: FieldRef<"PokemonBattleHist", 'DateTime'>
    readonly winner_pokemon_id: FieldRef<"PokemonBattleHist", 'Int'>
    readonly battle_duration: FieldRef<"PokemonBattleHist", 'String'>
    readonly battle_log: FieldRef<"PokemonBattleHist", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * PokemonBattleHist findUnique
   */
  export type PokemonBattleHistFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter, which PokemonBattleHist to fetch.
     */
    where: PokemonBattleHistWhereUniqueInput
  }

  /**
   * PokemonBattleHist findUniqueOrThrow
   */
  export type PokemonBattleHistFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter, which PokemonBattleHist to fetch.
     */
    where: PokemonBattleHistWhereUniqueInput
  }

  /**
   * PokemonBattleHist findFirst
   */
  export type PokemonBattleHistFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter, which PokemonBattleHist to fetch.
     */
    where?: PokemonBattleHistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattleHists to fetch.
     */
    orderBy?: PokemonBattleHistOrderByWithRelationInput | PokemonBattleHistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonBattleHists.
     */
    cursor?: PokemonBattleHistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattleHists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattleHists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonBattleHists.
     */
    distinct?: PokemonBattleHistScalarFieldEnum | PokemonBattleHistScalarFieldEnum[]
  }

  /**
   * PokemonBattleHist findFirstOrThrow
   */
  export type PokemonBattleHistFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter, which PokemonBattleHist to fetch.
     */
    where?: PokemonBattleHistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattleHists to fetch.
     */
    orderBy?: PokemonBattleHistOrderByWithRelationInput | PokemonBattleHistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonBattleHists.
     */
    cursor?: PokemonBattleHistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattleHists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattleHists.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonBattleHists.
     */
    distinct?: PokemonBattleHistScalarFieldEnum | PokemonBattleHistScalarFieldEnum[]
  }

  /**
   * PokemonBattleHist findMany
   */
  export type PokemonBattleHistFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter, which PokemonBattleHists to fetch.
     */
    where?: PokemonBattleHistWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonBattleHists to fetch.
     */
    orderBy?: PokemonBattleHistOrderByWithRelationInput | PokemonBattleHistOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonBattleHists.
     */
    cursor?: PokemonBattleHistWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonBattleHists from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonBattleHists.
     */
    skip?: number
    distinct?: PokemonBattleHistScalarFieldEnum | PokemonBattleHistScalarFieldEnum[]
  }

  /**
   * PokemonBattleHist create
   */
  export type PokemonBattleHistCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * The data needed to create a PokemonBattleHist.
     */
    data: XOR<PokemonBattleHistCreateInput, PokemonBattleHistUncheckedCreateInput>
  }

  /**
   * PokemonBattleHist createMany
   */
  export type PokemonBattleHistCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonBattleHists.
     */
    data: PokemonBattleHistCreateManyInput | PokemonBattleHistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonBattleHist createManyAndReturn
   */
  export type PokemonBattleHistCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonBattleHists.
     */
    data: PokemonBattleHistCreateManyInput | PokemonBattleHistCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonBattleHist update
   */
  export type PokemonBattleHistUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * The data needed to update a PokemonBattleHist.
     */
    data: XOR<PokemonBattleHistUpdateInput, PokemonBattleHistUncheckedUpdateInput>
    /**
     * Choose, which PokemonBattleHist to update.
     */
    where: PokemonBattleHistWhereUniqueInput
  }

  /**
   * PokemonBattleHist updateMany
   */
  export type PokemonBattleHistUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonBattleHists.
     */
    data: XOR<PokemonBattleHistUpdateManyMutationInput, PokemonBattleHistUncheckedUpdateManyInput>
    /**
     * Filter which PokemonBattleHists to update
     */
    where?: PokemonBattleHistWhereInput
    /**
     * Limit how many PokemonBattleHists to update.
     */
    limit?: number
  }

  /**
   * PokemonBattleHist updateManyAndReturn
   */
  export type PokemonBattleHistUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * The data used to update PokemonBattleHists.
     */
    data: XOR<PokemonBattleHistUpdateManyMutationInput, PokemonBattleHistUncheckedUpdateManyInput>
    /**
     * Filter which PokemonBattleHists to update
     */
    where?: PokemonBattleHistWhereInput
    /**
     * Limit how many PokemonBattleHists to update.
     */
    limit?: number
  }

  /**
   * PokemonBattleHist upsert
   */
  export type PokemonBattleHistUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * The filter to search for the PokemonBattleHist to update in case it exists.
     */
    where: PokemonBattleHistWhereUniqueInput
    /**
     * In case the PokemonBattleHist found by the `where` argument doesn't exist, create a new PokemonBattleHist with this data.
     */
    create: XOR<PokemonBattleHistCreateInput, PokemonBattleHistUncheckedCreateInput>
    /**
     * In case the PokemonBattleHist was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonBattleHistUpdateInput, PokemonBattleHistUncheckedUpdateInput>
  }

  /**
   * PokemonBattleHist delete
   */
  export type PokemonBattleHistDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
    /**
     * Filter which PokemonBattleHist to delete.
     */
    where: PokemonBattleHistWhereUniqueInput
  }

  /**
   * PokemonBattleHist deleteMany
   */
  export type PokemonBattleHistDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonBattleHists to delete
     */
    where?: PokemonBattleHistWhereInput
    /**
     * Limit how many PokemonBattleHists to delete.
     */
    limit?: number
  }

  /**
   * PokemonBattleHist without action
   */
  export type PokemonBattleHistDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonBattleHist
     */
    select?: PokemonBattleHistSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonBattleHist
     */
    omit?: PokemonBattleHistOmit<ExtArgs> | null
  }


  /**
<<<<<<< HEAD
   * Model PokemonDictionary
   */

  export type AggregatePokemonDictionary = {
    _count: PokemonDictionaryCountAggregateOutputType | null
    _avg: PokemonDictionaryAvgAggregateOutputType | null
    _sum: PokemonDictionarySumAggregateOutputType | null
    _min: PokemonDictionaryMinAggregateOutputType | null
    _max: PokemonDictionaryMaxAggregateOutputType | null
  }

  export type PokemonDictionaryAvgAggregateOutputType = {
    id: number | null
  }

  export type PokemonDictionarySumAggregateOutputType = {
    id: number | null
  }

  export type PokemonDictionaryMinAggregateOutputType = {
    id: number | null
    pokemon_name: string | null
    pokemon_type1: string | null
    pokemon_type2: string | null
  }

  export type PokemonDictionaryMaxAggregateOutputType = {
    id: number | null
    pokemon_name: string | null
    pokemon_type1: string | null
    pokemon_type2: string | null
  }

  export type PokemonDictionaryCountAggregateOutputType = {
    id: number
    pokemon_name: number
    pokemon_type1: number
    pokemon_type2: number
    _all: number
  }


  export type PokemonDictionaryAvgAggregateInputType = {
    id?: true
  }

  export type PokemonDictionarySumAggregateInputType = {
    id?: true
  }

  export type PokemonDictionaryMinAggregateInputType = {
    id?: true
    pokemon_name?: true
    pokemon_type1?: true
    pokemon_type2?: true
  }

  export type PokemonDictionaryMaxAggregateInputType = {
    id?: true
    pokemon_name?: true
    pokemon_type1?: true
    pokemon_type2?: true
  }

  export type PokemonDictionaryCountAggregateInputType = {
    id?: true
    pokemon_name?: true
    pokemon_type1?: true
    pokemon_type2?: true
    _all?: true
  }

  export type PokemonDictionaryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonDictionary to aggregate.
     */
    where?: PokemonDictionaryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonDictionaries to fetch.
     */
    orderBy?: PokemonDictionaryOrderByWithRelationInput | PokemonDictionaryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PokemonDictionaryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonDictionaries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonDictionaries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PokemonDictionaries
    **/
    _count?: true | PokemonDictionaryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PokemonDictionaryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PokemonDictionarySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PokemonDictionaryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PokemonDictionaryMaxAggregateInputType
  }

  export type GetPokemonDictionaryAggregateType<T extends PokemonDictionaryAggregateArgs> = {
        [P in keyof T & keyof AggregatePokemonDictionary]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePokemonDictionary[P]>
      : GetScalarType<T[P], AggregatePokemonDictionary[P]>
  }




  export type PokemonDictionaryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PokemonDictionaryWhereInput
    orderBy?: PokemonDictionaryOrderByWithAggregationInput | PokemonDictionaryOrderByWithAggregationInput[]
    by: PokemonDictionaryScalarFieldEnum[] | PokemonDictionaryScalarFieldEnum
    having?: PokemonDictionaryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PokemonDictionaryCountAggregateInputType | true
    _avg?: PokemonDictionaryAvgAggregateInputType
    _sum?: PokemonDictionarySumAggregateInputType
    _min?: PokemonDictionaryMinAggregateInputType
    _max?: PokemonDictionaryMaxAggregateInputType
  }

  export type PokemonDictionaryGroupByOutputType = {
    id: number
    pokemon_name: string
    pokemon_type1: string | null
    pokemon_type2: string | null
    _count: PokemonDictionaryCountAggregateOutputType | null
    _avg: PokemonDictionaryAvgAggregateOutputType | null
    _sum: PokemonDictionarySumAggregateOutputType | null
    _min: PokemonDictionaryMinAggregateOutputType | null
    _max: PokemonDictionaryMaxAggregateOutputType | null
  }

  type GetPokemonDictionaryGroupByPayload<T extends PokemonDictionaryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PokemonDictionaryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PokemonDictionaryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PokemonDictionaryGroupByOutputType[P]>
            : GetScalarType<T[P], PokemonDictionaryGroupByOutputType[P]>
        }
      >
    >


  export type PokemonDictionarySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pokemon_name?: boolean
    pokemon_type1?: boolean
    pokemon_type2?: boolean
    Pokemon?: boolean | PokemonDictionary$PokemonArgs<ExtArgs>
    _count?: boolean | PokemonDictionaryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pokemonDictionary"]>

  export type PokemonDictionarySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pokemon_name?: boolean
    pokemon_type1?: boolean
    pokemon_type2?: boolean
  }, ExtArgs["result"]["pokemonDictionary"]>

  export type PokemonDictionarySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    pokemon_name?: boolean
    pokemon_type1?: boolean
    pokemon_type2?: boolean
  }, ExtArgs["result"]["pokemonDictionary"]>

  export type PokemonDictionarySelectScalar = {
    id?: boolean
    pokemon_name?: boolean
    pokemon_type1?: boolean
    pokemon_type2?: boolean
  }

  export type PokemonDictionaryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "pokemon_name" | "pokemon_type1" | "pokemon_type2", ExtArgs["result"]["pokemonDictionary"]>
  export type PokemonDictionaryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    Pokemon?: boolean | PokemonDictionary$PokemonArgs<ExtArgs>
    _count?: boolean | PokemonDictionaryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PokemonDictionaryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PokemonDictionaryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PokemonDictionaryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PokemonDictionary"
    objects: {
      Pokemon: Prisma.$PokemonPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      pokemon_name: string
      pokemon_type1: string | null
      pokemon_type2: string | null
    }, ExtArgs["result"]["pokemonDictionary"]>
    composites: {}
  }

  type PokemonDictionaryGetPayload<S extends boolean | null | undefined | PokemonDictionaryDefaultArgs> = $Result.GetResult<Prisma.$PokemonDictionaryPayload, S>

  type PokemonDictionaryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PokemonDictionaryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PokemonDictionaryCountAggregateInputType | true
    }

  export interface PokemonDictionaryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PokemonDictionary'], meta: { name: 'PokemonDictionary' } }
    /**
     * Find zero or one PokemonDictionary that matches the filter.
     * @param {PokemonDictionaryFindUniqueArgs} args - Arguments to find a PokemonDictionary
     * @example
     * // Get one PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PokemonDictionaryFindUniqueArgs>(args: SelectSubset<T, PokemonDictionaryFindUniqueArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PokemonDictionary that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PokemonDictionaryFindUniqueOrThrowArgs} args - Arguments to find a PokemonDictionary
     * @example
     * // Get one PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PokemonDictionaryFindUniqueOrThrowArgs>(args: SelectSubset<T, PokemonDictionaryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonDictionary that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryFindFirstArgs} args - Arguments to find a PokemonDictionary
     * @example
     * // Get one PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PokemonDictionaryFindFirstArgs>(args?: SelectSubset<T, PokemonDictionaryFindFirstArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PokemonDictionary that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryFindFirstOrThrowArgs} args - Arguments to find a PokemonDictionary
     * @example
     * // Get one PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PokemonDictionaryFindFirstOrThrowArgs>(args?: SelectSubset<T, PokemonDictionaryFindFirstOrThrowArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PokemonDictionaries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PokemonDictionaries
     * const pokemonDictionaries = await prisma.pokemonDictionary.findMany()
     * 
     * // Get first 10 PokemonDictionaries
     * const pokemonDictionaries = await prisma.pokemonDictionary.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pokemonDictionaryWithIdOnly = await prisma.pokemonDictionary.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PokemonDictionaryFindManyArgs>(args?: SelectSubset<T, PokemonDictionaryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PokemonDictionary.
     * @param {PokemonDictionaryCreateArgs} args - Arguments to create a PokemonDictionary.
     * @example
     * // Create one PokemonDictionary
     * const PokemonDictionary = await prisma.pokemonDictionary.create({
     *   data: {
     *     // ... data to create a PokemonDictionary
     *   }
     * })
     * 
     */
    create<T extends PokemonDictionaryCreateArgs>(args: SelectSubset<T, PokemonDictionaryCreateArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PokemonDictionaries.
     * @param {PokemonDictionaryCreateManyArgs} args - Arguments to create many PokemonDictionaries.
     * @example
     * // Create many PokemonDictionaries
     * const pokemonDictionary = await prisma.pokemonDictionary.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PokemonDictionaryCreateManyArgs>(args?: SelectSubset<T, PokemonDictionaryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PokemonDictionaries and returns the data saved in the database.
     * @param {PokemonDictionaryCreateManyAndReturnArgs} args - Arguments to create many PokemonDictionaries.
     * @example
     * // Create many PokemonDictionaries
     * const pokemonDictionary = await prisma.pokemonDictionary.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PokemonDictionaries and only return the `id`
     * const pokemonDictionaryWithIdOnly = await prisma.pokemonDictionary.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PokemonDictionaryCreateManyAndReturnArgs>(args?: SelectSubset<T, PokemonDictionaryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PokemonDictionary.
     * @param {PokemonDictionaryDeleteArgs} args - Arguments to delete one PokemonDictionary.
     * @example
     * // Delete one PokemonDictionary
     * const PokemonDictionary = await prisma.pokemonDictionary.delete({
     *   where: {
     *     // ... filter to delete one PokemonDictionary
     *   }
     * })
     * 
     */
    delete<T extends PokemonDictionaryDeleteArgs>(args: SelectSubset<T, PokemonDictionaryDeleteArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PokemonDictionary.
     * @param {PokemonDictionaryUpdateArgs} args - Arguments to update one PokemonDictionary.
     * @example
     * // Update one PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PokemonDictionaryUpdateArgs>(args: SelectSubset<T, PokemonDictionaryUpdateArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PokemonDictionaries.
     * @param {PokemonDictionaryDeleteManyArgs} args - Arguments to filter PokemonDictionaries to delete.
     * @example
     * // Delete a few PokemonDictionaries
     * const { count } = await prisma.pokemonDictionary.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PokemonDictionaryDeleteManyArgs>(args?: SelectSubset<T, PokemonDictionaryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonDictionaries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PokemonDictionaries
     * const pokemonDictionary = await prisma.pokemonDictionary.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PokemonDictionaryUpdateManyArgs>(args: SelectSubset<T, PokemonDictionaryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PokemonDictionaries and returns the data updated in the database.
     * @param {PokemonDictionaryUpdateManyAndReturnArgs} args - Arguments to update many PokemonDictionaries.
     * @example
     * // Update many PokemonDictionaries
     * const pokemonDictionary = await prisma.pokemonDictionary.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PokemonDictionaries and only return the `id`
     * const pokemonDictionaryWithIdOnly = await prisma.pokemonDictionary.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PokemonDictionaryUpdateManyAndReturnArgs>(args: SelectSubset<T, PokemonDictionaryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PokemonDictionary.
     * @param {PokemonDictionaryUpsertArgs} args - Arguments to update or create a PokemonDictionary.
     * @example
     * // Update or create a PokemonDictionary
     * const pokemonDictionary = await prisma.pokemonDictionary.upsert({
     *   create: {
     *     // ... data to create a PokemonDictionary
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PokemonDictionary we want to update
     *   }
     * })
     */
    upsert<T extends PokemonDictionaryUpsertArgs>(args: SelectSubset<T, PokemonDictionaryUpsertArgs<ExtArgs>>): Prisma__PokemonDictionaryClient<$Result.GetResult<Prisma.$PokemonDictionaryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PokemonDictionaries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryCountArgs} args - Arguments to filter PokemonDictionaries to count.
     * @example
     * // Count the number of PokemonDictionaries
     * const count = await prisma.pokemonDictionary.count({
     *   where: {
     *     // ... the filter for the PokemonDictionaries we want to count
     *   }
     * })
    **/
    count<T extends PokemonDictionaryCountArgs>(
      args?: Subset<T, PokemonDictionaryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PokemonDictionaryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PokemonDictionary.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PokemonDictionaryAggregateArgs>(args: Subset<T, PokemonDictionaryAggregateArgs>): Prisma.PrismaPromise<GetPokemonDictionaryAggregateType<T>>

    /**
     * Group by PokemonDictionary.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PokemonDictionaryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PokemonDictionaryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PokemonDictionaryGroupByArgs['orderBy'] }
        : { orderBy?: PokemonDictionaryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PokemonDictionaryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPokemonDictionaryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PokemonDictionary model
   */
  readonly fields: PokemonDictionaryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PokemonDictionary.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PokemonDictionaryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    Pokemon<T extends PokemonDictionary$PokemonArgs<ExtArgs> = {}>(args?: Subset<T, PokemonDictionary$PokemonArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PokemonPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PokemonDictionary model
   */
  interface PokemonDictionaryFieldRefs {
    readonly id: FieldRef<"PokemonDictionary", 'Int'>
    readonly pokemon_name: FieldRef<"PokemonDictionary", 'String'>
    readonly pokemon_type1: FieldRef<"PokemonDictionary", 'String'>
    readonly pokemon_type2: FieldRef<"PokemonDictionary", 'String'>
  }
    

  // Custom InputTypes
  /**
   * PokemonDictionary findUnique
   */
  export type PokemonDictionaryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter, which PokemonDictionary to fetch.
     */
    where: PokemonDictionaryWhereUniqueInput
  }

  /**
   * PokemonDictionary findUniqueOrThrow
   */
  export type PokemonDictionaryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter, which PokemonDictionary to fetch.
     */
    where: PokemonDictionaryWhereUniqueInput
  }

  /**
   * PokemonDictionary findFirst
   */
  export type PokemonDictionaryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter, which PokemonDictionary to fetch.
     */
    where?: PokemonDictionaryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonDictionaries to fetch.
     */
    orderBy?: PokemonDictionaryOrderByWithRelationInput | PokemonDictionaryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonDictionaries.
     */
    cursor?: PokemonDictionaryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonDictionaries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonDictionaries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonDictionaries.
     */
    distinct?: PokemonDictionaryScalarFieldEnum | PokemonDictionaryScalarFieldEnum[]
  }

  /**
   * PokemonDictionary findFirstOrThrow
   */
  export type PokemonDictionaryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter, which PokemonDictionary to fetch.
     */
    where?: PokemonDictionaryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonDictionaries to fetch.
     */
    orderBy?: PokemonDictionaryOrderByWithRelationInput | PokemonDictionaryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PokemonDictionaries.
     */
    cursor?: PokemonDictionaryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonDictionaries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonDictionaries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PokemonDictionaries.
     */
    distinct?: PokemonDictionaryScalarFieldEnum | PokemonDictionaryScalarFieldEnum[]
  }

  /**
   * PokemonDictionary findMany
   */
  export type PokemonDictionaryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter, which PokemonDictionaries to fetch.
     */
    where?: PokemonDictionaryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PokemonDictionaries to fetch.
     */
    orderBy?: PokemonDictionaryOrderByWithRelationInput | PokemonDictionaryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PokemonDictionaries.
     */
    cursor?: PokemonDictionaryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PokemonDictionaries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PokemonDictionaries.
     */
    skip?: number
    distinct?: PokemonDictionaryScalarFieldEnum | PokemonDictionaryScalarFieldEnum[]
  }

  /**
   * PokemonDictionary create
   */
  export type PokemonDictionaryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * The data needed to create a PokemonDictionary.
     */
    data: XOR<PokemonDictionaryCreateInput, PokemonDictionaryUncheckedCreateInput>
  }

  /**
   * PokemonDictionary createMany
   */
  export type PokemonDictionaryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PokemonDictionaries.
     */
    data: PokemonDictionaryCreateManyInput | PokemonDictionaryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonDictionary createManyAndReturn
   */
  export type PokemonDictionaryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * The data used to create many PokemonDictionaries.
     */
    data: PokemonDictionaryCreateManyInput | PokemonDictionaryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PokemonDictionary update
   */
  export type PokemonDictionaryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * The data needed to update a PokemonDictionary.
     */
    data: XOR<PokemonDictionaryUpdateInput, PokemonDictionaryUncheckedUpdateInput>
    /**
     * Choose, which PokemonDictionary to update.
     */
    where: PokemonDictionaryWhereUniqueInput
  }

  /**
   * PokemonDictionary updateMany
   */
  export type PokemonDictionaryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PokemonDictionaries.
     */
    data: XOR<PokemonDictionaryUpdateManyMutationInput, PokemonDictionaryUncheckedUpdateManyInput>
    /**
     * Filter which PokemonDictionaries to update
     */
    where?: PokemonDictionaryWhereInput
    /**
     * Limit how many PokemonDictionaries to update.
     */
    limit?: number
  }

  /**
   * PokemonDictionary updateManyAndReturn
   */
  export type PokemonDictionaryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * The data used to update PokemonDictionaries.
     */
    data: XOR<PokemonDictionaryUpdateManyMutationInput, PokemonDictionaryUncheckedUpdateManyInput>
    /**
     * Filter which PokemonDictionaries to update
     */
    where?: PokemonDictionaryWhereInput
    /**
     * Limit how many PokemonDictionaries to update.
     */
    limit?: number
  }

  /**
   * PokemonDictionary upsert
   */
  export type PokemonDictionaryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * The filter to search for the PokemonDictionary to update in case it exists.
     */
    where: PokemonDictionaryWhereUniqueInput
    /**
     * In case the PokemonDictionary found by the `where` argument doesn't exist, create a new PokemonDictionary with this data.
     */
    create: XOR<PokemonDictionaryCreateInput, PokemonDictionaryUncheckedCreateInput>
    /**
     * In case the PokemonDictionary was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PokemonDictionaryUpdateInput, PokemonDictionaryUncheckedUpdateInput>
  }

  /**
   * PokemonDictionary delete
   */
  export type PokemonDictionaryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
    /**
     * Filter which PokemonDictionary to delete.
     */
    where: PokemonDictionaryWhereUniqueInput
  }

  /**
   * PokemonDictionary deleteMany
   */
  export type PokemonDictionaryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PokemonDictionaries to delete
     */
    where?: PokemonDictionaryWhereInput
    /**
     * Limit how many PokemonDictionaries to delete.
     */
    limit?: number
  }

  /**
   * PokemonDictionary.Pokemon
   */
  export type PokemonDictionary$PokemonArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Pokemon
     */
    select?: PokemonSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Pokemon
     */
    omit?: PokemonOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonInclude<ExtArgs> | null
    where?: PokemonWhereInput
    orderBy?: PokemonOrderByWithRelationInput | PokemonOrderByWithRelationInput[]
    cursor?: PokemonWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PokemonScalarFieldEnum | PokemonScalarFieldEnum[]
  }

  /**
   * PokemonDictionary without action
   */
  export type PokemonDictionaryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PokemonDictionary
     */
    select?: PokemonDictionarySelect<ExtArgs> | null
    /**
     * Omit specific fields from the PokemonDictionary
     */
    omit?: PokemonDictionaryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PokemonDictionaryInclude<ExtArgs> | null
  }


  /**
=======
>>>>>>> main
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const TestScalarFieldEnum: {
    id: 'id',
    title: 'title'
  };

  export type TestScalarFieldEnum = (typeof TestScalarFieldEnum)[keyof typeof TestScalarFieldEnum]


  export const PokemonScalarFieldEnum: {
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

  export type PokemonScalarFieldEnum = (typeof PokemonScalarFieldEnum)[keyof typeof PokemonScalarFieldEnum]


  export const PokemonBattleScalarFieldEnum: {
    battle_id: 'battle_id',
    pokemon_1_id: 'pokemon_1_id',
    pokemon_2_id: 'pokemon_2_id',
    battle_date: 'battle_date',
    winner_pokemon_id: 'winner_pokemon_id',
    battle_duration: 'battle_duration',
    battle_log: 'battle_log'
  };

  export type PokemonBattleScalarFieldEnum = (typeof PokemonBattleScalarFieldEnum)[keyof typeof PokemonBattleScalarFieldEnum]


  export const ArchivedBattlesScalarFieldEnum: {
    battle_id: 'battle_id',
    pokemon_1_id: 'pokemon_1_id',
    pokemon_2_id: 'pokemon_2_id',
    battle_date: 'battle_date',
    archive_date: 'archive_date'
  };

  export type ArchivedBattlesScalarFieldEnum = (typeof ArchivedBattlesScalarFieldEnum)[keyof typeof ArchivedBattlesScalarFieldEnum]


  export const PokemonSkillScalarFieldEnum: {
    pokemon_skill_id: 'pokemon_skill_id',
    skilltype: 'skilltype',
    skilltype_name: 'skilltype_name',
    damage: 'damage'
  };

  export type PokemonSkillScalarFieldEnum = (typeof PokemonSkillScalarFieldEnum)[keyof typeof PokemonSkillScalarFieldEnum]


  export const PokemonTypeScalarFieldEnum: {
    pokemon_type_id: 'pokemon_type_id',
    pokemontype: 'pokemontype',
    pokemontype_descr: 'pokemontype_descr'
  };

  export type PokemonTypeScalarFieldEnum = (typeof PokemonTypeScalarFieldEnum)[keyof typeof PokemonTypeScalarFieldEnum]


  export const PokemonHPSkillScalarFieldEnum: {
    skill_id: 'skill_id',
    skill_name: 'skill_name',
    description: 'description'
  };

  export type PokemonHPSkillScalarFieldEnum = (typeof PokemonHPSkillScalarFieldEnum)[keyof typeof PokemonHPSkillScalarFieldEnum]


  export const PokemonBattleHistScalarFieldEnum: {
    battlehist_id: 'battlehist_id',
    battle_id: 'battle_id',
    pokemon_1_id: 'pokemon_1_id',
    pokemon_2_id: 'pokemon_2_id',
    battle_date: 'battle_date',
    winner_pokemon_id: 'winner_pokemon_id',
    battle_duration: 'battle_duration',
    battle_log: 'battle_log'
  };

  export type PokemonBattleHistScalarFieldEnum = (typeof PokemonBattleHistScalarFieldEnum)[keyof typeof PokemonBattleHistScalarFieldEnum]


<<<<<<< HEAD
  export const PokemonDictionaryScalarFieldEnum: {
    id: 'id',
    pokemon_name: 'pokemon_name',
    pokemon_type1: 'pokemon_type1',
    pokemon_type2: 'pokemon_type2'
  };

  export type PokemonDictionaryScalarFieldEnum = (typeof PokemonDictionaryScalarFieldEnum)[keyof typeof PokemonDictionaryScalarFieldEnum]


=======
>>>>>>> main
  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type TestWhereInput = {
    AND?: TestWhereInput | TestWhereInput[]
    OR?: TestWhereInput[]
    NOT?: TestWhereInput | TestWhereInput[]
    id?: IntFilter<"Test"> | number
    title?: StringFilter<"Test"> | string
  }

  export type TestOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
  }

  export type TestWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TestWhereInput | TestWhereInput[]
    OR?: TestWhereInput[]
    NOT?: TestWhereInput | TestWhereInput[]
    title?: StringFilter<"Test"> | string
  }, "id">

  export type TestOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    _count?: TestCountOrderByAggregateInput
    _avg?: TestAvgOrderByAggregateInput
    _max?: TestMaxOrderByAggregateInput
    _min?: TestMinOrderByAggregateInput
    _sum?: TestSumOrderByAggregateInput
  }

  export type TestScalarWhereWithAggregatesInput = {
    AND?: TestScalarWhereWithAggregatesInput | TestScalarWhereWithAggregatesInput[]
    OR?: TestScalarWhereWithAggregatesInput[]
    NOT?: TestScalarWhereWithAggregatesInput | TestScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Test"> | number
    title?: StringWithAggregatesFilter<"Test"> | string
  }

  export type PokemonWhereInput = {
    AND?: PokemonWhereInput | PokemonWhereInput[]
    OR?: PokemonWhereInput[]
    NOT?: PokemonWhereInput | PokemonWhereInput[]
    pokemon_id?: IntFilter<"Pokemon"> | number
    pokemon_name?: StringFilter<"Pokemon"> | string
    pokemon_type?: StringFilter<"Pokemon"> | string
    level?: IntFilter<"Pokemon"> | number
    hit_points?: IntFilter<"Pokemon"> | number
    max_hit_points?: IntFilter<"Pokemon"> | number
    battles_won?: IntFilter<"Pokemon"> | number
    battles_lost?: IntFilter<"Pokemon"> | number
    image_url?: StringNullableFilter<"Pokemon"> | string | null
    hp_skills?: StringNullableListFilter<"Pokemon">
    skills?: StringNullableListFilter<"Pokemon">
    movesperformed?: StringNullableListFilter<"Pokemon">
<<<<<<< HEAD
    dictionary_id?: IntNullableFilter<"Pokemon"> | number | null
    PokemonBattle1?: PokemonBattleListRelationFilter
    PokemonBattle2?: PokemonBattleListRelationFilter
    WinnerPokemonBattle?: PokemonBattleListRelationFilter
    dictionary?: XOR<PokemonDictionaryNullableScalarRelationFilter, PokemonDictionaryWhereInput> | null
=======
    PokemonBattle1?: PokemonBattleListRelationFilter
    PokemonBattle2?: PokemonBattleListRelationFilter
    WinnerPokemonBattle?: PokemonBattleListRelationFilter
>>>>>>> main
  }

  export type PokemonOrderByWithRelationInput = {
    pokemon_id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
    image_url?: SortOrderInput | SortOrder
    hp_skills?: SortOrder
    skills?: SortOrder
    movesperformed?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrderInput | SortOrder
    PokemonBattle1?: PokemonBattleOrderByRelationAggregateInput
    PokemonBattle2?: PokemonBattleOrderByRelationAggregateInput
    WinnerPokemonBattle?: PokemonBattleOrderByRelationAggregateInput
    dictionary?: PokemonDictionaryOrderByWithRelationInput
=======
    PokemonBattle1?: PokemonBattleOrderByRelationAggregateInput
    PokemonBattle2?: PokemonBattleOrderByRelationAggregateInput
    WinnerPokemonBattle?: PokemonBattleOrderByRelationAggregateInput
>>>>>>> main
  }

  export type PokemonWhereUniqueInput = Prisma.AtLeast<{
    pokemon_id?: number
    AND?: PokemonWhereInput | PokemonWhereInput[]
    OR?: PokemonWhereInput[]
    NOT?: PokemonWhereInput | PokemonWhereInput[]
    pokemon_name?: StringFilter<"Pokemon"> | string
    pokemon_type?: StringFilter<"Pokemon"> | string
    level?: IntFilter<"Pokemon"> | number
    hit_points?: IntFilter<"Pokemon"> | number
    max_hit_points?: IntFilter<"Pokemon"> | number
    battles_won?: IntFilter<"Pokemon"> | number
    battles_lost?: IntFilter<"Pokemon"> | number
    image_url?: StringNullableFilter<"Pokemon"> | string | null
    hp_skills?: StringNullableListFilter<"Pokemon">
    skills?: StringNullableListFilter<"Pokemon">
    movesperformed?: StringNullableListFilter<"Pokemon">
<<<<<<< HEAD
    dictionary_id?: IntNullableFilter<"Pokemon"> | number | null
    PokemonBattle1?: PokemonBattleListRelationFilter
    PokemonBattle2?: PokemonBattleListRelationFilter
    WinnerPokemonBattle?: PokemonBattleListRelationFilter
    dictionary?: XOR<PokemonDictionaryNullableScalarRelationFilter, PokemonDictionaryWhereInput> | null
=======
    PokemonBattle1?: PokemonBattleListRelationFilter
    PokemonBattle2?: PokemonBattleListRelationFilter
    WinnerPokemonBattle?: PokemonBattleListRelationFilter
>>>>>>> main
  }, "pokemon_id">

  export type PokemonOrderByWithAggregationInput = {
    pokemon_id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
    image_url?: SortOrderInput | SortOrder
    hp_skills?: SortOrder
    skills?: SortOrder
    movesperformed?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrderInput | SortOrder
=======
>>>>>>> main
    _count?: PokemonCountOrderByAggregateInput
    _avg?: PokemonAvgOrderByAggregateInput
    _max?: PokemonMaxOrderByAggregateInput
    _min?: PokemonMinOrderByAggregateInput
    _sum?: PokemonSumOrderByAggregateInput
  }

  export type PokemonScalarWhereWithAggregatesInput = {
    AND?: PokemonScalarWhereWithAggregatesInput | PokemonScalarWhereWithAggregatesInput[]
    OR?: PokemonScalarWhereWithAggregatesInput[]
    NOT?: PokemonScalarWhereWithAggregatesInput | PokemonScalarWhereWithAggregatesInput[]
    pokemon_id?: IntWithAggregatesFilter<"Pokemon"> | number
    pokemon_name?: StringWithAggregatesFilter<"Pokemon"> | string
    pokemon_type?: StringWithAggregatesFilter<"Pokemon"> | string
    level?: IntWithAggregatesFilter<"Pokemon"> | number
    hit_points?: IntWithAggregatesFilter<"Pokemon"> | number
    max_hit_points?: IntWithAggregatesFilter<"Pokemon"> | number
    battles_won?: IntWithAggregatesFilter<"Pokemon"> | number
    battles_lost?: IntWithAggregatesFilter<"Pokemon"> | number
    image_url?: StringNullableWithAggregatesFilter<"Pokemon"> | string | null
    hp_skills?: StringNullableListFilter<"Pokemon">
    skills?: StringNullableListFilter<"Pokemon">
    movesperformed?: StringNullableListFilter<"Pokemon">
<<<<<<< HEAD
    dictionary_id?: IntNullableWithAggregatesFilter<"Pokemon"> | number | null
=======
>>>>>>> main
  }

  export type PokemonBattleWhereInput = {
    AND?: PokemonBattleWhereInput | PokemonBattleWhereInput[]
    OR?: PokemonBattleWhereInput[]
    NOT?: PokemonBattleWhereInput | PokemonBattleWhereInput[]
    battle_id?: IntFilter<"PokemonBattle"> | number
    pokemon_1_id?: IntFilter<"PokemonBattle"> | number
    pokemon_2_id?: IntFilter<"PokemonBattle"> | number
    battle_date?: DateTimeFilter<"PokemonBattle"> | Date | string
    winner_pokemon_id?: IntNullableFilter<"PokemonBattle"> | number | null
    battle_duration?: StringNullableFilter<"PokemonBattle"> | string | null
    battle_log?: JsonNullableFilter<"PokemonBattle">
    Pokemon1?: XOR<PokemonScalarRelationFilter, PokemonWhereInput>
    Pokemon2?: XOR<PokemonScalarRelationFilter, PokemonWhereInput>
    WinnerPokemon?: XOR<PokemonNullableScalarRelationFilter, PokemonWhereInput> | null
  }

  export type PokemonBattleOrderByWithRelationInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrderInput | SortOrder
    battle_duration?: SortOrderInput | SortOrder
    battle_log?: SortOrderInput | SortOrder
    Pokemon1?: PokemonOrderByWithRelationInput
    Pokemon2?: PokemonOrderByWithRelationInput
    WinnerPokemon?: PokemonOrderByWithRelationInput
  }

  export type PokemonBattleWhereUniqueInput = Prisma.AtLeast<{
    battle_id?: number
    AND?: PokemonBattleWhereInput | PokemonBattleWhereInput[]
    OR?: PokemonBattleWhereInput[]
    NOT?: PokemonBattleWhereInput | PokemonBattleWhereInput[]
    pokemon_1_id?: IntFilter<"PokemonBattle"> | number
    pokemon_2_id?: IntFilter<"PokemonBattle"> | number
    battle_date?: DateTimeFilter<"PokemonBattle"> | Date | string
    winner_pokemon_id?: IntNullableFilter<"PokemonBattle"> | number | null
    battle_duration?: StringNullableFilter<"PokemonBattle"> | string | null
    battle_log?: JsonNullableFilter<"PokemonBattle">
    Pokemon1?: XOR<PokemonScalarRelationFilter, PokemonWhereInput>
    Pokemon2?: XOR<PokemonScalarRelationFilter, PokemonWhereInput>
    WinnerPokemon?: XOR<PokemonNullableScalarRelationFilter, PokemonWhereInput> | null
  }, "battle_id">

  export type PokemonBattleOrderByWithAggregationInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrderInput | SortOrder
    battle_duration?: SortOrderInput | SortOrder
    battle_log?: SortOrderInput | SortOrder
    _count?: PokemonBattleCountOrderByAggregateInput
    _avg?: PokemonBattleAvgOrderByAggregateInput
    _max?: PokemonBattleMaxOrderByAggregateInput
    _min?: PokemonBattleMinOrderByAggregateInput
    _sum?: PokemonBattleSumOrderByAggregateInput
  }

  export type PokemonBattleScalarWhereWithAggregatesInput = {
    AND?: PokemonBattleScalarWhereWithAggregatesInput | PokemonBattleScalarWhereWithAggregatesInput[]
    OR?: PokemonBattleScalarWhereWithAggregatesInput[]
    NOT?: PokemonBattleScalarWhereWithAggregatesInput | PokemonBattleScalarWhereWithAggregatesInput[]
    battle_id?: IntWithAggregatesFilter<"PokemonBattle"> | number
    pokemon_1_id?: IntWithAggregatesFilter<"PokemonBattle"> | number
    pokemon_2_id?: IntWithAggregatesFilter<"PokemonBattle"> | number
    battle_date?: DateTimeWithAggregatesFilter<"PokemonBattle"> | Date | string
    winner_pokemon_id?: IntNullableWithAggregatesFilter<"PokemonBattle"> | number | null
    battle_duration?: StringNullableWithAggregatesFilter<"PokemonBattle"> | string | null
    battle_log?: JsonNullableWithAggregatesFilter<"PokemonBattle">
  }

  export type ArchivedBattlesWhereInput = {
    AND?: ArchivedBattlesWhereInput | ArchivedBattlesWhereInput[]
    OR?: ArchivedBattlesWhereInput[]
    NOT?: ArchivedBattlesWhereInput | ArchivedBattlesWhereInput[]
    battle_id?: IntFilter<"ArchivedBattles"> | number
    pokemon_1_id?: IntNullableFilter<"ArchivedBattles"> | number | null
    pokemon_2_id?: IntNullableFilter<"ArchivedBattles"> | number | null
    battle_date?: DateTimeFilter<"ArchivedBattles"> | Date | string
    archive_date?: DateTimeFilter<"ArchivedBattles"> | Date | string
  }

  export type ArchivedBattlesOrderByWithRelationInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrderInput | SortOrder
    pokemon_2_id?: SortOrderInput | SortOrder
    battle_date?: SortOrder
    archive_date?: SortOrder
  }

  export type ArchivedBattlesWhereUniqueInput = Prisma.AtLeast<{
    battle_id?: number
    AND?: ArchivedBattlesWhereInput | ArchivedBattlesWhereInput[]
    OR?: ArchivedBattlesWhereInput[]
    NOT?: ArchivedBattlesWhereInput | ArchivedBattlesWhereInput[]
    pokemon_1_id?: IntNullableFilter<"ArchivedBattles"> | number | null
    pokemon_2_id?: IntNullableFilter<"ArchivedBattles"> | number | null
    battle_date?: DateTimeFilter<"ArchivedBattles"> | Date | string
    archive_date?: DateTimeFilter<"ArchivedBattles"> | Date | string
  }, "battle_id">

  export type ArchivedBattlesOrderByWithAggregationInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrderInput | SortOrder
    pokemon_2_id?: SortOrderInput | SortOrder
    battle_date?: SortOrder
    archive_date?: SortOrder
    _count?: ArchivedBattlesCountOrderByAggregateInput
    _avg?: ArchivedBattlesAvgOrderByAggregateInput
    _max?: ArchivedBattlesMaxOrderByAggregateInput
    _min?: ArchivedBattlesMinOrderByAggregateInput
    _sum?: ArchivedBattlesSumOrderByAggregateInput
  }

  export type ArchivedBattlesScalarWhereWithAggregatesInput = {
    AND?: ArchivedBattlesScalarWhereWithAggregatesInput | ArchivedBattlesScalarWhereWithAggregatesInput[]
    OR?: ArchivedBattlesScalarWhereWithAggregatesInput[]
    NOT?: ArchivedBattlesScalarWhereWithAggregatesInput | ArchivedBattlesScalarWhereWithAggregatesInput[]
    battle_id?: IntWithAggregatesFilter<"ArchivedBattles"> | number
    pokemon_1_id?: IntNullableWithAggregatesFilter<"ArchivedBattles"> | number | null
    pokemon_2_id?: IntNullableWithAggregatesFilter<"ArchivedBattles"> | number | null
    battle_date?: DateTimeWithAggregatesFilter<"ArchivedBattles"> | Date | string
    archive_date?: DateTimeWithAggregatesFilter<"ArchivedBattles"> | Date | string
  }

  export type PokemonSkillWhereInput = {
    AND?: PokemonSkillWhereInput | PokemonSkillWhereInput[]
    OR?: PokemonSkillWhereInput[]
    NOT?: PokemonSkillWhereInput | PokemonSkillWhereInput[]
    pokemon_skill_id?: IntFilter<"PokemonSkill"> | number
    skilltype?: StringFilter<"PokemonSkill"> | string
    skilltype_name?: StringFilter<"PokemonSkill"> | string
    damage?: IntFilter<"PokemonSkill"> | number
  }

  export type PokemonSkillOrderByWithRelationInput = {
    pokemon_skill_id?: SortOrder
    skilltype?: SortOrder
    skilltype_name?: SortOrder
    damage?: SortOrder
  }

  export type PokemonSkillWhereUniqueInput = Prisma.AtLeast<{
    pokemon_skill_id?: number
    AND?: PokemonSkillWhereInput | PokemonSkillWhereInput[]
    OR?: PokemonSkillWhereInput[]
    NOT?: PokemonSkillWhereInput | PokemonSkillWhereInput[]
    skilltype?: StringFilter<"PokemonSkill"> | string
    skilltype_name?: StringFilter<"PokemonSkill"> | string
    damage?: IntFilter<"PokemonSkill"> | number
  }, "pokemon_skill_id">

  export type PokemonSkillOrderByWithAggregationInput = {
    pokemon_skill_id?: SortOrder
    skilltype?: SortOrder
    skilltype_name?: SortOrder
    damage?: SortOrder
    _count?: PokemonSkillCountOrderByAggregateInput
    _avg?: PokemonSkillAvgOrderByAggregateInput
    _max?: PokemonSkillMaxOrderByAggregateInput
    _min?: PokemonSkillMinOrderByAggregateInput
    _sum?: PokemonSkillSumOrderByAggregateInput
  }

  export type PokemonSkillScalarWhereWithAggregatesInput = {
    AND?: PokemonSkillScalarWhereWithAggregatesInput | PokemonSkillScalarWhereWithAggregatesInput[]
    OR?: PokemonSkillScalarWhereWithAggregatesInput[]
    NOT?: PokemonSkillScalarWhereWithAggregatesInput | PokemonSkillScalarWhereWithAggregatesInput[]
    pokemon_skill_id?: IntWithAggregatesFilter<"PokemonSkill"> | number
    skilltype?: StringWithAggregatesFilter<"PokemonSkill"> | string
    skilltype_name?: StringWithAggregatesFilter<"PokemonSkill"> | string
    damage?: IntWithAggregatesFilter<"PokemonSkill"> | number
  }

  export type PokemonTypeWhereInput = {
    AND?: PokemonTypeWhereInput | PokemonTypeWhereInput[]
    OR?: PokemonTypeWhereInput[]
    NOT?: PokemonTypeWhereInput | PokemonTypeWhereInput[]
    pokemon_type_id?: IntFilter<"PokemonType"> | number
    pokemontype?: StringFilter<"PokemonType"> | string
    pokemontype_descr?: StringFilter<"PokemonType"> | string
  }

  export type PokemonTypeOrderByWithRelationInput = {
    pokemon_type_id?: SortOrder
    pokemontype?: SortOrder
    pokemontype_descr?: SortOrder
  }

  export type PokemonTypeWhereUniqueInput = Prisma.AtLeast<{
    pokemon_type_id?: number
    pokemontype?: string
    AND?: PokemonTypeWhereInput | PokemonTypeWhereInput[]
    OR?: PokemonTypeWhereInput[]
    NOT?: PokemonTypeWhereInput | PokemonTypeWhereInput[]
    pokemontype_descr?: StringFilter<"PokemonType"> | string
  }, "pokemon_type_id" | "pokemontype">

  export type PokemonTypeOrderByWithAggregationInput = {
    pokemon_type_id?: SortOrder
    pokemontype?: SortOrder
    pokemontype_descr?: SortOrder
    _count?: PokemonTypeCountOrderByAggregateInput
    _avg?: PokemonTypeAvgOrderByAggregateInput
    _max?: PokemonTypeMaxOrderByAggregateInput
    _min?: PokemonTypeMinOrderByAggregateInput
    _sum?: PokemonTypeSumOrderByAggregateInput
  }

  export type PokemonTypeScalarWhereWithAggregatesInput = {
    AND?: PokemonTypeScalarWhereWithAggregatesInput | PokemonTypeScalarWhereWithAggregatesInput[]
    OR?: PokemonTypeScalarWhereWithAggregatesInput[]
    NOT?: PokemonTypeScalarWhereWithAggregatesInput | PokemonTypeScalarWhereWithAggregatesInput[]
    pokemon_type_id?: IntWithAggregatesFilter<"PokemonType"> | number
    pokemontype?: StringWithAggregatesFilter<"PokemonType"> | string
    pokemontype_descr?: StringWithAggregatesFilter<"PokemonType"> | string
  }

  export type PokemonHPSkillWhereInput = {
    AND?: PokemonHPSkillWhereInput | PokemonHPSkillWhereInput[]
    OR?: PokemonHPSkillWhereInput[]
    NOT?: PokemonHPSkillWhereInput | PokemonHPSkillWhereInput[]
    skill_id?: IntFilter<"PokemonHPSkill"> | number
    skill_name?: StringFilter<"PokemonHPSkill"> | string
    description?: StringFilter<"PokemonHPSkill"> | string
  }

  export type PokemonHPSkillOrderByWithRelationInput = {
    skill_id?: SortOrder
    skill_name?: SortOrder
    description?: SortOrder
  }

  export type PokemonHPSkillWhereUniqueInput = Prisma.AtLeast<{
    skill_id?: number
    skill_name?: string
    AND?: PokemonHPSkillWhereInput | PokemonHPSkillWhereInput[]
    OR?: PokemonHPSkillWhereInput[]
    NOT?: PokemonHPSkillWhereInput | PokemonHPSkillWhereInput[]
    description?: StringFilter<"PokemonHPSkill"> | string
  }, "skill_id" | "skill_name">

  export type PokemonHPSkillOrderByWithAggregationInput = {
    skill_id?: SortOrder
    skill_name?: SortOrder
    description?: SortOrder
    _count?: PokemonHPSkillCountOrderByAggregateInput
    _avg?: PokemonHPSkillAvgOrderByAggregateInput
    _max?: PokemonHPSkillMaxOrderByAggregateInput
    _min?: PokemonHPSkillMinOrderByAggregateInput
    _sum?: PokemonHPSkillSumOrderByAggregateInput
  }

  export type PokemonHPSkillScalarWhereWithAggregatesInput = {
    AND?: PokemonHPSkillScalarWhereWithAggregatesInput | PokemonHPSkillScalarWhereWithAggregatesInput[]
    OR?: PokemonHPSkillScalarWhereWithAggregatesInput[]
    NOT?: PokemonHPSkillScalarWhereWithAggregatesInput | PokemonHPSkillScalarWhereWithAggregatesInput[]
    skill_id?: IntWithAggregatesFilter<"PokemonHPSkill"> | number
    skill_name?: StringWithAggregatesFilter<"PokemonHPSkill"> | string
    description?: StringWithAggregatesFilter<"PokemonHPSkill"> | string
  }

  export type PokemonBattleHistWhereInput = {
    AND?: PokemonBattleHistWhereInput | PokemonBattleHistWhereInput[]
    OR?: PokemonBattleHistWhereInput[]
    NOT?: PokemonBattleHistWhereInput | PokemonBattleHistWhereInput[]
    battlehist_id?: IntFilter<"PokemonBattleHist"> | number
    battle_id?: IntFilter<"PokemonBattleHist"> | number
    pokemon_1_id?: IntFilter<"PokemonBattleHist"> | number
    pokemon_2_id?: IntFilter<"PokemonBattleHist"> | number
    battle_date?: DateTimeFilter<"PokemonBattleHist"> | Date | string
    winner_pokemon_id?: IntFilter<"PokemonBattleHist"> | number
    battle_duration?: StringFilter<"PokemonBattleHist"> | string
    battle_log?: JsonFilter<"PokemonBattleHist">
  }

  export type PokemonBattleHistOrderByWithRelationInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
    battle_log?: SortOrder
  }

  export type PokemonBattleHistWhereUniqueInput = Prisma.AtLeast<{
    battlehist_id?: number
    AND?: PokemonBattleHistWhereInput | PokemonBattleHistWhereInput[]
    OR?: PokemonBattleHistWhereInput[]
    NOT?: PokemonBattleHistWhereInput | PokemonBattleHistWhereInput[]
    battle_id?: IntFilter<"PokemonBattleHist"> | number
    pokemon_1_id?: IntFilter<"PokemonBattleHist"> | number
    pokemon_2_id?: IntFilter<"PokemonBattleHist"> | number
    battle_date?: DateTimeFilter<"PokemonBattleHist"> | Date | string
    winner_pokemon_id?: IntFilter<"PokemonBattleHist"> | number
    battle_duration?: StringFilter<"PokemonBattleHist"> | string
    battle_log?: JsonFilter<"PokemonBattleHist">
  }, "battlehist_id">

  export type PokemonBattleHistOrderByWithAggregationInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
    battle_log?: SortOrder
    _count?: PokemonBattleHistCountOrderByAggregateInput
    _avg?: PokemonBattleHistAvgOrderByAggregateInput
    _max?: PokemonBattleHistMaxOrderByAggregateInput
    _min?: PokemonBattleHistMinOrderByAggregateInput
    _sum?: PokemonBattleHistSumOrderByAggregateInput
  }

  export type PokemonBattleHistScalarWhereWithAggregatesInput = {
    AND?: PokemonBattleHistScalarWhereWithAggregatesInput | PokemonBattleHistScalarWhereWithAggregatesInput[]
    OR?: PokemonBattleHistScalarWhereWithAggregatesInput[]
    NOT?: PokemonBattleHistScalarWhereWithAggregatesInput | PokemonBattleHistScalarWhereWithAggregatesInput[]
    battlehist_id?: IntWithAggregatesFilter<"PokemonBattleHist"> | number
    battle_id?: IntWithAggregatesFilter<"PokemonBattleHist"> | number
    pokemon_1_id?: IntWithAggregatesFilter<"PokemonBattleHist"> | number
    pokemon_2_id?: IntWithAggregatesFilter<"PokemonBattleHist"> | number
    battle_date?: DateTimeWithAggregatesFilter<"PokemonBattleHist"> | Date | string
    winner_pokemon_id?: IntWithAggregatesFilter<"PokemonBattleHist"> | number
    battle_duration?: StringWithAggregatesFilter<"PokemonBattleHist"> | string
    battle_log?: JsonWithAggregatesFilter<"PokemonBattleHist">
  }

<<<<<<< HEAD
  export type PokemonDictionaryWhereInput = {
    AND?: PokemonDictionaryWhereInput | PokemonDictionaryWhereInput[]
    OR?: PokemonDictionaryWhereInput[]
    NOT?: PokemonDictionaryWhereInput | PokemonDictionaryWhereInput[]
    id?: IntFilter<"PokemonDictionary"> | number
    pokemon_name?: StringFilter<"PokemonDictionary"> | string
    pokemon_type1?: StringNullableFilter<"PokemonDictionary"> | string | null
    pokemon_type2?: StringNullableFilter<"PokemonDictionary"> | string | null
    Pokemon?: PokemonListRelationFilter
  }

  export type PokemonDictionaryOrderByWithRelationInput = {
    id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type1?: SortOrderInput | SortOrder
    pokemon_type2?: SortOrderInput | SortOrder
    Pokemon?: PokemonOrderByRelationAggregateInput
  }

  export type PokemonDictionaryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PokemonDictionaryWhereInput | PokemonDictionaryWhereInput[]
    OR?: PokemonDictionaryWhereInput[]
    NOT?: PokemonDictionaryWhereInput | PokemonDictionaryWhereInput[]
    pokemon_name?: StringFilter<"PokemonDictionary"> | string
    pokemon_type1?: StringNullableFilter<"PokemonDictionary"> | string | null
    pokemon_type2?: StringNullableFilter<"PokemonDictionary"> | string | null
    Pokemon?: PokemonListRelationFilter
  }, "id">

  export type PokemonDictionaryOrderByWithAggregationInput = {
    id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type1?: SortOrderInput | SortOrder
    pokemon_type2?: SortOrderInput | SortOrder
    _count?: PokemonDictionaryCountOrderByAggregateInput
    _avg?: PokemonDictionaryAvgOrderByAggregateInput
    _max?: PokemonDictionaryMaxOrderByAggregateInput
    _min?: PokemonDictionaryMinOrderByAggregateInput
    _sum?: PokemonDictionarySumOrderByAggregateInput
  }

  export type PokemonDictionaryScalarWhereWithAggregatesInput = {
    AND?: PokemonDictionaryScalarWhereWithAggregatesInput | PokemonDictionaryScalarWhereWithAggregatesInput[]
    OR?: PokemonDictionaryScalarWhereWithAggregatesInput[]
    NOT?: PokemonDictionaryScalarWhereWithAggregatesInput | PokemonDictionaryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PokemonDictionary"> | number
    pokemon_name?: StringWithAggregatesFilter<"PokemonDictionary"> | string
    pokemon_type1?: StringNullableWithAggregatesFilter<"PokemonDictionary"> | string | null
    pokemon_type2?: StringNullableWithAggregatesFilter<"PokemonDictionary"> | string | null
  }

=======
>>>>>>> main
  export type TestCreateInput = {
    title: string
  }

  export type TestUncheckedCreateInput = {
    id?: number
    title: string
  }

  export type TestUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
  }

  export type TestUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
  }

  export type TestCreateManyInput = {
    id?: number
    title: string
  }

  export type TestUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
  }

  export type TestUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonCreateInput = {
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleCreateNestedManyWithoutWinnerPokemonInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryCreateNestedOneWithoutPokemonInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedCreateInput = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleUncheckedCreateNestedManyWithoutWinnerPokemonInput
  }

  export type PokemonUpdateInput = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUpdateManyWithoutWinnerPokemonNestedInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryUpdateOneWithoutPokemonNestedInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedUpdateInput = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: NullableIntFieldUpdateOperationsInput | number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUncheckedUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonNestedInput
  }

  export type PokemonCreateManyInput = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: number | null
=======
>>>>>>> main
  }

  export type PokemonUpdateManyMutationInput = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
  }

  export type PokemonUncheckedUpdateManyInput = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: NullableIntFieldUpdateOperationsInput | number | null
=======
>>>>>>> main
  }

  export type PokemonBattleCreateInput = {
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1: PokemonCreateNestedOneWithoutPokemonBattle1Input
    Pokemon2: PokemonCreateNestedOneWithoutPokemonBattle2Input
    WinnerPokemon?: PokemonCreateNestedOneWithoutWinnerPokemonBattleInput
  }

  export type PokemonBattleUncheckedCreateInput = {
    battle_id?: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUpdateInput = {
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1?: PokemonUpdateOneRequiredWithoutPokemonBattle1NestedInput
    Pokemon2?: PokemonUpdateOneRequiredWithoutPokemonBattle2NestedInput
    WinnerPokemon?: PokemonUpdateOneWithoutWinnerPokemonBattleNestedInput
  }

  export type PokemonBattleUncheckedUpdateInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateManyInput = {
    battle_id?: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUpdateManyMutationInput = {
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUncheckedUpdateManyInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type ArchivedBattlesCreateInput = {
    battle_id: number
    pokemon_1_id?: number | null
    pokemon_2_id?: number | null
    battle_date: Date | string
    archive_date?: Date | string
  }

  export type ArchivedBattlesUncheckedCreateInput = {
    battle_id: number
    pokemon_1_id?: number | null
    pokemon_2_id?: number | null
    battle_date: Date | string
    archive_date?: Date | string
  }

  export type ArchivedBattlesUpdateInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: NullableIntFieldUpdateOperationsInput | number | null
    pokemon_2_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedBattlesUncheckedUpdateInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: NullableIntFieldUpdateOperationsInput | number | null
    pokemon_2_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedBattlesCreateManyInput = {
    battle_id: number
    pokemon_1_id?: number | null
    pokemon_2_id?: number | null
    battle_date: Date | string
    archive_date?: Date | string
  }

  export type ArchivedBattlesUpdateManyMutationInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: NullableIntFieldUpdateOperationsInput | number | null
    pokemon_2_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ArchivedBattlesUncheckedUpdateManyInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: NullableIntFieldUpdateOperationsInput | number | null
    pokemon_2_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    archive_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PokemonSkillCreateInput = {
    skilltype: string
    skilltype_name: string
    damage: number
  }

  export type PokemonSkillUncheckedCreateInput = {
    pokemon_skill_id?: number
    skilltype: string
    skilltype_name: string
    damage: number
  }

  export type PokemonSkillUpdateInput = {
    skilltype?: StringFieldUpdateOperationsInput | string
    skilltype_name?: StringFieldUpdateOperationsInput | string
    damage?: IntFieldUpdateOperationsInput | number
  }

  export type PokemonSkillUncheckedUpdateInput = {
    pokemon_skill_id?: IntFieldUpdateOperationsInput | number
    skilltype?: StringFieldUpdateOperationsInput | string
    skilltype_name?: StringFieldUpdateOperationsInput | string
    damage?: IntFieldUpdateOperationsInput | number
  }

  export type PokemonSkillCreateManyInput = {
    pokemon_skill_id?: number
    skilltype: string
    skilltype_name: string
    damage: number
  }

  export type PokemonSkillUpdateManyMutationInput = {
    skilltype?: StringFieldUpdateOperationsInput | string
    skilltype_name?: StringFieldUpdateOperationsInput | string
    damage?: IntFieldUpdateOperationsInput | number
  }

  export type PokemonSkillUncheckedUpdateManyInput = {
    pokemon_skill_id?: IntFieldUpdateOperationsInput | number
    skilltype?: StringFieldUpdateOperationsInput | string
    skilltype_name?: StringFieldUpdateOperationsInput | string
    damage?: IntFieldUpdateOperationsInput | number
  }

  export type PokemonTypeCreateInput = {
    pokemontype: string
    pokemontype_descr: string
  }

  export type PokemonTypeUncheckedCreateInput = {
    pokemon_type_id?: number
    pokemontype: string
    pokemontype_descr: string
  }

  export type PokemonTypeUpdateInput = {
    pokemontype?: StringFieldUpdateOperationsInput | string
    pokemontype_descr?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonTypeUncheckedUpdateInput = {
    pokemon_type_id?: IntFieldUpdateOperationsInput | number
    pokemontype?: StringFieldUpdateOperationsInput | string
    pokemontype_descr?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonTypeCreateManyInput = {
    pokemon_type_id?: number
    pokemontype: string
    pokemontype_descr: string
  }

  export type PokemonTypeUpdateManyMutationInput = {
    pokemontype?: StringFieldUpdateOperationsInput | string
    pokemontype_descr?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonTypeUncheckedUpdateManyInput = {
    pokemon_type_id?: IntFieldUpdateOperationsInput | number
    pokemontype?: StringFieldUpdateOperationsInput | string
    pokemontype_descr?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonHPSkillCreateInput = {
    skill_name: string
    description: string
  }

  export type PokemonHPSkillUncheckedCreateInput = {
    skill_id?: number
    skill_name: string
    description: string
  }

  export type PokemonHPSkillUpdateInput = {
    skill_name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonHPSkillUncheckedUpdateInput = {
    skill_id?: IntFieldUpdateOperationsInput | number
    skill_name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonHPSkillCreateManyInput = {
    skill_id?: number
    skill_name: string
    description: string
  }

  export type PokemonHPSkillUpdateManyMutationInput = {
    skill_name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonHPSkillUncheckedUpdateManyInput = {
    skill_id?: IntFieldUpdateOperationsInput | number
    skill_name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type PokemonBattleHistCreateInput = {
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: Date | string
    winner_pokemon_id: number
    battle_duration: string
    battle_log: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistUncheckedCreateInput = {
    battlehist_id?: number
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: Date | string
    winner_pokemon_id: number
    battle_duration: string
    battle_log: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistUpdateInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: IntFieldUpdateOperationsInput | number
    battle_duration?: StringFieldUpdateOperationsInput | string
    battle_log?: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistUncheckedUpdateInput = {
    battlehist_id?: IntFieldUpdateOperationsInput | number
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: IntFieldUpdateOperationsInput | number
    battle_duration?: StringFieldUpdateOperationsInput | string
    battle_log?: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistCreateManyInput = {
    battlehist_id?: number
    battle_id: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date: Date | string
    winner_pokemon_id: number
    battle_duration: string
    battle_log: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistUpdateManyMutationInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: IntFieldUpdateOperationsInput | number
    battle_duration?: StringFieldUpdateOperationsInput | string
    battle_log?: JsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleHistUncheckedUpdateManyInput = {
    battlehist_id?: IntFieldUpdateOperationsInput | number
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: IntFieldUpdateOperationsInput | number
    battle_duration?: StringFieldUpdateOperationsInput | string
    battle_log?: JsonNullValueInput | InputJsonValue
  }

<<<<<<< HEAD
  export type PokemonDictionaryCreateInput = {
    id: number
    pokemon_name: string
    pokemon_type1?: string | null
    pokemon_type2?: string | null
    Pokemon?: PokemonCreateNestedManyWithoutDictionaryInput
  }

  export type PokemonDictionaryUncheckedCreateInput = {
    id: number
    pokemon_name: string
    pokemon_type1?: string | null
    pokemon_type2?: string | null
    Pokemon?: PokemonUncheckedCreateNestedManyWithoutDictionaryInput
  }

  export type PokemonDictionaryUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
    Pokemon?: PokemonUpdateManyWithoutDictionaryNestedInput
  }

  export type PokemonDictionaryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
    Pokemon?: PokemonUncheckedUpdateManyWithoutDictionaryNestedInput
  }

  export type PokemonDictionaryCreateManyInput = {
    id: number
    pokemon_name: string
    pokemon_type1?: string | null
    pokemon_type2?: string | null
  }

  export type PokemonDictionaryUpdateManyMutationInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PokemonDictionaryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
  }

=======
>>>>>>> main
  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type TestCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
  }

  export type TestAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TestMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
  }

  export type TestMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
  }

  export type TestSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

<<<<<<< HEAD
  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

=======
>>>>>>> main
  export type PokemonBattleListRelationFilter = {
    every?: PokemonBattleWhereInput
    some?: PokemonBattleWhereInput
    none?: PokemonBattleWhereInput
  }

<<<<<<< HEAD
  export type PokemonDictionaryNullableScalarRelationFilter = {
    is?: PokemonDictionaryWhereInput | null
    isNot?: PokemonDictionaryWhereInput | null
  }

=======
>>>>>>> main
  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PokemonBattleOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PokemonCountOrderByAggregateInput = {
    pokemon_id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
    image_url?: SortOrder
    hp_skills?: SortOrder
    skills?: SortOrder
    movesperformed?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrder
=======
>>>>>>> main
  }

  export type PokemonAvgOrderByAggregateInput = {
    pokemon_id?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrder
=======
>>>>>>> main
  }

  export type PokemonMaxOrderByAggregateInput = {
    pokemon_id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
    image_url?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrder
=======
>>>>>>> main
  }

  export type PokemonMinOrderByAggregateInput = {
    pokemon_id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
    image_url?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrder
=======
>>>>>>> main
  }

  export type PokemonSumOrderByAggregateInput = {
    pokemon_id?: SortOrder
    level?: SortOrder
    hit_points?: SortOrder
    max_hit_points?: SortOrder
    battles_won?: SortOrder
    battles_lost?: SortOrder
<<<<<<< HEAD
    dictionary_id?: SortOrder
=======
>>>>>>> main
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

<<<<<<< HEAD
  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

=======
>>>>>>> main
  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }
<<<<<<< HEAD
=======

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
>>>>>>> main
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type PokemonScalarRelationFilter = {
    is?: PokemonWhereInput
    isNot?: PokemonWhereInput
  }

  export type PokemonNullableScalarRelationFilter = {
    is?: PokemonWhereInput | null
    isNot?: PokemonWhereInput | null
  }

  export type PokemonBattleCountOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
    battle_log?: SortOrder
  }

  export type PokemonBattleAvgOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    winner_pokemon_id?: SortOrder
  }

  export type PokemonBattleMaxOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
  }

  export type PokemonBattleMinOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
  }

  export type PokemonBattleSumOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    winner_pokemon_id?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
<<<<<<< HEAD
=======

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }
>>>>>>> main
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type ArchivedBattlesCountOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    archive_date?: SortOrder
  }

  export type ArchivedBattlesAvgOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
  }

  export type ArchivedBattlesMaxOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    archive_date?: SortOrder
  }

  export type ArchivedBattlesMinOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    archive_date?: SortOrder
  }

  export type ArchivedBattlesSumOrderByAggregateInput = {
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
  }

  export type PokemonSkillCountOrderByAggregateInput = {
    pokemon_skill_id?: SortOrder
    skilltype?: SortOrder
    skilltype_name?: SortOrder
    damage?: SortOrder
  }

  export type PokemonSkillAvgOrderByAggregateInput = {
    pokemon_skill_id?: SortOrder
    damage?: SortOrder
  }

  export type PokemonSkillMaxOrderByAggregateInput = {
    pokemon_skill_id?: SortOrder
    skilltype?: SortOrder
    skilltype_name?: SortOrder
    damage?: SortOrder
  }

  export type PokemonSkillMinOrderByAggregateInput = {
    pokemon_skill_id?: SortOrder
    skilltype?: SortOrder
    skilltype_name?: SortOrder
    damage?: SortOrder
  }

  export type PokemonSkillSumOrderByAggregateInput = {
    pokemon_skill_id?: SortOrder
    damage?: SortOrder
  }

  export type PokemonTypeCountOrderByAggregateInput = {
    pokemon_type_id?: SortOrder
    pokemontype?: SortOrder
    pokemontype_descr?: SortOrder
  }

  export type PokemonTypeAvgOrderByAggregateInput = {
    pokemon_type_id?: SortOrder
  }

  export type PokemonTypeMaxOrderByAggregateInput = {
    pokemon_type_id?: SortOrder
    pokemontype?: SortOrder
    pokemontype_descr?: SortOrder
  }

  export type PokemonTypeMinOrderByAggregateInput = {
    pokemon_type_id?: SortOrder
    pokemontype?: SortOrder
    pokemontype_descr?: SortOrder
  }

  export type PokemonTypeSumOrderByAggregateInput = {
    pokemon_type_id?: SortOrder
  }

  export type PokemonHPSkillCountOrderByAggregateInput = {
    skill_id?: SortOrder
    skill_name?: SortOrder
    description?: SortOrder
  }

  export type PokemonHPSkillAvgOrderByAggregateInput = {
    skill_id?: SortOrder
  }

  export type PokemonHPSkillMaxOrderByAggregateInput = {
    skill_id?: SortOrder
    skill_name?: SortOrder
    description?: SortOrder
  }

  export type PokemonHPSkillMinOrderByAggregateInput = {
    skill_id?: SortOrder
    skill_name?: SortOrder
    description?: SortOrder
  }

  export type PokemonHPSkillSumOrderByAggregateInput = {
    skill_id?: SortOrder
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type PokemonBattleHistCountOrderByAggregateInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
    battle_log?: SortOrder
  }

  export type PokemonBattleHistAvgOrderByAggregateInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    winner_pokemon_id?: SortOrder
  }

  export type PokemonBattleHistMaxOrderByAggregateInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
  }

  export type PokemonBattleHistMinOrderByAggregateInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    battle_date?: SortOrder
    winner_pokemon_id?: SortOrder
    battle_duration?: SortOrder
  }

  export type PokemonBattleHistSumOrderByAggregateInput = {
    battlehist_id?: SortOrder
    battle_id?: SortOrder
    pokemon_1_id?: SortOrder
    pokemon_2_id?: SortOrder
    winner_pokemon_id?: SortOrder
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

<<<<<<< HEAD
  export type PokemonListRelationFilter = {
    every?: PokemonWhereInput
    some?: PokemonWhereInput
    none?: PokemonWhereInput
  }

  export type PokemonOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PokemonDictionaryCountOrderByAggregateInput = {
    id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type1?: SortOrder
    pokemon_type2?: SortOrder
  }

  export type PokemonDictionaryAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PokemonDictionaryMaxOrderByAggregateInput = {
    id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type1?: SortOrder
    pokemon_type2?: SortOrder
  }

  export type PokemonDictionaryMinOrderByAggregateInput = {
    id?: SortOrder
    pokemon_name?: SortOrder
    pokemon_type1?: SortOrder
    pokemon_type2?: SortOrder
  }

  export type PokemonDictionarySumOrderByAggregateInput = {
    id?: SortOrder
  }

=======
>>>>>>> main
  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PokemonCreatehp_skillsInput = {
    set: string[]
  }

  export type PokemonCreateskillsInput = {
    set: string[]
  }

  export type PokemonCreatemovesperformedInput = {
    set: string[]
  }

  export type PokemonBattleCreateNestedManyWithoutPokemon1Input = {
    create?: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input> | PokemonBattleCreateWithoutPokemon1Input[] | PokemonBattleUncheckedCreateWithoutPokemon1Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon1Input | PokemonBattleCreateOrConnectWithoutPokemon1Input[]
    createMany?: PokemonBattleCreateManyPokemon1InputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

  export type PokemonBattleCreateNestedManyWithoutPokemon2Input = {
    create?: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input> | PokemonBattleCreateWithoutPokemon2Input[] | PokemonBattleUncheckedCreateWithoutPokemon2Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon2Input | PokemonBattleCreateOrConnectWithoutPokemon2Input[]
    createMany?: PokemonBattleCreateManyPokemon2InputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

  export type PokemonBattleCreateNestedManyWithoutWinnerPokemonInput = {
    create?: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput> | PokemonBattleCreateWithoutWinnerPokemonInput[] | PokemonBattleUncheckedCreateWithoutWinnerPokemonInput[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutWinnerPokemonInput | PokemonBattleCreateOrConnectWithoutWinnerPokemonInput[]
    createMany?: PokemonBattleCreateManyWinnerPokemonInputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

<<<<<<< HEAD
  export type PokemonDictionaryCreateNestedOneWithoutPokemonInput = {
    create?: XOR<PokemonDictionaryCreateWithoutPokemonInput, PokemonDictionaryUncheckedCreateWithoutPokemonInput>
    connectOrCreate?: PokemonDictionaryCreateOrConnectWithoutPokemonInput
    connect?: PokemonDictionaryWhereUniqueInput
  }

=======
>>>>>>> main
  export type PokemonBattleUncheckedCreateNestedManyWithoutPokemon1Input = {
    create?: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input> | PokemonBattleCreateWithoutPokemon1Input[] | PokemonBattleUncheckedCreateWithoutPokemon1Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon1Input | PokemonBattleCreateOrConnectWithoutPokemon1Input[]
    createMany?: PokemonBattleCreateManyPokemon1InputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

  export type PokemonBattleUncheckedCreateNestedManyWithoutPokemon2Input = {
    create?: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input> | PokemonBattleCreateWithoutPokemon2Input[] | PokemonBattleUncheckedCreateWithoutPokemon2Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon2Input | PokemonBattleCreateOrConnectWithoutPokemon2Input[]
    createMany?: PokemonBattleCreateManyPokemon2InputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

  export type PokemonBattleUncheckedCreateNestedManyWithoutWinnerPokemonInput = {
    create?: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput> | PokemonBattleCreateWithoutWinnerPokemonInput[] | PokemonBattleUncheckedCreateWithoutWinnerPokemonInput[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutWinnerPokemonInput | PokemonBattleCreateOrConnectWithoutWinnerPokemonInput[]
    createMany?: PokemonBattleCreateManyWinnerPokemonInputEnvelope
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type PokemonUpdatehp_skillsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PokemonUpdateskillsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PokemonUpdatemovesperformedInput = {
    set?: string[]
    push?: string | string[]
  }

  export type PokemonBattleUpdateManyWithoutPokemon1NestedInput = {
    create?: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input> | PokemonBattleCreateWithoutPokemon1Input[] | PokemonBattleUncheckedCreateWithoutPokemon1Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon1Input | PokemonBattleCreateOrConnectWithoutPokemon1Input[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutPokemon1Input | PokemonBattleUpsertWithWhereUniqueWithoutPokemon1Input[]
    createMany?: PokemonBattleCreateManyPokemon1InputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutPokemon1Input | PokemonBattleUpdateWithWhereUniqueWithoutPokemon1Input[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutPokemon1Input | PokemonBattleUpdateManyWithWhereWithoutPokemon1Input[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

  export type PokemonBattleUpdateManyWithoutPokemon2NestedInput = {
    create?: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input> | PokemonBattleCreateWithoutPokemon2Input[] | PokemonBattleUncheckedCreateWithoutPokemon2Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon2Input | PokemonBattleCreateOrConnectWithoutPokemon2Input[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutPokemon2Input | PokemonBattleUpsertWithWhereUniqueWithoutPokemon2Input[]
    createMany?: PokemonBattleCreateManyPokemon2InputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutPokemon2Input | PokemonBattleUpdateWithWhereUniqueWithoutPokemon2Input[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutPokemon2Input | PokemonBattleUpdateManyWithWhereWithoutPokemon2Input[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

  export type PokemonBattleUpdateManyWithoutWinnerPokemonNestedInput = {
    create?: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput> | PokemonBattleCreateWithoutWinnerPokemonInput[] | PokemonBattleUncheckedCreateWithoutWinnerPokemonInput[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutWinnerPokemonInput | PokemonBattleCreateOrConnectWithoutWinnerPokemonInput[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutWinnerPokemonInput | PokemonBattleUpsertWithWhereUniqueWithoutWinnerPokemonInput[]
    createMany?: PokemonBattleCreateManyWinnerPokemonInputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutWinnerPokemonInput | PokemonBattleUpdateWithWhereUniqueWithoutWinnerPokemonInput[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutWinnerPokemonInput | PokemonBattleUpdateManyWithWhereWithoutWinnerPokemonInput[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

<<<<<<< HEAD
  export type PokemonDictionaryUpdateOneWithoutPokemonNestedInput = {
    create?: XOR<PokemonDictionaryCreateWithoutPokemonInput, PokemonDictionaryUncheckedCreateWithoutPokemonInput>
    connectOrCreate?: PokemonDictionaryCreateOrConnectWithoutPokemonInput
    upsert?: PokemonDictionaryUpsertWithoutPokemonInput
    disconnect?: PokemonDictionaryWhereInput | boolean
    delete?: PokemonDictionaryWhereInput | boolean
    connect?: PokemonDictionaryWhereUniqueInput
    update?: XOR<XOR<PokemonDictionaryUpdateToOneWithWhereWithoutPokemonInput, PokemonDictionaryUpdateWithoutPokemonInput>, PokemonDictionaryUncheckedUpdateWithoutPokemonInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

=======
>>>>>>> main
  export type PokemonBattleUncheckedUpdateManyWithoutPokemon1NestedInput = {
    create?: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input> | PokemonBattleCreateWithoutPokemon1Input[] | PokemonBattleUncheckedCreateWithoutPokemon1Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon1Input | PokemonBattleCreateOrConnectWithoutPokemon1Input[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutPokemon1Input | PokemonBattleUpsertWithWhereUniqueWithoutPokemon1Input[]
    createMany?: PokemonBattleCreateManyPokemon1InputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutPokemon1Input | PokemonBattleUpdateWithWhereUniqueWithoutPokemon1Input[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutPokemon1Input | PokemonBattleUpdateManyWithWhereWithoutPokemon1Input[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

  export type PokemonBattleUncheckedUpdateManyWithoutPokemon2NestedInput = {
    create?: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input> | PokemonBattleCreateWithoutPokemon2Input[] | PokemonBattleUncheckedCreateWithoutPokemon2Input[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutPokemon2Input | PokemonBattleCreateOrConnectWithoutPokemon2Input[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutPokemon2Input | PokemonBattleUpsertWithWhereUniqueWithoutPokemon2Input[]
    createMany?: PokemonBattleCreateManyPokemon2InputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutPokemon2Input | PokemonBattleUpdateWithWhereUniqueWithoutPokemon2Input[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutPokemon2Input | PokemonBattleUpdateManyWithWhereWithoutPokemon2Input[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

  export type PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonNestedInput = {
    create?: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput> | PokemonBattleCreateWithoutWinnerPokemonInput[] | PokemonBattleUncheckedCreateWithoutWinnerPokemonInput[]
    connectOrCreate?: PokemonBattleCreateOrConnectWithoutWinnerPokemonInput | PokemonBattleCreateOrConnectWithoutWinnerPokemonInput[]
    upsert?: PokemonBattleUpsertWithWhereUniqueWithoutWinnerPokemonInput | PokemonBattleUpsertWithWhereUniqueWithoutWinnerPokemonInput[]
    createMany?: PokemonBattleCreateManyWinnerPokemonInputEnvelope
    set?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    disconnect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    delete?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    connect?: PokemonBattleWhereUniqueInput | PokemonBattleWhereUniqueInput[]
    update?: PokemonBattleUpdateWithWhereUniqueWithoutWinnerPokemonInput | PokemonBattleUpdateWithWhereUniqueWithoutWinnerPokemonInput[]
    updateMany?: PokemonBattleUpdateManyWithWhereWithoutWinnerPokemonInput | PokemonBattleUpdateManyWithWhereWithoutWinnerPokemonInput[]
    deleteMany?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
  }

  export type PokemonCreateNestedOneWithoutPokemonBattle1Input = {
    create?: XOR<PokemonCreateWithoutPokemonBattle1Input, PokemonUncheckedCreateWithoutPokemonBattle1Input>
    connectOrCreate?: PokemonCreateOrConnectWithoutPokemonBattle1Input
    connect?: PokemonWhereUniqueInput
  }

  export type PokemonCreateNestedOneWithoutPokemonBattle2Input = {
    create?: XOR<PokemonCreateWithoutPokemonBattle2Input, PokemonUncheckedCreateWithoutPokemonBattle2Input>
    connectOrCreate?: PokemonCreateOrConnectWithoutPokemonBattle2Input
    connect?: PokemonWhereUniqueInput
  }

  export type PokemonCreateNestedOneWithoutWinnerPokemonBattleInput = {
    create?: XOR<PokemonCreateWithoutWinnerPokemonBattleInput, PokemonUncheckedCreateWithoutWinnerPokemonBattleInput>
    connectOrCreate?: PokemonCreateOrConnectWithoutWinnerPokemonBattleInput
    connect?: PokemonWhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PokemonUpdateOneRequiredWithoutPokemonBattle1NestedInput = {
    create?: XOR<PokemonCreateWithoutPokemonBattle1Input, PokemonUncheckedCreateWithoutPokemonBattle1Input>
    connectOrCreate?: PokemonCreateOrConnectWithoutPokemonBattle1Input
    upsert?: PokemonUpsertWithoutPokemonBattle1Input
    connect?: PokemonWhereUniqueInput
    update?: XOR<XOR<PokemonUpdateToOneWithWhereWithoutPokemonBattle1Input, PokemonUpdateWithoutPokemonBattle1Input>, PokemonUncheckedUpdateWithoutPokemonBattle1Input>
  }

  export type PokemonUpdateOneRequiredWithoutPokemonBattle2NestedInput = {
    create?: XOR<PokemonCreateWithoutPokemonBattle2Input, PokemonUncheckedCreateWithoutPokemonBattle2Input>
    connectOrCreate?: PokemonCreateOrConnectWithoutPokemonBattle2Input
    upsert?: PokemonUpsertWithoutPokemonBattle2Input
    connect?: PokemonWhereUniqueInput
    update?: XOR<XOR<PokemonUpdateToOneWithWhereWithoutPokemonBattle2Input, PokemonUpdateWithoutPokemonBattle2Input>, PokemonUncheckedUpdateWithoutPokemonBattle2Input>
  }

  export type PokemonUpdateOneWithoutWinnerPokemonBattleNestedInput = {
    create?: XOR<PokemonCreateWithoutWinnerPokemonBattleInput, PokemonUncheckedCreateWithoutWinnerPokemonBattleInput>
    connectOrCreate?: PokemonCreateOrConnectWithoutWinnerPokemonBattleInput
    upsert?: PokemonUpsertWithoutWinnerPokemonBattleInput
    disconnect?: PokemonWhereInput | boolean
    delete?: PokemonWhereInput | boolean
    connect?: PokemonWhereUniqueInput
    update?: XOR<XOR<PokemonUpdateToOneWithWhereWithoutWinnerPokemonBattleInput, PokemonUpdateWithoutWinnerPokemonBattleInput>, PokemonUncheckedUpdateWithoutWinnerPokemonBattleInput>
  }

<<<<<<< HEAD
  export type PokemonCreateNestedManyWithoutDictionaryInput = {
    create?: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput> | PokemonCreateWithoutDictionaryInput[] | PokemonUncheckedCreateWithoutDictionaryInput[]
    connectOrCreate?: PokemonCreateOrConnectWithoutDictionaryInput | PokemonCreateOrConnectWithoutDictionaryInput[]
    createMany?: PokemonCreateManyDictionaryInputEnvelope
    connect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
  }

  export type PokemonUncheckedCreateNestedManyWithoutDictionaryInput = {
    create?: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput> | PokemonCreateWithoutDictionaryInput[] | PokemonUncheckedCreateWithoutDictionaryInput[]
    connectOrCreate?: PokemonCreateOrConnectWithoutDictionaryInput | PokemonCreateOrConnectWithoutDictionaryInput[]
    createMany?: PokemonCreateManyDictionaryInputEnvelope
    connect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
  }

  export type PokemonUpdateManyWithoutDictionaryNestedInput = {
    create?: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput> | PokemonCreateWithoutDictionaryInput[] | PokemonUncheckedCreateWithoutDictionaryInput[]
    connectOrCreate?: PokemonCreateOrConnectWithoutDictionaryInput | PokemonCreateOrConnectWithoutDictionaryInput[]
    upsert?: PokemonUpsertWithWhereUniqueWithoutDictionaryInput | PokemonUpsertWithWhereUniqueWithoutDictionaryInput[]
    createMany?: PokemonCreateManyDictionaryInputEnvelope
    set?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    disconnect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    delete?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    connect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    update?: PokemonUpdateWithWhereUniqueWithoutDictionaryInput | PokemonUpdateWithWhereUniqueWithoutDictionaryInput[]
    updateMany?: PokemonUpdateManyWithWhereWithoutDictionaryInput | PokemonUpdateManyWithWhereWithoutDictionaryInput[]
    deleteMany?: PokemonScalarWhereInput | PokemonScalarWhereInput[]
  }

  export type PokemonUncheckedUpdateManyWithoutDictionaryNestedInput = {
    create?: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput> | PokemonCreateWithoutDictionaryInput[] | PokemonUncheckedCreateWithoutDictionaryInput[]
    connectOrCreate?: PokemonCreateOrConnectWithoutDictionaryInput | PokemonCreateOrConnectWithoutDictionaryInput[]
    upsert?: PokemonUpsertWithWhereUniqueWithoutDictionaryInput | PokemonUpsertWithWhereUniqueWithoutDictionaryInput[]
    createMany?: PokemonCreateManyDictionaryInputEnvelope
    set?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    disconnect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    delete?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    connect?: PokemonWhereUniqueInput | PokemonWhereUniqueInput[]
    update?: PokemonUpdateWithWhereUniqueWithoutDictionaryInput | PokemonUpdateWithWhereUniqueWithoutDictionaryInput[]
    updateMany?: PokemonUpdateManyWithWhereWithoutDictionaryInput | PokemonUpdateManyWithWhereWithoutDictionaryInput[]
    deleteMany?: PokemonScalarWhereInput | PokemonScalarWhereInput[]
=======
  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
>>>>>>> main
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

<<<<<<< HEAD
  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

=======
>>>>>>> main
  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

<<<<<<< HEAD
=======
  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

>>>>>>> main
  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
<<<<<<< HEAD

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
=======
>>>>>>> main
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type PokemonBattleCreateWithoutPokemon1Input = {
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon2: PokemonCreateNestedOneWithoutPokemonBattle2Input
    WinnerPokemon?: PokemonCreateNestedOneWithoutWinnerPokemonBattleInput
  }

  export type PokemonBattleUncheckedCreateWithoutPokemon1Input = {
    battle_id?: number
    pokemon_2_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateOrConnectWithoutPokemon1Input = {
    where: PokemonBattleWhereUniqueInput
    create: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input>
  }

  export type PokemonBattleCreateManyPokemon1InputEnvelope = {
    data: PokemonBattleCreateManyPokemon1Input | PokemonBattleCreateManyPokemon1Input[]
    skipDuplicates?: boolean
  }

  export type PokemonBattleCreateWithoutPokemon2Input = {
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1: PokemonCreateNestedOneWithoutPokemonBattle1Input
    WinnerPokemon?: PokemonCreateNestedOneWithoutWinnerPokemonBattleInput
  }

  export type PokemonBattleUncheckedCreateWithoutPokemon2Input = {
    battle_id?: number
    pokemon_1_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateOrConnectWithoutPokemon2Input = {
    where: PokemonBattleWhereUniqueInput
    create: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input>
  }

  export type PokemonBattleCreateManyPokemon2InputEnvelope = {
    data: PokemonBattleCreateManyPokemon2Input | PokemonBattleCreateManyPokemon2Input[]
    skipDuplicates?: boolean
  }

  export type PokemonBattleCreateWithoutWinnerPokemonInput = {
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1: PokemonCreateNestedOneWithoutPokemonBattle1Input
    Pokemon2: PokemonCreateNestedOneWithoutPokemonBattle2Input
  }

  export type PokemonBattleUncheckedCreateWithoutWinnerPokemonInput = {
    battle_id?: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateOrConnectWithoutWinnerPokemonInput = {
    where: PokemonBattleWhereUniqueInput
    create: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput>
  }

  export type PokemonBattleCreateManyWinnerPokemonInputEnvelope = {
    data: PokemonBattleCreateManyWinnerPokemonInput | PokemonBattleCreateManyWinnerPokemonInput[]
    skipDuplicates?: boolean
  }

<<<<<<< HEAD
  export type PokemonDictionaryCreateWithoutPokemonInput = {
    id: number
    pokemon_name: string
    pokemon_type1?: string | null
    pokemon_type2?: string | null
  }

  export type PokemonDictionaryUncheckedCreateWithoutPokemonInput = {
    id: number
    pokemon_name: string
    pokemon_type1?: string | null
    pokemon_type2?: string | null
  }

  export type PokemonDictionaryCreateOrConnectWithoutPokemonInput = {
    where: PokemonDictionaryWhereUniqueInput
    create: XOR<PokemonDictionaryCreateWithoutPokemonInput, PokemonDictionaryUncheckedCreateWithoutPokemonInput>
  }

=======
>>>>>>> main
  export type PokemonBattleUpsertWithWhereUniqueWithoutPokemon1Input = {
    where: PokemonBattleWhereUniqueInput
    update: XOR<PokemonBattleUpdateWithoutPokemon1Input, PokemonBattleUncheckedUpdateWithoutPokemon1Input>
    create: XOR<PokemonBattleCreateWithoutPokemon1Input, PokemonBattleUncheckedCreateWithoutPokemon1Input>
  }

  export type PokemonBattleUpdateWithWhereUniqueWithoutPokemon1Input = {
    where: PokemonBattleWhereUniqueInput
    data: XOR<PokemonBattleUpdateWithoutPokemon1Input, PokemonBattleUncheckedUpdateWithoutPokemon1Input>
  }

  export type PokemonBattleUpdateManyWithWhereWithoutPokemon1Input = {
    where: PokemonBattleScalarWhereInput
    data: XOR<PokemonBattleUpdateManyMutationInput, PokemonBattleUncheckedUpdateManyWithoutPokemon1Input>
  }

  export type PokemonBattleScalarWhereInput = {
    AND?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
    OR?: PokemonBattleScalarWhereInput[]
    NOT?: PokemonBattleScalarWhereInput | PokemonBattleScalarWhereInput[]
    battle_id?: IntFilter<"PokemonBattle"> | number
    pokemon_1_id?: IntFilter<"PokemonBattle"> | number
    pokemon_2_id?: IntFilter<"PokemonBattle"> | number
    battle_date?: DateTimeFilter<"PokemonBattle"> | Date | string
    winner_pokemon_id?: IntNullableFilter<"PokemonBattle"> | number | null
    battle_duration?: StringNullableFilter<"PokemonBattle"> | string | null
    battle_log?: JsonNullableFilter<"PokemonBattle">
  }

  export type PokemonBattleUpsertWithWhereUniqueWithoutPokemon2Input = {
    where: PokemonBattleWhereUniqueInput
    update: XOR<PokemonBattleUpdateWithoutPokemon2Input, PokemonBattleUncheckedUpdateWithoutPokemon2Input>
    create: XOR<PokemonBattleCreateWithoutPokemon2Input, PokemonBattleUncheckedCreateWithoutPokemon2Input>
  }

  export type PokemonBattleUpdateWithWhereUniqueWithoutPokemon2Input = {
    where: PokemonBattleWhereUniqueInput
    data: XOR<PokemonBattleUpdateWithoutPokemon2Input, PokemonBattleUncheckedUpdateWithoutPokemon2Input>
  }

  export type PokemonBattleUpdateManyWithWhereWithoutPokemon2Input = {
    where: PokemonBattleScalarWhereInput
    data: XOR<PokemonBattleUpdateManyMutationInput, PokemonBattleUncheckedUpdateManyWithoutPokemon2Input>
  }

  export type PokemonBattleUpsertWithWhereUniqueWithoutWinnerPokemonInput = {
    where: PokemonBattleWhereUniqueInput
    update: XOR<PokemonBattleUpdateWithoutWinnerPokemonInput, PokemonBattleUncheckedUpdateWithoutWinnerPokemonInput>
    create: XOR<PokemonBattleCreateWithoutWinnerPokemonInput, PokemonBattleUncheckedCreateWithoutWinnerPokemonInput>
  }

  export type PokemonBattleUpdateWithWhereUniqueWithoutWinnerPokemonInput = {
    where: PokemonBattleWhereUniqueInput
    data: XOR<PokemonBattleUpdateWithoutWinnerPokemonInput, PokemonBattleUncheckedUpdateWithoutWinnerPokemonInput>
  }

  export type PokemonBattleUpdateManyWithWhereWithoutWinnerPokemonInput = {
    where: PokemonBattleScalarWhereInput
    data: XOR<PokemonBattleUpdateManyMutationInput, PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonInput>
  }

<<<<<<< HEAD
  export type PokemonDictionaryUpsertWithoutPokemonInput = {
    update: XOR<PokemonDictionaryUpdateWithoutPokemonInput, PokemonDictionaryUncheckedUpdateWithoutPokemonInput>
    create: XOR<PokemonDictionaryCreateWithoutPokemonInput, PokemonDictionaryUncheckedCreateWithoutPokemonInput>
    where?: PokemonDictionaryWhereInput
  }

  export type PokemonDictionaryUpdateToOneWithWhereWithoutPokemonInput = {
    where?: PokemonDictionaryWhereInput
    data: XOR<PokemonDictionaryUpdateWithoutPokemonInput, PokemonDictionaryUncheckedUpdateWithoutPokemonInput>
  }

  export type PokemonDictionaryUpdateWithoutPokemonInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PokemonDictionaryUncheckedUpdateWithoutPokemonInput = {
    id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type1?: NullableStringFieldUpdateOperationsInput | string | null
    pokemon_type2?: NullableStringFieldUpdateOperationsInput | string | null
  }

=======
>>>>>>> main
  export type PokemonCreateWithoutPokemonBattle1Input = {
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle2?: PokemonBattleCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleCreateNestedManyWithoutWinnerPokemonInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryCreateNestedOneWithoutPokemonInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedCreateWithoutPokemonBattle1Input = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: number | null
=======
>>>>>>> main
    PokemonBattle2?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleUncheckedCreateNestedManyWithoutWinnerPokemonInput
  }

  export type PokemonCreateOrConnectWithoutPokemonBattle1Input = {
    where: PokemonWhereUniqueInput
    create: XOR<PokemonCreateWithoutPokemonBattle1Input, PokemonUncheckedCreateWithoutPokemonBattle1Input>
  }

  export type PokemonCreateWithoutPokemonBattle2Input = {
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleCreateNestedManyWithoutPokemon1Input
    WinnerPokemonBattle?: PokemonBattleCreateNestedManyWithoutWinnerPokemonInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryCreateNestedOneWithoutPokemonInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedCreateWithoutPokemonBattle2Input = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon1Input
    WinnerPokemonBattle?: PokemonBattleUncheckedCreateNestedManyWithoutWinnerPokemonInput
  }

  export type PokemonCreateOrConnectWithoutPokemonBattle2Input = {
    where: PokemonWhereUniqueInput
    create: XOR<PokemonCreateWithoutPokemonBattle2Input, PokemonUncheckedCreateWithoutPokemonBattle2Input>
  }

  export type PokemonCreateWithoutWinnerPokemonBattleInput = {
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleCreateNestedManyWithoutPokemon2Input
<<<<<<< HEAD
    dictionary?: PokemonDictionaryCreateNestedOneWithoutPokemonInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedCreateWithoutWinnerPokemonBattleInput = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon2Input
  }

  export type PokemonCreateOrConnectWithoutWinnerPokemonBattleInput = {
    where: PokemonWhereUniqueInput
    create: XOR<PokemonCreateWithoutWinnerPokemonBattleInput, PokemonUncheckedCreateWithoutWinnerPokemonBattleInput>
  }

  export type PokemonUpsertWithoutPokemonBattle1Input = {
    update: XOR<PokemonUpdateWithoutPokemonBattle1Input, PokemonUncheckedUpdateWithoutPokemonBattle1Input>
    create: XOR<PokemonCreateWithoutPokemonBattle1Input, PokemonUncheckedCreateWithoutPokemonBattle1Input>
    where?: PokemonWhereInput
  }

  export type PokemonUpdateToOneWithWhereWithoutPokemonBattle1Input = {
    where?: PokemonWhereInput
    data: XOR<PokemonUpdateWithoutPokemonBattle1Input, PokemonUncheckedUpdateWithoutPokemonBattle1Input>
  }

  export type PokemonUpdateWithoutPokemonBattle1Input = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle2?: PokemonBattleUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUpdateManyWithoutWinnerPokemonNestedInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryUpdateOneWithoutPokemonNestedInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedUpdateWithoutPokemonBattle1Input = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: NullableIntFieldUpdateOperationsInput | number | null
=======
>>>>>>> main
    PokemonBattle2?: PokemonBattleUncheckedUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonNestedInput
  }

  export type PokemonUpsertWithoutPokemonBattle2Input = {
    update: XOR<PokemonUpdateWithoutPokemonBattle2Input, PokemonUncheckedUpdateWithoutPokemonBattle2Input>
    create: XOR<PokemonCreateWithoutPokemonBattle2Input, PokemonUncheckedCreateWithoutPokemonBattle2Input>
    where?: PokemonWhereInput
  }

  export type PokemonUpdateToOneWithWhereWithoutPokemonBattle2Input = {
    where?: PokemonWhereInput
    data: XOR<PokemonUpdateWithoutPokemonBattle2Input, PokemonUncheckedUpdateWithoutPokemonBattle2Input>
  }

  export type PokemonUpdateWithoutPokemonBattle2Input = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUpdateManyWithoutPokemon1NestedInput
    WinnerPokemonBattle?: PokemonBattleUpdateManyWithoutWinnerPokemonNestedInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryUpdateOneWithoutPokemonNestedInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedUpdateWithoutPokemonBattle2Input = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: NullableIntFieldUpdateOperationsInput | number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedUpdateManyWithoutPokemon1NestedInput
    WinnerPokemonBattle?: PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonNestedInput
  }

  export type PokemonUpsertWithoutWinnerPokemonBattleInput = {
    update: XOR<PokemonUpdateWithoutWinnerPokemonBattleInput, PokemonUncheckedUpdateWithoutWinnerPokemonBattleInput>
    create: XOR<PokemonCreateWithoutWinnerPokemonBattleInput, PokemonUncheckedCreateWithoutWinnerPokemonBattleInput>
    where?: PokemonWhereInput
  }

  export type PokemonUpdateToOneWithWhereWithoutWinnerPokemonBattleInput = {
    where?: PokemonWhereInput
    data: XOR<PokemonUpdateWithoutWinnerPokemonBattleInput, PokemonUncheckedUpdateWithoutWinnerPokemonBattleInput>
  }

  export type PokemonUpdateWithoutWinnerPokemonBattleInput = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUpdateManyWithoutPokemon2NestedInput
<<<<<<< HEAD
    dictionary?: PokemonDictionaryUpdateOneWithoutPokemonNestedInput
=======
>>>>>>> main
  }

  export type PokemonUncheckedUpdateWithoutWinnerPokemonBattleInput = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
<<<<<<< HEAD
    dictionary_id?: NullableIntFieldUpdateOperationsInput | number | null
=======
>>>>>>> main
    PokemonBattle1?: PokemonBattleUncheckedUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUncheckedUpdateManyWithoutPokemon2NestedInput
  }

<<<<<<< HEAD
  export type PokemonCreateWithoutDictionaryInput = {
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleCreateNestedManyWithoutWinnerPokemonInput
  }

  export type PokemonUncheckedCreateWithoutDictionaryInput = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon1Input
    PokemonBattle2?: PokemonBattleUncheckedCreateNestedManyWithoutPokemon2Input
    WinnerPokemonBattle?: PokemonBattleUncheckedCreateNestedManyWithoutWinnerPokemonInput
  }

  export type PokemonCreateOrConnectWithoutDictionaryInput = {
    where: PokemonWhereUniqueInput
    create: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput>
  }

  export type PokemonCreateManyDictionaryInputEnvelope = {
    data: PokemonCreateManyDictionaryInput | PokemonCreateManyDictionaryInput[]
    skipDuplicates?: boolean
  }

  export type PokemonUpsertWithWhereUniqueWithoutDictionaryInput = {
    where: PokemonWhereUniqueInput
    update: XOR<PokemonUpdateWithoutDictionaryInput, PokemonUncheckedUpdateWithoutDictionaryInput>
    create: XOR<PokemonCreateWithoutDictionaryInput, PokemonUncheckedCreateWithoutDictionaryInput>
  }

  export type PokemonUpdateWithWhereUniqueWithoutDictionaryInput = {
    where: PokemonWhereUniqueInput
    data: XOR<PokemonUpdateWithoutDictionaryInput, PokemonUncheckedUpdateWithoutDictionaryInput>
  }

  export type PokemonUpdateManyWithWhereWithoutDictionaryInput = {
    where: PokemonScalarWhereInput
    data: XOR<PokemonUpdateManyMutationInput, PokemonUncheckedUpdateManyWithoutDictionaryInput>
  }

  export type PokemonScalarWhereInput = {
    AND?: PokemonScalarWhereInput | PokemonScalarWhereInput[]
    OR?: PokemonScalarWhereInput[]
    NOT?: PokemonScalarWhereInput | PokemonScalarWhereInput[]
    pokemon_id?: IntFilter<"Pokemon"> | number
    pokemon_name?: StringFilter<"Pokemon"> | string
    pokemon_type?: StringFilter<"Pokemon"> | string
    level?: IntFilter<"Pokemon"> | number
    hit_points?: IntFilter<"Pokemon"> | number
    max_hit_points?: IntFilter<"Pokemon"> | number
    battles_won?: IntFilter<"Pokemon"> | number
    battles_lost?: IntFilter<"Pokemon"> | number
    image_url?: StringNullableFilter<"Pokemon"> | string | null
    hp_skills?: StringNullableListFilter<"Pokemon">
    skills?: StringNullableListFilter<"Pokemon">
    movesperformed?: StringNullableListFilter<"Pokemon">
    dictionary_id?: IntNullableFilter<"Pokemon"> | number | null
  }

=======
>>>>>>> main
  export type PokemonBattleCreateManyPokemon1Input = {
    battle_id?: number
    pokemon_2_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateManyPokemon2Input = {
    battle_id?: number
    pokemon_1_id: number
    battle_date?: Date | string
    winner_pokemon_id?: number | null
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleCreateManyWinnerPokemonInput = {
    battle_id?: number
    pokemon_1_id: number
    pokemon_2_id: number
    battle_date?: Date | string
    battle_duration?: string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUpdateWithoutPokemon1Input = {
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon2?: PokemonUpdateOneRequiredWithoutPokemonBattle2NestedInput
    WinnerPokemon?: PokemonUpdateOneWithoutWinnerPokemonBattleNestedInput
  }

  export type PokemonBattleUncheckedUpdateWithoutPokemon1Input = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUncheckedUpdateManyWithoutPokemon1Input = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUpdateWithoutPokemon2Input = {
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1?: PokemonUpdateOneRequiredWithoutPokemonBattle1NestedInput
    WinnerPokemon?: PokemonUpdateOneWithoutWinnerPokemonBattleNestedInput
  }

  export type PokemonBattleUncheckedUpdateWithoutPokemon2Input = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUncheckedUpdateManyWithoutPokemon2Input = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    winner_pokemon_id?: NullableIntFieldUpdateOperationsInput | number | null
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUpdateWithoutWinnerPokemonInput = {
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
    Pokemon1?: PokemonUpdateOneRequiredWithoutPokemonBattle1NestedInput
    Pokemon2?: PokemonUpdateOneRequiredWithoutPokemonBattle2NestedInput
  }

  export type PokemonBattleUncheckedUpdateWithoutWinnerPokemonInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

  export type PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonInput = {
    battle_id?: IntFieldUpdateOperationsInput | number
    pokemon_1_id?: IntFieldUpdateOperationsInput | number
    pokemon_2_id?: IntFieldUpdateOperationsInput | number
    battle_date?: DateTimeFieldUpdateOperationsInput | Date | string
    battle_duration?: NullableStringFieldUpdateOperationsInput | string | null
    battle_log?: NullableJsonNullValueInput | InputJsonValue
  }

<<<<<<< HEAD
  export type PokemonCreateManyDictionaryInput = {
    pokemon_id?: number
    pokemon_name: string
    pokemon_type: string
    level?: number
    hit_points?: number
    max_hit_points?: number
    battles_won?: number
    battles_lost?: number
    image_url?: string | null
    hp_skills?: PokemonCreatehp_skillsInput | string[]
    skills?: PokemonCreateskillsInput | string[]
    movesperformed?: PokemonCreatemovesperformedInput | string[]
  }

  export type PokemonUpdateWithoutDictionaryInput = {
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUpdateManyWithoutWinnerPokemonNestedInput
  }

  export type PokemonUncheckedUpdateWithoutDictionaryInput = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
    PokemonBattle1?: PokemonBattleUncheckedUpdateManyWithoutPokemon1NestedInput
    PokemonBattle2?: PokemonBattleUncheckedUpdateManyWithoutPokemon2NestedInput
    WinnerPokemonBattle?: PokemonBattleUncheckedUpdateManyWithoutWinnerPokemonNestedInput
  }

  export type PokemonUncheckedUpdateManyWithoutDictionaryInput = {
    pokemon_id?: IntFieldUpdateOperationsInput | number
    pokemon_name?: StringFieldUpdateOperationsInput | string
    pokemon_type?: StringFieldUpdateOperationsInput | string
    level?: IntFieldUpdateOperationsInput | number
    hit_points?: IntFieldUpdateOperationsInput | number
    max_hit_points?: IntFieldUpdateOperationsInput | number
    battles_won?: IntFieldUpdateOperationsInput | number
    battles_lost?: IntFieldUpdateOperationsInput | number
    image_url?: NullableStringFieldUpdateOperationsInput | string | null
    hp_skills?: PokemonUpdatehp_skillsInput | string[]
    skills?: PokemonUpdateskillsInput | string[]
    movesperformed?: PokemonUpdatemovesperformedInput | string[]
  }

=======
>>>>>>> main


  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}