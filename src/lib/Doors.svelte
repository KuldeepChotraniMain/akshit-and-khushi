<script lang="ts">
  import { dates, first, second } from './wedding';
  import Ornament from './Ornament.svelte';
  import { tick } from 'svelte';
  let { opening, open, enter }: { opening: boolean; open: () => void; enter: () => void } =
    $props();
  let arch: HTMLSpanElement;

  async function passThrough() {
    if (opening) return;
    open();
    await tick();
    // Let the rendered movement finish, even on slower devices. No wait with reduced motion.
    await Promise.allSettled(arch.getAnimations().map((animation) => animation.finished));
    enter();
  }
</script>

<button
  class="gate"
  class:opening
  onclick={passThrough}
  aria-label="Tap to open the invitation"
  disabled={opening}
>
  <span class="architecture" bind:this={arch} aria-hidden="true">
    <span class="leaves"><span class="left"></span><span class="right"></span></span>
    <span class="frame">
      <span class="lintel"></span>
      <span class="pillar west"></span>
      <span class="pillar east"></span>
      <span class="threshold"></span>
    </span>
    <span class="radiance"></span>
  </span>
  <span class="cover-copy">
    <span class="kicker">A Wedding Invitation</span>
    <span class="quote">Two hearts, one beautiful journey.</span>
    <span class="name groom">{first}</span>
    <span class="join"><Ornament amp /></span>
    <span class="name bride">{second}</span>
    <span class="date">{dates}</span>
    <span class="opener">
      <svg
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M7 13a7 7 0 1 1 12-3M10 10a3.8 3.8 0 1 1 6.6-2.8" />
        <path
          d="M13 29c-3-3-7-8-8-10-1-2 1-3 3-2l4 3V8a1.8 1.8 0 0 1 3.6 0v7c1-3 4-2 4 0 1-2 3.7-1 3.7 1 1-1 3.4-.5 3.4 1.6 0 6-2 9-3 11.4z"
        />
      </svg>
    </span>
    <span class="prompt">Tap to open the invitation</span>
    <span class="lotus"><Ornament /></span>
  </span>
</button>

