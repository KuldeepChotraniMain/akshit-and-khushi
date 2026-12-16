<script lang="ts">
  let audio: HTMLAudioElement;
  let playing = $state(false);
  let manuallyPaused = false;

  // Call play directly inside the door tap so mobile browsers allow sound.
  export function start() {
    if (manuallyPaused || !audio.paused) return;
    audio.play().catch(() => {
      playing = false;
    });
  }

  export function pauseForVideo() {
    const wasPlaying = !audio.paused;
    audio.pause();
    return () => {
      if (wasPlaying) start();
    };
  }

  function toggle() {
    manuallyPaused = !audio.paused;
    if (manuallyPaused) audio.pause();
    else start();
  }
</script>

<audio
  bind:this={audio}
  src="/music/mangal-rang.mp3"
  preload="none"
  loop
  onplay={() => (playing = true)}
  onpause={() => (playing = false)}
></audio>

<button aria-label={playing ? 'Pause music' : 'Play music'} class:playing onclick={toggle}>
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    fill="none"
    stroke-width="1.5"
    stroke-linejoin="round"
    stroke-linecap="round"
    aria-hidden="true"
  >
    {#if playing}
      <path d="M5 9v6M10 5v14M15 7v10M20 10v4" />
    {:else}
      <path d="M9 17.5V6l11-2v11.5M9 9l11-2" />
      <ellipse cx="6.2" cy="17.7" rx="2.8" ry="2.2" /><ellipse
        cx="17.2"
        cy="15.7"
        rx="2.8"
        ry="2.2"
      />
    {/if}
  </svg>
</button>

<style>
  button {
    position: fixed;
    z-index: 10;
    top: max(14px, env(safe-area-inset-top));
    right: max(14px, calc((100vw - var(--width)) / 2 + 14px));
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid #e4bb72aa;
    background: #35050bd4;
    color: #ffdfa0;
    box-shadow: 0 3px 14px #27030a44;
  }
  button:hover,
  .playing {
    background: #f9e2b3;
    color: var(--wine);
  }
</style>
