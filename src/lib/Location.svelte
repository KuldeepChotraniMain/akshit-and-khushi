<script lang="ts">
  import { wedding } from './wedding';
  import Ornament from './Ornament.svelte';
  const venue = wedding.venue;
  const destination = venue ? encodeURIComponent(venue.name + ', ' + venue.address) : '';
</script>

<section class="location paper" id="location">
  <div class="reveal">
    <small class="eyebrow">Join us in Udaipur</small>
    <h2>Wedding Location</h2>
    <Ornament />
    {#if venue}
      <article class="card">
        <a
          class="place"
          href={venue.mapUrl}
          rel="noreferrer"
          target="_blank"
          aria-label={'View ' + venue.name + ' on Google'}
        >
          <svg
            viewBox="0 0 36 44"
            width="32"
            height="40"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            aria-hidden="true"
          >
            <path d="M18 42C14 37 3 25 3 17a15 15 0 1 1 30 0c0 8-11 20-15 25Z" />
            <circle cx="18" cy="17" r="6" />
          </svg>
          <h3>{venue.name}</h3>
          <address>{venue.address}</address>
        </a>
        <a
          class="gold-button"
          href={'https://www.google.com/maps/dir/?api=1&destination=' + destination}
          rel="noreferrer"
          target="_blank"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M2 9 18 2l-7 16-2-7-7-2Z" />
          </svg>
          Get directions
        </a>
      </article>
    {:else}
      <p>Venue details to follow</p>
    {/if}
  </div>
</section>

<style>
  .location {
    padding: 33cqw 9% 61cqw;
    min-height: max(86svh, 170cqw);
  }
  article {
    padding: 7cqw 4cqw;
    margin: auto;
  }
  .place {
    display: block;
    text-decoration: none;
  }
  .place:hover h3 {
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.15em;
  }
  .place svg {
    color: #a36f28;
  }
  h3 {
    font-size: 1.85em;
  }
  address {
    margin: 0.8em auto 1.4em;
    max-width: 15em;
    font-style: normal;
    text-wrap: balance;
    font-variant-numeric: lining-nums;
  }
</style>
