<script lang="ts">
	import { onMount } from 'svelte';
	import Pokemon from './presentation/components/Pokemon.svelte';
	import BattleLog from './presentation/components/BattleLog.svelte';
	import Controls from './presentation/components/Controls.svelte';
	import { PokemonState } from './application/dtos/pokemonState.ts';
	import { battleStore } from './presentation/stores/battle.ts';
  
	let player;
	let opponent;
	let battleLog = [];
	let playerComponent;
	let opponentComponent;
  
	$: if (playerComponent && opponentComponent) {
	  console.log('Setting refs:', { 
		player: playerComponent, 
		opponent: opponentComponent 
	  });
	  battleStore.setRefs(playerComponent, opponentComponent);
	}
  
	onMount(async () => {
	  const [playerData, opponentData] = await Promise.all([
		fetchPokemon(1),
		fetchPokemon(2)
	  ]);
	  
	  battleStore.initialize(playerData, opponentData);
	  battleStore.subscribe(state => {
		player = state.player;
		opponent = state.opponent;
		battleLog = state.log;
	  });
	});
  
	async function fetchPokemon(id) {
	  return {
		name: id === 1 ? 'Charizard' : 'Blastoise',
		sprites: {
		  front: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id === 1 ? '6' : '9'}.png`,
		  back: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${id === 1 ? '6' : '9'}.png`
		},
		hp: 100,
		maxHp: 100,
		defense: 0
	  };
	}
  </script>
  
  <main>
	<div class="battle-container">
	  <div class="pokemon-display">
		{#if player}
		  <Pokemon bind:this={playerComponent} pokemon={player} isPlayer={true} />
		{/if}
		{#if opponent}
		  <Pokemon bind:this={opponentComponent} pokemon={opponent} isPlayer={false} />
		{/if}
	  </div>
	  <Controls />
	  <BattleLog messages={battleLog} />
	</div>
  </main>
  
  <style>
	.battle-container {
	  max-width: 800px;
	  margin: 20px auto;
	  font-family: system-ui;
	}
	
	.pokemon-display {
	  display: flex;
	  justify-content: space-between;
	  padding: 20px;
	  background: linear-gradient(to bottom, #87CEEB, #ffffff);
	  border-radius: 8px;
	  min-height: 300px;
	}
  </style> 