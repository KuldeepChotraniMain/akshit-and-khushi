<script lang="ts">
  import { wedding, first, second } from './wedding';
  import Ornament from './Ornament.svelte';

  const photos = wedding.photos;
  let index = $state(0);
  let viewer = $state<HTMLDialogElement>();
  let start = 0;
  function advance(delta: number) {
    index = (index + delta + photos.length) % photos.length;
  }
  function swipe(event: TouchEvent) {
    const dx = start - event.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) advance(Math.sign(dx));
  }
  function navigate(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') advance(-1);
    if (event.key === 'ArrowRight') advance(1);
  }
</script>

{#snippet arrows()}
  {#if photos.length > 1}
    <div class="controls">
      <button aria-label="Previous photo" onclick={() => advance(-1)}>‹</button>
      <small aria-live="polite">{index + 1} &nbsp; / &nbsp; {photos.length}</small>
      <button aria-label="Next photo" onclick={() => advance(1)}>›</button>
    </div>
  {/if}
{/snippet}
<section class="story floral">
  <div class="reveal">
    <h2>Our Story</h2>
    <p>Two souls, one beautiful journey.</p>
    {#if photos.length}
      <button
        class="portrait"
        aria-label="Enlarge photo"
        onclick={() => viewer?.showModal()}
        onkeydown={navigate}
        ontouchstart={(e) => (start = e.touches[0].clientX)}
        ontouchend={swipe}
      >
        {#key index}<img src={photos[index].src} alt={photos[index].alt} loading="lazy" />{/key}
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          stroke="currentColor"
          stroke-width="1.6"
          fill="none"
          aria-hidden="true"
        >
          <path d="M8 13V8h5M19 8h5v5M24 19v5h-5M13 24H8v-5" />
        </svg>
      </button>
      {@render arrows()}
      {#if photos.length > 1}
        <div class="thumbs">
          {#each photos as photo, n}
            <button
              aria-label={'View photo ' + (n + 1)}
              aria-pressed={n === index}
              onclick={() => (index = n)}
            >
              <img src={photo.thumb ?? photo.src} alt="" loading="lazy" />
            </button>
          {/each}
        </div>
      {/if}
      <dialog
        bind:this={viewer}
        aria-label="Our story photos"
        onkeydown={navigate}
        ontouchstart={(e) => (start = e.touches[0].clientX)}
        ontouchend={swipe}
      >
        <button class="close" aria-label="Close photo" onclick={() => viewer?.close()}>×</button>
        {#key index}<img src={photos[index].src} alt={photos[index].alt} loading="lazy" />{/key}
        {@render arrows()}
      </dialog>
    {:else}
      <div class="monogram" aria-label={first + ' and ' + second}>
        <Ornament />
        <span>{first[0]}</span><span>{second[0]}</span>
        <Ornament />
      </div>
      <em>{wedding.hashtag}</em>
    {/if}
  </div>
</section>

<style>
  .story {
    padding: 35cqw 9% 48cqw;
  }
  .monogram {
    border-radius: 50%;
    border: 4px double var(--gold);
    outline: 1px solid var(--gold);
    outline-offset: 7px;
    width: 54cqw;
    aspect-ratio: 1;
    margin: 11cqw auto;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    background: radial-gradient(#941a33, #410511);
    box-shadow:
      0 0 48px #ff9b262f,
      inset 0 0 24px #c2874a55;
  }
  .monogram span {
    font: 20cqw/1 var(--script);
    color: var(--champagne);
    text-shadow: 1px 3px 3px #37020b;
  }
  .monogram span + span {
    margin-left: -0.22em;
    transform: translate(-0.14em, 0.15em);
  }
  .monogram :global(.ornament) {
    position: absolute;
    inset: 12% 20% auto;
    margin: 0;
  }
  .monogram :global(.ornament:last-child) {
    top: auto;
    bottom: 12%;
    transform: rotate(180deg);
  }
  em {
    font-size: 1.25em;
    color: var(--champagne);
  }
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .portrait,
  .thumbs button {
    border: 4px double var(--gold);
    border-radius: 48% 48% 3px 3px / 35% 35% 3px 3px;
    overflow: hidden;
    aspect-ratio: 4/5;
  }
  .portrait {
    display: block;
    width: 92%;
    margin: 2em auto 1em;
    position: relative;
    touch-action: pan-y;
  }
  .portrait img,
  dialog img {
    animation: focus 0.75s ease-out;
  }
  @keyframes focus {
    from {
      opacity: 0.3;
      transform: scale(1.07);
    }
  }
  .portrait svg,
  .close,
  .controls button {
    border: 1px solid #fff1c277;
    border-radius: 50%;
    background: #34000ca6;
  }
  .portrait svg,
  .close {
    position: absolute;
    bottom: 12px;
    right: 12px;
  }
  .controls,
  .thumbs {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1em;
    margin: 1em 0;
  }
  .controls button,
  .close {
    font-size: 1.4em;
    width: 44px;
    height: 44px;
  }
  .thumbs {
    gap: 2cqw;
    flex-wrap: wrap;
  }
  .thumbs button {
    width: max(44px, 14cqw);
    opacity: 0.6;
    border-width: 2px;
  }
  .thumbs [aria-pressed='true'] {
    opacity: 1;
    border-color: #ffe297;
    transform: translateY(-4px);
  }
  dialog {
    background: #20040b;
    color: var(--ivory);
    border: 0;
    width: 100vw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 68px 0 0;
    overflow: hidden;
  }
  dialog img {
    height: calc(100% - 88px);
    object-fit: contain;
  }
  .close {
    bottom: auto;
    top: 12px;
    z-index: 1;
  }
</style>
