<script lang="ts">
  let { amp = false } = $props();
</script>

<span class="ornament" aria-hidden="true">
  {#each [0, 1] as side}
    {#if side}
      {#if amp}<span>&amp;</span>
      {:else}
        <svg viewBox="0 0 44 30" width="36" fill="none" stroke="currentColor" stroke-width="1.2">
          <path
            d="M22 26Q9 15 22 2Q35 15 22 26M22 26Q6 24 6 9Q12 10 16 15M22 26Q38 24 38 9Q32 10 28 15M4 19Q8 27 22 26Q36 27 40 19M10 28H34"
          />
        </svg>
      {/if}
    {/if}
    <svg class:flip={side} viewBox="0 0 108 20" width="88" fill="currentColor">
      <path
        d="M0 10L76 9 97 10 76 11ZM100 10l4-3 4 3-4 3zM58 9Q75 7 81 2Q80 8 68 9M58 11Q75 13 81 18Q80 12 68 11M83 8Q90 3 95 6L93 8ZM83 12Q90 17 95 14L93 12Z"
      />
    </svg>
  {/each}
</span>

<style>
  .ornament {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.42em;
    color: var(--gold);
    margin: 1em auto;
  }
  .flip {
    transform: scaleX(-1);
  }
  .ornament span {
    font: italic 1.9em/0.95 var(--serif);
  }
  svg {
    max-width: 25%;
  }
</style>
