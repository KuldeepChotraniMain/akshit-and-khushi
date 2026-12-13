<script lang="ts">
  import { wedding, dateLabel, timeLabel, swatches } from './wedding';

  const functions = wedding.days.flatMap((day) =>
    day.events.map((event) => ({
      ...event,
      date: dateLabel(day.date, { day: 'numeric', month: 'short' }),
      look: wedding.attire[event.art]
    }))
  );
  let selected = $state(0);
  let current = $derived(functions[selected]);
  let touchX = 0;
  let touchY = 0;
  function move(by: number) {
    selected = (selected + by + functions.length) % functions.length;
  }
  function swipe(e: TouchEvent) {
    const x = touchX - e.changedTouches[0].clientX;
    const y = touchY - e.changedTouches[0].clientY;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) move(Math.sign(x));
  }
</script>

<section class="paper attire" aria-label="Dress code by function" id="dress-code">
  <div class="reveal">
    <em>Inspired by tradition</em>
    <h2>Dress Code</h2>
    <div class="choose">
      <button aria-label="Previous function" onclick={() => move(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" /></svg>
      </button>
      <label>
        <span>
          {current.name}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
        </span>
        <small>{current.date} · {timeLabel(current.time)}</small>
        <select aria-label="Select wedding function" bind:value={selected}>
          {#each functions as event, i}
            <option value={i}>{event.name}</option>
          {/each}
        </select>
      </label>
      <button aria-label="Next function" onclick={() => move(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
      </button>
    </div>
    <div class="steps" aria-hidden="true">
      {#each functions as _, i}<i class:active={i === selected}></i>{/each}
    </div>
    <div
      class="look"
      role="group"
      aria-label={current.name}
      aria-live="polite"
      aria-atomic="true"
      ontouchstart={(e) => {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      }}
      ontouchend={swipe}
    >
      {#key selected}
        <div class="change">
          <h3>{current.look.title}</h3>
          <div class="illustration">
            <img
              loading="lazy"
              src={'/attire/' + current.art + '.webp'}
              width="440"
              height="440"
              alt={current.name + ' outfit inspiration'}
            />
          </div>
          <div class="eyebrow">Suggested colours</div>
          <div class="colours">
            {#each current.look.palette as colour, i}
              <span style:animation-delay={i * 65 + 'ms'}>
                <i style:background-color={swatches[colour]}></i>{colour}
              </span>
            {/each}
          </div>
          <p>{current.look.note}</p>
        </div>
      {/key}
    </div>
  </div>
</section>

<style>
  .attire {
    background-image: url('/art/silk.webp');
    padding: 25cqw 7% 32cqw;
  }
  em {
    display: block;
    margin-bottom: 1.2cqw;
    font-size: 0.93em;
    color: #89512f;
  }
  .choose {
    margin: 6cqw auto 0;
    display: grid;
    grid-template-columns: 44px 1fr 44px;
    align-items: center;
  }
  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid #b88642;
    border-radius: 50%;
    background: #fffcf080;
    transition:
      background 0.25s,
      color 0.25s;
  }
  button:hover,
  button:focus-visible {
    background: var(--wine);
    color: var(--ivory);
  }
  svg {
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 1.5;
    width: 20px;
  }
  label {
    position: relative;
    display: grid;
    place-content: center;
    padding: 0 1cqw;
    min-height: 52px;
  }
  label span {
    font: 600 clamp(17px, 5.4cqw, 28px)/1.1 var(--serif);
  }
  label svg {
    width: 0.7em;
    margin-left: 0.25em;
    vertical-align: middle;
  }
  small {
    font-size: 0.78em;
    letter-spacing: 0.08em;
    color: #805123;
    font-variant-numeric: lining-nums;
    display: block;
    margin-top: 0.25em;
  }
  select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    font-size: 16px;
    opacity: 0;
    cursor: pointer;
  }
  label:focus-within {
    outline: 1px solid var(--gold);
    outline-offset: 1px;
  }
  .steps {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 9px;
    margin: 3cqw 0;
  }
  .steps i {
    width: 5px;
    height: 5px;
    transform: rotate(45deg);
    background-color: #c69958;
    transition: transform 0.3s;
  }
  .steps .active {
    background: var(--wine);
    transform: rotate(45deg) scale(1.65);
  }
  .look {
    touch-action: pan-y;
  }
  .change,
  .colours span {
    animation: revealLook 0.5s ease-out both;
  }
  h3 {
    display: grid;
    place-content: center;
    max-width: 14em;
    margin: auto;
    font: 400 5.6cqw/1.15 var(--title);
    text-transform: uppercase;
    letter-spacing: 0.085em;
    min-height: 2.3em;
    text-wrap: balance;
  }
  .illustration {
    width: 59cqw;
    aspect-ratio: 1;
    margin: 1cqw auto 5cqw;
    display: grid;
    place-items: center;
    position: relative;
  }
  .illustration:before {
    content: '';
    position: absolute;
    inset: -3%;
    border-radius: 50%;
    background: repeating-conic-gradient(#bd753e19 0deg 8deg, transparent 8deg 16deg);
    mask-image: radial-gradient(black 35%, transparent 71%);
  }
  .illustration img {
    width: 95%;
    height: auto;
    mix-blend-mode: multiply;
  }
  .eyebrow {
    color: #86522b;
  }
  .colours {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    margin: 3cqw auto 4.5cqw;
    color: #5d301d;
    font-size: clamp(12px, 3.55cqw, 19px);
  }
  .colours i {
    display: block;
    width: 10.3cqw;
    aspect-ratio: 1;
    border-radius: 50%;
    margin: 0 auto 2cqw;
    box-shadow:
      0 0 0 2px #fff5e3,
      0 0 0 3px #d8b57d,
      0 3px 6px #84532144,
      inset 0 -2px 6px #6c331c20;
  }
  p {
    max-width: 17em;
    margin: auto;
    text-wrap: balance;
    min-height: 4em;
  }
  @keyframes revealLook {
    from {
      opacity: 0.18;
      transform: translateY(8px);
    }
  }
</style>
