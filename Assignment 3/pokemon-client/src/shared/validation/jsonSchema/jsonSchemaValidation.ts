import Ajv from 'ajv';
import addFormats from 'ajv-formats';

const ajv = new Ajv({
  allErrors: true,
  removeAdditional: true,
  useDefaults: true,
  coerceTypes: true,
});

addFormats(ajv);

export const pokemonSchema = {
  type: 'object',
  properties: {
    name: { type: 'string', minLength: 1 },
    maxHp: { type: 'number', minimum: 1 },
    currentHp: { type: 'number', minimum: 0 },
    defense: { type: 'number', minimum: 0 },
    moves: {
      type: 'object',
      properties: {
        attack: { 
          type: 'object',
          properties: {
            name: { type: 'string' },
            damage: { type: 'number', minimum: 1 }
          },
          required: ['name', 'damage']
        }
      },
      additionalProperties: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          damage: { type: 'number', minimum: 1 },
          type: { type: 'string', enum: ['normal', 'special'] }
        },
        required: ['name', 'damage']
      }
    },
    sprite: { type: 'string', format: 'uri' },
    backSprite: { type: 'string', format: 'uri' }
  },
  required: ['name', 'maxHp', 'currentHp', 'moves', 'sprite', 'backSprite']
};

export const battleLogSchema = {
  type: 'object',
  properties: {
    log: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          type: { type: 'string', enum: ['attack', 'defense', 'end'] },
          timestamp: { type: 'string', format: 'date-time' }
        },
        required: ['type', 'timestamp'],
        allOf: [
          {
            if: { properties: { type: { const: 'attack' } } },
            then: {
              properties: {
                skill: { type: 'string' },
                damage: { type: 'number' },
                attacker: { type: 'string' },
                attackerName: { type: 'string' },
                defenderName: { type: 'string' }
              },
              required: ['skill', 'damage', 'attacker', 'attackerName', 'defenderName']
            }
          },
          {
            if: { properties: { type: { const: 'defense' } } },
            then: {
              properties: {
                skill: { type: 'string' },
                defense: { type: 'number' },
                defender: { type: 'string' },
                defenderName: { type: 'string' }
              },
              required: ['skill', 'defense', 'defender', 'defenderName']
            }
          },
          {
            if: { properties: { type: { const: 'end' } } },
            then: {
              properties: {
                winner: { type: 'string' }
              },
              required: ['winner']
            }
          }
        ]
      }
    },
    finalState: {
      type: 'object',
      properties: {
        player: { $ref: '#/definitions/pokemon' },
        opponent: { $ref: '#/definitions/pokemon' }
      },
      required: ['player', 'opponent']
    }
  },
  required: ['log', 'finalState'],
  definitions: {
    pokemon: pokemonSchema
  }
};

export const validatePokemon = ajv.compile(pokemonSchema);
export const validateBattleLog = ajv.compile(battleLogSchema); 