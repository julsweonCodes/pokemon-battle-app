import { writable, get } from 'svelte/store';
import type { PokemonState } from '../types';

interface BattleState {
  player: PokemonState;
  opponent: PokemonState;
  log: string[];
  playerRef?: any;
  opponentRef?: any;
}

function createBattleStore() {
  const store = writable<BattleState>({
    player: {
      name: '',
      sprites: { front: '', back: '' },
      hp: 0,
      maxHp: 0,
      defense: 0
    },
    opponent: {
      name: '',
      sprites: { front: '', back: '' },
      hp: 0,
      maxHp: 0,
      defense: 0
    },
    log: [],
    playerRef: null,
    opponentRef: null
  });

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const performAttackAnimation = async (attacker: any, defender: any) => {
    if (!attacker || !defender) return;
    attacker.animate('attack');
    await sleep(300);
    defender.animate('hit');
    await sleep(500);
  };

  return {
    subscribe: store.subscribe,
    initialize: (player: PokemonState, opponent: PokemonState) => {
      store.set({ player, opponent, log: ['Battle started! Charizard vs Blastoise!'], playerRef: null, opponentRef: null });
    },
    setRefs: (playerRef: any, opponentRef: any) => {
      store.update(state => ({ ...state, playerRef, opponentRef }));
    },
    attack: async (type: 'normal' | 'special') => {
      const currentState = get(store);
      if (!currentState.playerRef || !currentState.opponentRef) {
        console.error('Missing refs:', { playerRef: currentState.playerRef, opponentRef: currentState.opponentRef });
        return;
      }
      console.log('Starting attack animation with refs:', { 
        playerRef: currentState.playerRef, 
        opponentRef: currentState.opponentRef 
      });

      // Player's turn
      const damage = type === 'special' ? 20 : 10;
      const actualDamage = Math.max(1, damage - currentState.opponent.defense);

      await performAttackAnimation(currentState.playerRef, currentState.opponentRef);

      store.update(state => ({
        ...state,
        opponent: {
          ...state.opponent,
          hp: Math.max(0, state.opponent.hp - actualDamage),
          defense: 0
        },
        log: [...state.log, `${state.player.name} used ${type === 'special' ? 'Special Attack' : 'Attack'} for ${actualDamage} damage!`]
      }));

      await sleep(500);

      // Opponent's turn
      const updatedState = get(store);
      if (updatedState.opponent.hp > 0) {
        const opponentDamage = Math.random() > 0.7 ? 20 : 10;
        const actualOpponentDamage = Math.max(1, opponentDamage - updatedState.player.defense);

        await performAttackAnimation(updatedState.opponentRef, updatedState.playerRef);

        store.update(state => {
          const newState = {
            ...state,
            player: {
              ...state.player,
              hp: Math.max(0, state.player.hp - actualOpponentDamage),
              defense: 0
            },
            log: [...state.log, `${state.opponent.name} used ${opponentDamage === 20 ? 'Special Attack' : 'Attack'} for ${actualOpponentDamage} damage!`]
          };

          if (newState.player.hp <= 0 || newState.opponent.hp <= 0) {
            newState.log = [...newState.log, `Battle ended! ${newState.player.hp <= 0 ? newState.opponent.name : newState.player.name} wins!`];
          }

          return newState;
        });
      }
    },
    defend: async () => {
      const currentState = get(store);
      if (!currentState.playerRef || !currentState.opponentRef) return;

      currentState.playerRef.animate('defend');

      store.update(state => ({
        ...state,
        player: {
          ...state.player,
          defense: 5
        },
        log: [...state.log, `${state.player.name} is defending! (Reduces next attack by 5)`]
      }));

      await sleep(1000);

      // Opponent's turn
      const updatedState = get(store);
      const opponentDamage = Math.random() > 0.7 ? 20 : 10;
      const actualOpponentDamage = Math.max(1, opponentDamage - updatedState.player.defense);

      await performAttackAnimation(updatedState.opponentRef, updatedState.playerRef);

      store.update(state => ({
        ...state,
        player: {
          ...state.player,
          hp: Math.max(0, state.player.hp - actualOpponentDamage),
          defense: 0
        },
        log: [...state.log, `${state.opponent.name} used ${opponentDamage === 20 ? 'Special Attack' : 'Attack'} for ${actualOpponentDamage} damage!`]
      }));
    },
    isGameOver: () => {
      const state = get(store);
      return state.player.hp <= 0 || state.opponent.hp <= 0;
    }
  };
}

export const battleStore = createBattleStore(); 