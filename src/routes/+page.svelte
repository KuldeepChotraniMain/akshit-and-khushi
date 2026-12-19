<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { page } from '$app/state';
  import { wedding, dates, couple } from '#lib/wedding.ts';
  import Doors from '#lib/Doors.svelte';
  import Intro from '#lib/Intro.svelte';
  import Ambience from '#lib/Ambience.svelte';
  import Ornament from '#lib/Ornament.svelte';
  import Events from '#lib/Events.svelte';
  import Location from '#lib/Location.svelte';
  import Story from '#lib/Story.svelte';
  import Instagram from '#lib/Instagram.svelte';
  import Rsvp from '#lib/Rsvp.svelte';
  import './site.css';

  const title = couple + ' | Wedding Invitation';
  const description =
    'Celebrate the wedding of ' +
    wedding.groom.name +
    ' and ' +
    wedding.bride.name +
    ' on ' +
    dates +
    '.';
  const colors = Object.entries(wedding.colors)
    .map(([key, value]) => '--' + key + ':' + value)
    .join(';');
  let opening = $state(false);
  let opened = $state(false);
  let invitation: HTMLDivElement;
  let music: Ambience;
  let observer: IntersectionObserver;

  function open() {
    if (opening) return;
    music.start();
    opening = true;
  }
  async function enter() {
    opened = true;
    await tick();
    invitation.focus({ preventScroll: true });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  onMount(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add('seen');
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: '0px 0px -5% 0px' }
    );
    return () => {
      observer.disconnect();
    };
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="theme-color" content={wedding.colors.night} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={page.url.origin + '/'} />
  <meta property="og:image" content={page.url.origin + '/preview.jpg'} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={title} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="world" style={colors}>
  <div class="surround" aria-hidden="true"></div>
  <div class="dust" aria-hidden="true">
    {#each Array(73) as _, i}
      <i
        style={'left:' +
          ((i * 47.31) % 100) +
          '%;top:' +
          ((i * i * 13.2) % 103) +
          '%;animation-delay:-' +
          ((i * 1.73) % 9) +
          's;animation-duration:' +
          (6 + (i % 7)) +
          's;--size:' +
          (1 + (i % 3) * 0.7) +
          'px'}
      ></i>
    {/each}
  </div>
  <main>
    <Ambience bind:this={music} />
    {#if !opened}<Doors {open} {opening} {enter} />{/if}
    <div inert={!opened} tabindex="-1" class="invitation" bind:this={invitation}>
      <Intro visible={opened} {opening} />
      {#if opened}
        <section id="families" class="families floral">
          <div class="reveal">
            <small class="eyebrow">With the blessings of</small>
            <h2>Our Families</h2>
            <Ornament />
          </div>
          {#each [wedding.groom, wedding.bride] as person, index}
            <div class="family reveal">
              {#if index}<div class="and">And</div>{/if}
              <small class="eyebrow">The {index ? 'Bride' : 'Groom'}</small>
              <h3>{person.name}</h3>
              <em>Grand {index ? 'D/o' : 'S/o'}</em>
              {person.grandparents}
              <em>{index ? 'D/o' : 'S/o'}</em>
              {person.parents}
            </div>
          {/each}
        </section>
        <Events />
        <Location />
        <Story />
        <Instagram pauseMusic={() => music.pauseForVideo()} />
        <Rsvp />
        <section class="thanks floral">
          <div class="reveal">
            <h2>Thank You</h2>
            <Ornament />
            <p>We feel truly blessed to have you be a part of our celebration.</p>
            <p>
              Your love, blessings and presence will make our special moments even more memorable.
            </p>
            <em>With Love,</em>
            <strong>{#if couple.startsWith('A')}<span class="signature-initial">A<svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                >
                  <path d="M89 9C68 23 42 74 23 84C10 91 1 83 7 76C11 72 16 77 12 80C9 86 22 86 32 75C49 56 70 21 88 7Z" />
                  <path d="M88 7Q92 5 91 10C85 30 70 66 72 79C73 88 82 81 89 72L90 74C78 91 61 94 62 79C63 64 78 29 88 7Z" />
                  <path d="M27 61C24 49 48 55 64 54Q82 54 90 49C84 60 54 58 39 57Q30 56 27 61Z" />
                </svg></span>{couple.slice(1)}{:else}{couple}{/if}</strong>
            <img
              class="crest"
              loading="lazy"
              src={wedding.crest}
              width="720"
              height="720"
              alt="A &amp; K with two peacocks"
            />
            <div>{wedding.hashtag}</div>
            <a
              class="gold-button"
              target="_blank"
              rel="noreferrer"
              href={'https://wa.me/?text=' +
                encodeURIComponent(description + ' ' + page.url.origin + '/')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                stroke-width="1.7"
                aria-hidden="true"
              >
                <path d="M4 17a10 10 0 1 1 3 3l-5 2z" />
                <path
                  fill="currentColor"
                  stroke="none"
                  d="M8 6c-3 1-2 5 1 8s7 5 9 1l-3-2-2 1q-3-1-4-4l1-1-1-3z"
                />
              </svg>
              Share on WhatsApp
            </a>
          </div>
          <footer class="create-yours">
            <h3>Create Yours</h3>
            <div>Contact: <a href="https://socialmyevents.com">socialmyevents.com</a></div>
          </footer>
        </section>
      {/if}
    </div>
  </main>
</div>
