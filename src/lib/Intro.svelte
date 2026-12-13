<script lang="ts">
  import { onMount } from 'svelte';
  import { wedding } from './wedding';
  import Ornament from './Ornament.svelte';
  let { visible, opening }: { visible: boolean; opening: boolean } = $props();
  const start = Date.parse(
    wedding.days[0].date + 'T' + wedding.days[0].events[0].time + ':00+05:30'
  );
  let seconds = $state(0);
  let units = $derived([
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ]);
  onMount(() => {
    const tick = () => (seconds = Math.max(0, Math.floor((start - Date.now()) / 1000)));
    tick();
    const clock = setInterval(tick, 1000);
    return () => clearInterval(clock);
  });
</script>

<section class="intro" class:visible class:opening aria-label="The wedding">
  <div>
    <h1>
      <span>{wedding.groom.name}</span>
      <Ornament amp />
      <span>{wedding.bride.name}</span>
    </h1>
    {#if seconds}
      <div class="countdown" aria-label="Countdown to the wedding">
        {#each ['Days', 'Hours', 'Mins', 'Secs'] as label, i}
          <div>{units[i].toString().padStart(2, '0')}<small>{label}</small></div>
        {/each}
      </div>
    {/if}
    <a href="#families">Scroll <span></span></a>
  </div>
</section>

<style>
  .intro {
    height: 100svh;
    min-height: 0;
    background: #ffe3bc;
    overflow: hidden;
    padding: 0;
    container-type: size;
  }
  .intro::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('/art/temple.webp') center/100% 100%;
  }
  .opening::before {
    animation: approach calc(var(--passage) * 0.57) cubic-bezier(0.42, 0, 0.3, 1) both;
  }
  @keyframes approach {
    from {
      transform: scale(0.82);
      filter: brightness(1.16);
    }
    to {
      transform: scale(1);
      filter: brightness(1);
    }
  }
  .intro > div {
    position: absolute;
    top: 49%;
    transform: translateY(-50%);
    width: 100%;
    left: 0;
    opacity: 0;
  }
  .visible > div {
    opacity: 1;
  }
  h1 {
    font: 500 min(10.7cqw, 6cqh)/1.1 var(--serif);
    letter-spacing: -0.035em;
  }
  h1 span {
    display: block;
  }
  h1 :global(.ornament) {
    color: #a3632b;
    font-size: 0.42em;
    margin: 0.15em auto;
  }
  .visible h1 span,
  .visible .countdown,
  .visible a,
  .visible :global(.ornament) {
    animation: rise 0.95s backwards;
  }
  .visible :global(.ornament) {
    animation-delay: 0.28s;
  }
  .visible h1 span:last-child {
    animation-delay: 0.52s;
  }
  .countdown {
    margin: 4.5cqh auto 0;
    display: flex;
    justify-content: center;
    gap: 4cqw;
    font: 600 min(7cqw, 4.3cqh)/1 var(--serif);
    font-variant-numeric: lining-nums tabular-nums;
  }
  .countdown small,
  a {
    display: block;
    font: 500 min(2.4cqw, 1.5cqh) var(--title);
    letter-spacing: 0.13em;
    text-transform: uppercase;
    margin-top: 0.65em;
  }
  .visible .countdown {
    animation-delay: 0.78s;
  }
  a {
    margin: 3cqh auto 0;
    width: 25%;
    text-decoration: none;
    padding: 1cqh;
  }
  a span {
    display: block;
    width: 0.85em;
    height: 0.85em;
    border: solid;
    border-width: 0 1px 1px 0;
    transform: rotate(45deg);
    margin: 0.33em auto 0;
  }
  .visible a {
    animation-delay: 1s;
  }
</style>
