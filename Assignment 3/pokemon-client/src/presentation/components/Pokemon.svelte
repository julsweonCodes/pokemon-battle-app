<script lang="ts">
  import { afterUpdate } from 'svelte';
  import type { PokemonState } from '../types';

  export let pokemon: PokemonState;
  export let isPlayer: boolean;

  let sprite: HTMLImageElement;
  let healthFill: HTMLDivElement;
  let lastHp = pokemon.hp;

  afterUpdate(() => {
    if (lastHp !== pokemon.hp) {
      if (lastHp > pokemon.hp) {
        animate('hit');
      }
      lastHp = pokemon.hp;
    }
  });

  export function animate(type: 'attack' | 'hit' | 'defend') {
    console.log(`Animating ${pokemon.name} with ${type}`);
    if (!sprite) {
      console.error('No sprite element found!');
      return;
    }
    sprite.classList.remove('attack', 'hit', 'defend');
    void sprite.offsetWidth; // Force reflow
    console.log('Adding class:', type);
    sprite.classList.add(type);
    setTimeout(() => {
      console.log('Removing class:', type);
      sprite.classList.remove(type);
    }, 500);
  }
</script>

<div class="pokemon {isPlayer ? 'player' : 'opponent'}">
  <div class="pokemon-name">{pokemon.name}</div>
  <img
    bind:this={sprite}
    src={isPlayer ? pokemon.sprites.back : pokemon.sprites.front}
    alt={pokemon.name}
    class="sprite"
  />
  <div class="health-bar">
    <div
      bind:this={healthFill}
      class="health-fill"
      style="width: {(pokemon.hp / pokemon.maxHp) * 100}%; 
             background-color: {pokemon.hp > pokemon.maxHp * 0.5 ? '#4CAF50' : 
                              pokemon.hp > pokemon.maxHp * 0.2 ? '#FFC107' : '#F44336'}"
    />
  </div>
  <div>HP: {pokemon.hp}/{pokemon.maxHp}</div>
</div>

<style>
  .pokemon {
    text-align: center;
    position: relative;
    width: 200px;
  }

  .pokemon-name {
    font-weight: bold;
    margin-bottom: 5px;
  }

  .sprite {
    width: 150px;
    height: 150px;
    image-rendering: pixelated;
    position: relative;
    display: inline-block;
  }

  .health-bar {
    width: 200px;
    height: 20px;
    background: #ddd;
    margin: 10px auto;
    border-radius: 10px;
    overflow: hidden;
    border: 2px solid #333;
  }

  .health-fill {
    height: 100%;
    transition: width 0.3s ease, background-color 0.3s ease;
  }

  /* Animation classes */
  :global(.player .sprite.attack) {
    transform: translateX(40px);
    transition: transform 0.3s ease;
  }

  :global(.opponent .sprite.attack) {
    transform: translateX(-40px);
    transition: transform 0.3s ease;
  }

  :global(.player .sprite.hit) {
    transform: translateX(-20px);
    opacity: 0.7;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  :global(.opponent .sprite.hit) {
    transform: translateX(20px);
    opacity: 0.7;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  :global(.sprite.defend) {
    animation: defend 0.5s ease-in-out;
  }

  @keyframes defend {
    0% { transform: scale(1); filter: brightness(1); }
    50% { transform: scale(1.1); filter: brightness(1.5); }
    100% { transform: scale(1); filter: brightness(1); }
  }
</style> 