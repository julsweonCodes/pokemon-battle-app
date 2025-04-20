import { create, StateCreator } from 'zustand';
import { Pokemon } from '@/services/cache';
import { PersistenceService } from '@/services/persistence-service';
import seedrandom from 'seedrandom';
import { POKEMON_SKILLS } from '@/constants/pokemon'; // Import skills constant

// Define types for RNG and previous actions
type Rng = ReturnType<typeof seedrandom>;
type ActionType = 'attack' | 'defend' | 'idle';

// Define Skill type based on the constant
interface SkillData {
    name: string;
    type: string;
    damage: number;
    is_attack: boolean;
}

interface BattleState {
  pokemon1: Pokemon | null;
  pokemon2: Pokemon | null;
  pokemon1HP: number;
  pokemon2HP: number;
  isGameOver: boolean;
  winner: Pokemon | null;
  battleLog: string[];
  isSimulating: boolean;

  // New state for seeded RNG and turn logic
  pokemon1Seed: number | null;
  pokemon2Seed: number | null;
  rng1: Rng;
  rng2: Rng;
  pokemon1PrevAction: ActionType;
  pokemon2PrevAction: ActionType;
  isPlayer1Turn: boolean;

  setPokemon1: (pokemon: Pokemon | null) => void;
  setPokemon2: (pokemon: Pokemon | null) => void;
  attack: (type: 'normal' | 'special') => void;
  defend: () => void;
  resetBattle: () => void;
  toggleSimulation: () => void;

  // New methods
  setSeed: (seed: number) => void;
  removeSeed: () => void;
  takeTurn: () => void; // New function to handle a single turn based on requirements
}

type BattleStore = StateCreator<BattleState>;

const defaultRng = seedrandom(); // Default RNG if no seed is set
const DEFENSE_REDUCTION = 5; // Example defense reduction value