<style>
  .gate {
    container-type: size;
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 4;
    color: #ffe5a3;
    overflow: hidden;
    display: block;
    text-align: center;
    --art: url('/art/door.webp');
  }
  .gate:focus-visible {
    outline-offset: -6px;
  }
  .architecture,
  .frame,
  .leaves,
  .radiance,
  .cover-copy {
    position: absolute;
    inset: 0;
    display: block;
  }
  .opening .architecture {
    transform: scale(2.45);
    opacity: 0;
    animation: enter var(--passage) ease-in-out both;
  }
  /* Each piece owns only the pixels at its edge. Even if the browser drops an
     off-screen clip during zoom, there is no full door panel behind the opening. */
  .frame span {
    display: block;
    position: absolute;
    background-image: var(--art);
    background-size: 100cqw 100cqh;
    background-repeat: no-repeat;
  }
  .pillar {
    width: 12%;
    top: 31.9%;
    height: 54.4%;
    background-position-y: -31.9cqh;
  }
  .west {
    left: 0;
  }
  .east {
    right: 0;
    background-position-x: right;
  }
  .threshold {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 13.8%;
    background-position: bottom;
  }
  .lintel {
    width: 100%;
    height: 32%;
    clip-path: polygon(
      0 0,
      100% 0,
      100% 100%,
      88% 100%,
      85% 81.25%,
      83% 90.625%,
      81% 84.375%,
      81% 79.688%,
      72% 70.313%,
      70% 76.25%,
      67% 75%,
      66.5% 65.625%,
      61% 65.625%,
      56% 61.563%,
      53% 56.25%,
      52% 66.563%,
      47.8% 66.563%,
      47% 56.25%,
      44% 61.563%,
      39% 65.625%,
      33.5% 65.625%,
      33% 75%,
      30% 76.25%,
      28% 70.313%,
      19% 79.688%,
      19% 84.375%,
      17% 90.625%,
      15% 81.25%,
      12% 100%,
      0 100%
    );
  }
  .leaves {
    perspective: 150cqw;
    overflow: hidden;
    clip-path: inset(16% 10% 13.7%);
  }
  .leaves span {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40.05%;
    background: var(--art) no-repeat;
    background-size: 100cqw 100cqh;
    backface-visibility: hidden;
  }
  .opening .leaves span {
    transform: rotateY(var(--swing));
    animation: swing 1.95s 0.15s cubic-bezier(0.42, 0, 0.29, 1) both;
  }
  .left {
    left: 10%;
    background-position-x: -10cqw !important;
    transform-origin: 0 50%;
    --swing: 100deg;
  }
  .right {
    right: 10%;
    background-position-x: -49.95cqw !important;
    transform-origin: 100% 50%;
    --swing: -100deg;
  }
  .radiance {
    background: linear-gradient(
      90deg,
      transparent 40%,
      #ffce7f88 48%,
      #fffae1 50%,
      #ffce7f88 52%,
      transparent 60%
    );
    opacity: 0;
    mask-image: linear-gradient(transparent 18%, black 39% 75%, transparent 88%);
  }
  .opening .radiance {
    animation: shine 1.85s ease-out;
  }
  .cover-copy {
    background:
      radial-gradient(ellipse 38% 22% at 50% 44%, #290000ca, #3300028c 60%, transparent),
      radial-gradient(ellipse 33% 9% at 50% 76%, #200001df, #320402ad 65%, transparent);
    text-shadow:
      0 2px 6px #210000,
      0 0 12px #2c0300;
    transition: opacity 0.25s;
  }
  .opening .cover-copy {
    opacity: 0;
  }
  .cover-copy > span {
    position: absolute;
    display: block;
    left: 0;
    width: 100%;
    line-height: 1;
    transform: translateY(-50%);
    animation: appear 1s ease-out backwards;
  }
  .kicker,
  .date {
    font-family: var(--title);
    text-transform: uppercase;
    font-weight: 500;
  }
  .kicker {
    top: 29.8%;
    letter-spacing: 0.2em;
    font-size: min(2.95cqw, 1.75cqh);
  }
  .quote {
    top: 34%;
    font-size: min(4.35cqw, 2.5cqh);
    font-style: italic;
    color: #ffefd4;
    animation-delay: 0.1s !important;
  }
  .name {
    font-family: var(--title);
    font-size: min(12.3cqw, 7cqh);
    letter-spacing: 0.045em;
    padding-left: 0.045em;
    text-transform: uppercase;
    text-shadow: none;
    filter: drop-shadow(0 2px 3px #1e0000);
    background: linear-gradient(#fff1bd 6%, #ffdc85 53%, #e6a941 92%);
    background-clip: text;
    color: transparent;
  }
  .groom {
    top: 40.65%;
    animation-delay: 0.2s !important;
  }
  .bride {
    top: 52%;
    animation-delay: 0.4s !important;
  }
  .join {
    top: 46.15%;
    font-size: min(4.6cqw, 2.8cqh);
    animation-delay: 0.3s !important;
  }
  .cover-copy :global(.ornament) {
    color: #ebbd67;
    margin: 0;
  }
  .date {
    top: 58.7%;
    font-size: min(3.65cqw, 2.3cqh);
    letter-spacing: 0.1em;
    animation-delay: 0.5s !important;
  }
  .cover-copy .opener {
    width: min(10cqw, 5.4cqh);
    aspect-ratio: 1;
    left: 50%;
    translate: -50% 0;
    top: 66%;
    display: grid;
    place-items: center;
    border-radius: 50%;
    border: 1px solid #ffdf95;
    background: radial-gradient(#9c451bf2, #54090c);
    box-shadow: 0 0 1em #ffaf32a8;
    animation-delay: 0.65s;
  }
  .opener svg {
    width: 67%;
    margin-left: 4%;
  }
  .opener:before,
  .opener:after {
    content: '';
    position: absolute;
    inset: -12%;
    border: 1px solid #ffcd72;
    border-radius: 50%;
    animation: pulse 2.8s infinite;
  }
  .opener:after {
    animation-delay: 1.4s;
  }
  .prompt {
    top: 74.9%;
    color: #fff1cd;
    font-size: min(4.85cqw, 2.82cqh);
    animation-delay: 0.65s !important;
  }
  .lotus {
    top: 79%;
    scale: 0.8;
    transform-origin: 50% 0;
    animation-delay: 0.72s !important;
  }
  @keyframes swing {
    from {
      transform: rotateY(0);
    }
    to {
      transform: rotateY(var(--swing));
      opacity: 0;
    }
    80% {
      opacity: 1;
    }
  }
  @keyframes enter {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    36% {
      transform: scale(1.065);
      animation-timing-function: cubic-bezier(0.35, 0.09, 0.32, 1);
    }
    60% {
      opacity: 1;
    }
    90%,
    100% {
      opacity: 0;
    }
    100% {
      transform: scale(2.45);
    }
  }
  @keyframes appear {
    from {
      opacity: 0;
      translate: 0 10px;
    }
  }
  @keyframes pulse {
    0% {
      opacity: 0;
    }
    20% {
      opacity: 0.86;
    }
    100% {
      transform: scale(1.45);
      opacity: 0;
    }
  }
  @keyframes shine {
    0%,
    100% {
      opacity: 0;
    }
    30% {
      opacity: 1;
      transform: scaleX(0.35);
    }
    80% {
      opacity: 0.35;
      transform: scaleX(4);
    }
  }
</style>
