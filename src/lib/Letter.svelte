<script lang="ts">
  import Ornament from './Ornament.svelte';
  import { first, second } from './wedding';
  let sealed = $state(true);
</script>

<section class="paper letter">
  <div class="reveal">
    <h2>A Sealed Note</h2>
    <Ornament />
    {#if sealed}
      <button onclick={() => (sealed = false)}>
        <img src="/art/envelope.webp" loading="lazy" alt="" width="850" height="400" />
        <em>A note from our hearts</em>
        <span class="eyebrow">Tap to break the seal</span>
      </button>
    {:else}
      <article aria-live="polite">
        <p>
          With the blessings of our beloved elders and the love of our families, we invite you to
          celebrate the beginning of our forever.
        </p>
        <p>Your presence will make our celebrations even more special.</p>
        <p>Join us as {first} and {second} begin their beautiful journey together.</p>
      </article>
    {/if}
  </div>
</section>

<style>
  .letter {
    min-height: max(85svh, 160cqw);
    padding: 29cqw 8% 52cqw;
  }
  img {
    display: block;
    width: 100%;
    height: auto;
    filter: drop-shadow(0 8px 8px #5a2b1244);
    transition: transform 0.5s;
  }
  button:hover img {
    transform: translateY(-5px) scale(1.02);
  }
  button {
    width: 95%;
  }
  em {
    display: block;
    margin: 1.4em 0 0.25em;
    font-size: 1.25em;
  }
  article {
    background: var(--ivory);
    box-shadow: 0 8px 30px #934c2333;
    border: 4px double var(--gold);
    padding: 1.1em 0.7em 0.5em;
    animation: unfold 0.8s ease-out;
    transform-origin: 50% 0;
  }
  p {
    font: 400 clamp(22px, 6.15cqw, 32px)/1.35 var(--script);
    margin-bottom: 0.65em;
  }
  @keyframes unfold {
    from {
      opacity: 0;
      transform: perspective(600px) rotateX(-55deg) translateY(25px);
    }
  }
</style>
