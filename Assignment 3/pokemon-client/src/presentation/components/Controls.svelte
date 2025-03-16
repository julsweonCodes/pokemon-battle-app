<script lang="ts">
  import { battleStore } from '../stores/battle';

  let isSimulating = false;

  function attack(type: 'normal' | 'special') {
    battleStore.attack(type);
  }

  function defend() {
    battleStore.defend();
  }

  async function toggleSimulation() {
    isSimulating = !isSimulating;
    if (isSimulating) {
      while (isSimulating && !battleStore.isGameOver()) {
        await battleStore.attack(Math.random() > 0.3 ? 'normal' : 'special');
        await new Promise(r => setTimeout(r, 1000));
      }
    }
  }
</script>

<div class="controls">
  <button class="btn" on:click={() => attack('normal')} disabled={isSimulating}>
    Normal Attack
  </button>
  <button class="btn" on:click={() => attack('special')} disabled={isSimulating}>
    Special Attack
  </button>
  <button class="btn" on:click={defend} disabled={isSimulating}>
    Defend
  </button>
  <button class="btn" on:click={toggleSimulation}>
    {isSimulating ? 'Stop Auto Battle' : 'Auto Battle'}
  </button>
</div>

<style>
  .controls {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 20px;
  }

  .btn {
    padding: 10px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    background: #2196F3;
    color: white;
    font-size: 16px;
    transition: background-color 0.2s;
  }

  .btn:hover:not(:disabled) {
    background: #1976D2;
  }

  .btn:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
</style> 