export const useBattleStore = create<BattleState>((set, get) => ({
  pokemon1: null,
  pokemon2: null,
  pokemon1HP: 0,
  pokemon2HP: 0,
  isGameOver: false,
  winner: null,
  battleLog: [],
  isSimulating: false,

  // Initialize new state
  pokemon1Seed: null,
  pokemon2Seed: null,
  rng1: defaultRng,
  rng2: defaultRng,
  pokemon1PrevAction: 'idle',
  pokemon2PrevAction: 'idle',
  isPlayer1Turn: true,

  setPokemon1: (pokemon: Pokemon | null) => {
    if (pokemon === null) {
      set({ pokemon1: null, pokemon1HP: 0 });
      return;
    }
    const seed = get().pokemon1Seed;
    set({
      pokemon1: pokemon,
      pokemon1HP: pokemon.hit_points,
      winner: null,
      isGameOver: false,
      isPlayer1Turn: true,
      pokemon1PrevAction: 'idle',
      pokemon2PrevAction: 'idle',
      rng1: seed !== null ? seedrandom(seed.toString()) : defaultRng,
      battleLog: get().pokemon2
        ? [`${pokemon.pokemon_name} vs ${get().pokemon2?.pokemon_name}! Battle Start!`]
        : [`${pokemon.pokemon_name} entered the battle! Waiting for opponent...`]
    });
  },

  setPokemon2: (pokemon: Pokemon | null) => {
    if (pokemon === null) {
      set({ pokemon2: null, pokemon2HP: 0 });
      return;
    }
    const seed = get().pokemon2Seed;
    set({
      pokemon2: pokemon,
      pokemon2HP: pokemon.hit_points,
      rng2: seed !== null ? seedrandom(seed.toString()) : defaultRng,
      battleLog: get().pokemon1
        ? [`${get().pokemon1?.pokemon_name} vs ${pokemon.pokemon_name}! Battle Start!`]
        : [...get().battleLog, `${pokemon.pokemon_name} entered the battle! Waiting for opponent...`]
    });
  },

  setSeed: (seed: number) => {
    console.log(`[battle.ts] Setting seed: ${seed}`);
    const p1Seed = seed;
    const p2Seed = seed + 1;
    set({
      pokemon1Seed: p1Seed,
      pokemon2Seed: p2Seed,
      rng1: seedrandom(p1Seed.toString()),
      rng2: seedrandom(p2Seed.toString()),
    });
  },

  removeSeed: () => {
    console.log(`[battle.ts] Removing seed`);
    set({
      pokemon1Seed: null,
      pokemon2Seed: null,
      rng1: defaultRng, // Reset to default non-seeded RNG
      rng2: defaultRng,
    });
  },

  takeTurn: () => {
    const { 
      pokemon1, pokemon2, pokemon1HP, pokemon2HP, isGameOver, 
      isPlayer1Turn, pokemon1PrevAction, pokemon2PrevAction 
    } = get();

    if (isGameOver || !pokemon1 || !pokemon2) return;

    console.log(`[battle.ts] takeTurn called. Player ${isPlayer1Turn ? 1 : 2}'s turn.`);

    const attacker = isPlayer1Turn ? pokemon1 : pokemon2;
    const defender = isPlayer1Turn ? pokemon2 : pokemon1;
    let attackerHP = isPlayer1Turn ? pokemon1HP : pokemon2HP;
    let defenderHP = isPlayer1Turn ? pokemon2HP : pokemon1HP;
    const defenderPrevAction = isPlayer1Turn ? pokemon2PrevAction : pokemon1PrevAction;

    const hpRatio = attackerHP / attacker.hit_points;
    
    // @ts-ignore
    const randomAction = isPlayer1Turn ? get().rng1() : get().rng2();
    let chosenAction: ActionType;
    let log = [];

    // 1. Determine Action (Attack/Defend)
    if (hpRatio >= 0.7) {
      chosenAction = randomAction < 0.8 ? 'attack' : 'defend';
    } else if (hpRatio >= 0.3) {
      chosenAction = randomAction < 0.5 ? 'attack' : 'defend';
    } else {
      chosenAction = randomAction < 0.3 ? 'attack' : 'defend';
    }
    log.push(`${attacker.pokemon_name} decided to ${chosenAction}! (HP: ${attackerHP}/${attacker.hit_points}, Roll: ${randomAction.toFixed(2)})`);

    // 2. Select Skill
    const availableSkills = POKEMON_SKILLS.filter(skill => 
        attacker.skills.includes(skill.name) && 
        skill.is_attack === (chosenAction === 'attack')
    ) as SkillData[];

    let selectedSkill: SkillData | null = null;
    if (availableSkills.length > 0) {
        // @ts-ignore
        const randomSkillRoll = isPlayer1Turn ? get().rng1() : get().rng2(); 
        const skillIndex = Math.floor(randomSkillRoll * availableSkills.length);
        selectedSkill = availableSkills[skillIndex];
        log.push(`${attacker.pokemon_name} chose ${selectedSkill.name}!`);
    } else {
        log.push(`${attacker.pokemon_name} has no suitable ${chosenAction} skills! Skipping action.`);
        set(state => ({
            isPlayer1Turn: !state.isPlayer1Turn,
            [isPlayer1Turn ? 'pokemon1PrevAction' : 'pokemon2PrevAction']: 'idle',
            battleLog: [...state.battleLog, ...log]
        }));
        if (get().isSimulating) {
            setTimeout(() => get().takeTurn(), 1000);
        }
        return; 
    }

    let finalDamage = 0;
    let newDefenderHP = defenderHP;
    let currentTurnGameOver = false;
    let currentTurnWinner: Pokemon | null = null;
    let currentTurnLoser: Pokemon | null = null;

    if (chosenAction === 'attack' && selectedSkill) {
        const baseDamage = selectedSkill.damage;
        log.push(`Base damage: ${baseDamage}.`);
        let defenseReduction = 0;
        if (defenderPrevAction === 'defend') {
            defenseReduction = DEFENSE_REDUCTION;
            log.push(`${defender.pokemon_name} defended last turn! Reducing damage by ${defenseReduction}.`);
        }
        finalDamage = Math.max(0, baseDamage - defenseReduction);
        log.push(`Damage after defense: ${finalDamage}.`);
        finalDamage = Math.ceil(finalDamage);
        log.push(`Final damage (rounded up): ${finalDamage}.`);
        newDefenderHP = Math.max(0, defenderHP - finalDamage);
        log.push(`${defender.pokemon_name} HP: ${newDefenderHP}/${defender.hit_points}`);
        currentTurnGameOver = newDefenderHP <= 0;
        if (currentTurnGameOver) {
            currentTurnWinner = attacker;
            currentTurnLoser = defender;
            log.push(`${currentTurnWinner.pokemon_name} wins the battle!`);
        }
    } else {
      log.push(`${attacker.pokemon_name} is defending!`);
    }

    set(state => ({
        [isPlayer1Turn ? 'pokemon2HP' : 'pokemon1HP']: newDefenderHP,
        [isPlayer1Turn ? 'pokemon1PrevAction' : 'pokemon2PrevAction']: chosenAction,
        isGameOver: currentTurnGameOver,
        winner: currentTurnWinner,
        isPlayer1Turn: currentTurnGameOver ? state.isPlayer1Turn : !state.isPlayer1Turn,
        battleLog: [...state.battleLog, ...log],
    }));

    if (currentTurnGameOver && currentTurnWinner && currentTurnLoser && currentTurnWinner.id && currentTurnLoser.id) {
        console.log('[battle.ts] Game Over. Calling PersistenceService.recordBattleResult...');
        PersistenceService.recordBattleResult(currentTurnWinner.id, currentTurnLoser.id)
            .then(success => console.log('[battle.ts] PersistenceService.recordBattleResult returned:', success))
            .catch(err => console.error('[battle.ts] Error calling PersistenceService.recordBattleResult:', err));
    }
    else if (!currentTurnGameOver && get().isSimulating) {
      setTimeout(() => get().takeTurn(), 1000);
    }
  },

  attack: (type: 'normal' | 'special') => {
    const state = get();
    console.log('[battle.ts] attack called. isGameOver:', state.isGameOver);
    if (state.isGameOver || !state.pokemon1 || !state.pokemon2) return;

    const attacker = state.pokemon1;
    const defender = state.pokemon2;
    let damage = 0;

    if (type === 'normal') {
      damage = Math.floor(Math.random() * 10) + 5;
    } else {
      damage = Math.floor(Math.random() * 15) + 10;
    }

    const newDefenderHP = Math.max(0, state.pokemon2HP - damage);
    let isGameOver = newDefenderHP === 0;
    let winner = isGameOver ? attacker : null;
    let loser = isGameOver ? defender : null;

    console.log(`[battle.ts] P1 attacks. New P2 HP: ${newDefenderHP}. isGameOver: ${isGameOver}`);

    set({
      pokemon2HP: newDefenderHP,
      isGameOver,
      winner,
      battleLog: [...state.battleLog, 
        `${attacker.pokemon_name} used ${type} attack! Dealt ${damage} damage!`,
        `${defender.pokemon_name} HP: ${newDefenderHP}/${defender.hit_points}`,
        ...(isGameOver && winner ? [`${winner.pokemon_name} wins the battle!`] : [])
      ]
    });

    console.log(`[battle.ts] Checking P1 win condition: isGameOver=${isGameOver}, winner=${!!winner}, loser=${!!loser}, winner.id=${winner?.id}, loser.id=${loser?.id}`);
    if (isGameOver && winner && loser && winner.id && loser.id) {
        console.log('[battle.ts] P1 win condition MET. Calling PersistenceService.recordBattleResult...');
        PersistenceService.recordBattleResult(winner.id, loser.id)
          .then(success => console.log('[battle.ts] PersistenceService.recordBattleResult (P1 win) returned:', success))
          .catch(err => console.error('[battle.ts] Error calling PersistenceService.recordBattleResult (P1 win):', err));
    } else {
        console.log('[battle.ts] P1 win condition NOT MET.');
    }

    if (!isGameOver) {
      setTimeout(() => {
        const currentState = get();
        console.log('[battle.ts] P2 counter-attack timeout. isGameOver:', currentState.isGameOver);
        if (currentState.isGameOver || !currentState.pokemon1 || !currentState.pokemon2) return;
        
        const counterAttacker = currentState.pokemon2;
        const counterDefender = currentState.pokemon1;
        const counterDamage = Math.floor(Math.random() * 10) + 5;
        const newAttackerHP = Math.max(0, currentState.pokemon1HP - counterDamage);
        const isCounterGameOver = newAttackerHP === 0;
        const counterWinner = isCounterGameOver ? counterAttacker : null;
        const counterLoser = isCounterGameOver ? counterDefender : null;

        console.log(`[battle.ts] P2 counter-attacks. New P1 HP: ${newAttackerHP}. isCounterGameOver: ${isCounterGameOver}`);

        set({
          pokemon1HP: newAttackerHP,
          isGameOver: isCounterGameOver,
          winner: counterWinner,
          battleLog: [...currentState.battleLog, 
            `${counterAttacker.pokemon_name} counterattacked! Dealt ${counterDamage} damage!`,
            `${counterDefender.pokemon_name} HP: ${newAttackerHP}/${counterDefender.hit_points}`,
            ...(isCounterGameOver && counterWinner ? [`${counterWinner.pokemon_name} wins the battle!`] : [])
          ]
        });
        
        console.log(`[battle.ts] Checking P2 win condition: isCounterGameOver=${isCounterGameOver}, counterWinner=${!!counterWinner}, counterLoser=${!!counterLoser}, counterWinner.id=${counterWinner?.id}, counterLoser.id=${counterLoser?.id}`);
        if (isCounterGameOver && counterWinner && counterLoser && counterWinner.id && counterLoser.id) {
            console.log('[battle.ts] P2 win condition MET. Calling PersistenceService.recordBattleResult...');
            PersistenceService.recordBattleResult(counterWinner.id, counterLoser.id)
              .then(success => console.log('[battle.ts] PersistenceService.recordBattleResult (P2 win) returned:', success))
              .catch(err => console.error('[battle.ts] Error calling PersistenceService.recordBattleResult (P2 win):', err));
        } else {
            console.log('[battle.ts] P2 win condition NOT MET.');
        }

        if (!isCounterGameOver && currentState.isSimulating) {
          setTimeout(() => get().attack('normal'), 1000);
        }
      }, 1000);
    }
  },

  defend: () => {
    const state = get();
    console.log('[battle.ts] defend called. isGameOver:', state.isGameOver);
    if (state.isGameOver || !state.pokemon1 || !state.pokemon2) return;

    set({
      battleLog: [...state.battleLog, `${state.pokemon1.pokemon_name} is defending!`]
    });

    setTimeout(() => {
      const currentState = get();
      console.log('[battle.ts] P2 attack after defend timeout. isGameOver:', currentState.isGameOver);
      if (currentState.isGameOver || !currentState.pokemon1 || !currentState.pokemon2) return;
      const defender = currentState.pokemon2;
      const attacker = currentState.pokemon1;
      const damage = Math.floor(Math.random() * 5) + 1;
      const newHP = Math.max(0, currentState.pokemon1HP - damage);
      const isGameOver = newHP === 0;
      const winner = isGameOver ? defender : null;
      const loser = isGameOver ? attacker : null;

      console.log(`[battle.ts] P2 attacks after P1 defends. New P1 HP: ${newHP}. isGameOver: ${isGameOver}`);

      set({
        pokemon1HP: newHP,
        isGameOver,
        winner,
        battleLog: [...currentState.battleLog, 
          `${defender.pokemon_name} attacked! Dealt ${damage} damage!`,
          `${attacker.pokemon_name} HP: ${newHP}/${attacker.hit_points}`,
          ...(isGameOver && winner ? [`${winner.pokemon_name} wins the battle!`] : [])
        ]
      });

      console.log(`[battle.ts] Checking P2 win after defend condition: isGameOver=${isGameOver}, winner=${!!winner}, loser=${!!loser}, winner.id=${winner?.id}, loser.id=${loser?.id}`);
      if (isGameOver && winner && loser && winner.id && loser.id) {
          console.log('[battle.ts] P2 win after defend condition MET. Calling PersistenceService.recordBattleResult...');
          PersistenceService.recordBattleResult(winner.id, loser.id)
            .then(success => console.log('[battle.ts] PersistenceService.recordBattleResult (P2 win after defend) returned:', success))
            .catch(err => console.error('[battle.ts] Error calling PersistenceService.recordBattleResult (P2 win after defend):', err));
      } else {
          console.log('[battle.ts] P2 win after defend condition NOT MET.');
      }

    }, 1000);
  },

  resetBattle: () => {
    const state = get();
    // Re-initialize RNGs based on current seeds when resetting
    const p1Rng = state.pokemon1Seed !== null ? seedrandom(state.pokemon1Seed.toString()) : defaultRng;
    const p2Rng = state.pokemon2Seed !== null ? seedrandom(state.pokemon2Seed.toString()) : defaultRng;
    set({
      pokemon1HP: state.pokemon1?.hit_points || 0,
      pokemon2HP: state.pokemon2?.hit_points || 0,
      isGameOver: false,
      winner: null,
      battleLog: state.pokemon1 && state.pokemon2 ? 
        [`${state.pokemon1.pokemon_name} vs ${state.pokemon2.pokemon_name}! New Battle!`] : 
        [],
      isSimulating: false,
      pokemon1PrevAction: 'idle',
      pokemon2PrevAction: 'idle',
      isPlayer1Turn: true,
      rng1: p1Rng,
      rng2: p2Rng,
    });
  },

  toggleSimulation: () => {
    const { isSimulating, isGameOver } = get();
    const newIsSimulating = !isSimulating;
    
    set(state => ({
      isSimulating: newIsSimulating,
      battleLog: [...state.battleLog, newIsSimulating ? 'Auto battle started!' : 'Auto battle stopped!']
    }));

    // If starting simulation and game isn't over, trigger the first turn
    if (newIsSimulating && !isGameOver) {
      get().takeTurn();
    }
  }
})); 