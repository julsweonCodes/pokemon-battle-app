<script lang="ts">
  export let messages: string[] = [];
  let logContainer: HTMLDivElement;

  $: if (logContainer && messages.length) {
    logContainer.scrollTop = logContainer.scrollHeight;
  }
</script>

<div class="log" bind:this={logContainer}>
  {#each messages as message}
    <div class="message">{message}</div>
  {/each}
</div>

<style>
  .log {
    height: 150px;
    overflow-y: auto;
    padding: 10px;
    background: #fff;
    border: 1px solid #ddd;
    margin-top: 10px;
    font-size: 14px;
  }

  .message {
    padding: 4px 0;
    border-bottom: 1px solid #eee;
  }
</style> 