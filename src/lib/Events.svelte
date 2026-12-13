<script lang="ts">
  import Ornament from './Ornament.svelte';
  import { wedding, timeLabel, dateLabel, month } from './wedding';
  const days = wedding.days.map((day) => new Date(day.date));
  const start = days[0];
  const offset = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1)).getUTCDay();
  const last = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
</script>

<section class="festivities">
  <header class="reveal">
    <Ornament />
    <h2>The Celebrations</h2>
    <p>Two days of love, laughter, traditions and unforgettable memories.</p>
  </header>
  {#each wedding.days as day, index}
    <article class="agenda card reveal">
      <div class="day" class:second={index}>
        <span class="eyebrow">{dateLabel(day.date, { weekday: 'long' })}</span>
        <h3>{dateLabel(day.date, { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
      </div>
      {#each day.events as event}
        <div class="event">
          <img loading="lazy" src={'/art/' + event.art + '.webp'} alt="" width="65" height="65" />
          <div>
            {event.name}
            <time datetime={day.date + 'T' + event.time + '+05:30'}>{timeLabel(event.time)}</time>
          </div>
        </div>
      {/each}
    </article>
  {/each}
</section>

<section class="save floral">
  <div class="reveal">
    <h2>Save the Date</h2>
    <p>Straight into every guest’s calendar.</p>
    <article class="calendar card">
      <h3>{month}</h3>
      <div class="grid">
        {#each ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as letter}<small>{letter}</small>{/each}
        {#each Array(offset) as _}<span></span>{/each}
        {#each Array(last) as _, i}
          {@const active = days.some((d) => d.getUTCDate() === i + 1)}
          <span class:active aria-label={active ? i + 1 + ' ' + month : undefined}>{i + 1}</span>
        {/each}
      </div>
    </article>
    <a class="gold-button" href="/wedding.ics" download>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="16" rx="2" /><path
          d="M3 10h18M8 2v6M16 2v6M12 12v7M8.5 15.5h7"
        />
      </svg>
      Add to Calendar
    </a>
  </div>
</section>

<style>
  .festivities {
    background: linear-gradient(#f9d49c, #fff3d8 20%, #f6d69c 66%, #b96a42);
    padding: 12cqw 7% 18cqw;
  }
  header p {
    max-width: 17em;
    margin-inline: auto;
  }
  .agenda {
    margin-top: 8cqw;
    padding: 6px;
  }
  .day {
    background: var(--wine);
    color: var(--ivory);
    padding: 1em 0;
    border-radius: 5px 5px 0 0;
  }
  .second {
    background: #6a3920;
  }
  .day span {
    color: var(--champagne);
  }
  .event {
    display: flex;
    align-items: center;
    gap: 4cqw;
    width: 90%;
    margin: auto;
    text-align: left;
    padding: 0.6em 0;
    font-size: clamp(18px, 4.9cqw, 25px);
  }
  .event + .event {
    border-top: 1px solid #bc8f514f;
  }
  img {
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  .event img {
    width: 15cqw;
    height: 15cqw;
  }
  time {
    display: block;
    font-size: 0.76em;
    letter-spacing: 0.07em;
    margin-top: 3px;
    color: #784328;
    font-variant-numeric: lining-nums;
  }
  .save {
    padding: 40cqw 12% 39cqw;
    background-image: url('/art/calendar.webp');
  }
  .calendar {
    margin: 6cqw auto;
    padding: 1em;
  }
  .calendar h3 {
    margin: 0.15em 0 0.5em;
    font-variant-numeric: lining-nums;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    align-items: center;
    gap: 0.3em 0;
    font-size: 1.05em;
    font-variant-numeric: lining-nums;
  }
  .grid span,
  .grid small {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
  }
  .grid small {
    font: 500 0.65em var(--title);
    color: #895527;
    border-bottom: 1px solid #d4b581;
  }
  .active {
    background: var(--wine);
    color: white;
    border-radius: 50%;
    box-shadow:
      0 0 0 1px #ffeab8 inset,
      0 0 8px #efa32a77;
  }
</style>
