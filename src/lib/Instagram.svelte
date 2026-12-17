<script lang="ts">
  import { tick } from 'svelte';
  import { couple, wedding } from './wedding';

  let { pauseMusic }: { pauseMusic: () => () => void } = $props();

  type Photo = { src: string; alt: string };
  type Post = Photo & {
    thumbnail?: string;
    photos?: Photo[];
    video?: string;
    title?: string;
    detail?: string;
    engagement?: { likes: number; comments: number; reposts?: number; shares?: number };
  };

  const handle = 'akshitfoundhiskhushi';
  const profile = `https://www.instagram.com/${handle}/`;
  const stats = [
    { label: 'posts', count: 5 },
    { label: 'followers', count: 102 },
    { label: 'following', count: 2 }
  ];
  const birthdayPhotos = [
    { src: '/instagram/birthday.webp', alt: 'Khushi holding her birthday cake beside balloons' },
    {
      src: '/instagram/birthday-2.webp',
      alt: 'Khushi and Akshit smiling beside the birthday sign'
    },
    {
      src: '/instagram/birthday-3.webp',
      alt: 'Khushi posing in front of the birthday decorations'
    },
    { src: '/instagram/birthday-4.webp', alt: 'Akshit looking at Khushi as she smiles' },
    {
      src: '/instagram/birthday-5.webp',
      alt: 'Khushi and Akshit together in front of the balloons'
    }
  ];
  const posts: Post[] = [
    {
      src: '/instagram/cake.webp',
      alt: 'Celebration cake surrounded by white flowers',
      video: '/instagram/forever-has-a-date.mp4',
      title: 'And just like that, forever has a date!',
      detail: 'Hamza Malik, Zain Zohaib · Alfaaz',
      engagement: { likes: 706, comments: 30, reposts: 19, shares: 379 }
    },
    {
      src: '/instagram/celebration.webp',
      alt: 'Family and friends gathered around the couple',
      video: '/instagram/wedding-festivities.mp4',
      title: 'And so, the wedding festivities begin',
      detail: 'Udaipur, Rajasthan',
      engagement: { likes: 149, comments: 4, reposts: 8, shares: 15 }
    },
    {
      ...birthdayPhotos[0],
      thumbnail: '/instagram/birthday-thumb.webp',
      photos: birthdayPhotos,
      engagement: { likes: 336, comments: 25 }
    },
    {
      src: '/instagram/sparklers.webp',
      alt: 'Khushi holding a sparkler on Diwali',
      video: '/instagram/last-diwali-at-home.mp4',
      title: 'Last Diwali at home',
      detail: 'Kalyani Chauhan · Babul',
      engagement: { likes: 165, comments: 7, reposts: 7, shares: 20 }
    },
    {
      src: wedding.crest,
      alt: 'Akshit and Khushi’s illustrated wedding monogram',
      engagement: { likes: 74, comments: 8, reposts: 7 }
    }
  ];

  let viewer: HTMLDialogElement;
  let video = $state<HTMLVideoElement>();
  let selectedPost = $state<Post>();
  let photoTrack = $state<HTMLDivElement>();
  let photoIndex = $state(0);
  let paused = $state(true);
  let muted = $state(false);
  let reactions = $state({ liked: false, saved: false });
  let shareStatus = $state('');
  let shareUrl = $state('');
  let resumeMusic: (() => void) | undefined;

  function reactionKey(src: string, reaction: keyof typeof reactions) {
    return `wedding-post:${src}:${reaction}`;
  }

  async function openPost(post: Post) {
    photoIndex = 0;
    selectedPost = post;
    reactions = { liked: false, saved: false };
    try {
      reactions.liked = localStorage.getItem(reactionKey(post.src, 'liked')) === 'true';
      reactions.saved = localStorage.getItem(reactionKey(post.src, 'saved')) === 'true';
    } catch {
      // The open post can still be liked or saved if storage is blocked.
    }
    if (post.video) resumeMusic = pauseMusic();
    viewer.showModal();
    if (post.video) {
      await tick();
      // Visitors can use Play if the browser blocks automatic playback.
      await video?.play().catch(() => {});
    }
  }

  function showPhoto(index: number) {
    if (!photoTrack || index < 0 || index >= photoTrack.children.length) return;
    photoIndex = index;
    photoTrack.scrollLeft = index * photoTrack.clientWidth;
  }

  function navigatePhotos(event: KeyboardEvent) {
    if (photoTrack && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  function closePost() {
    video?.pause();
    selectedPost = undefined;
    shareStatus = '';
    shareUrl = '';
    resumeMusic?.();
    resumeMusic = undefined;
  }

  function toggleReaction(reaction: keyof typeof reactions) {
    if (!selectedPost) return;
    reactions[reaction] = !reactions[reaction];
    try {
      const key = reactionKey(selectedPost.src, reaction);
      if (reactions[reaction]) localStorage.setItem(key, 'true');
      else localStorage.removeItem(key);
    } catch {
      // Keep the current selection even when storage is unavailable.
    }
  }

  async function shareInvitation() {
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${couple} | Wedding Invitation`, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      if (viewer.open) shareStatus = 'Invitation link copied.';
    } catch {
      if (viewer.open) shareUrl = url;
    }
  }
</script>

<section class="instagram floral" aria-labelledby="instagram-title">
  <div class="profile-card reveal">
    <header class="card-header">
      <h2 id="instagram-title">Instagram</h2>
      <a class="handle" href={profile} target="_blank" rel="noreferrer">@{handle}</a>
    </header>

    <div class="profile-details">
      <div class="profile-top">
        <img
          class="avatar"
          src="/photos/lakeside.webp"
          alt=""
          width="88"
          height="88"
          loading="lazy"
        />
        <dl class="stats">
          {#each stats as { label, count } (label)}
            <div>
              <dt>{label}</dt>
              <dd>{count}</dd>
            </div>
          {/each}
        </dl>
      </div>

      <div class="bio">
        <p><strong>{couple}</strong> 💗</p>
        <p>Counting down to 26.01.2027 ✨</p>
        <p>#AkshitFoundHisKhushi</p>
        <p>
          Managed by
          <a href="https://www.instagram.com/socialmyevents/" target="_blank" rel="noreferrer">
            @socialmyevents
          </a>
        </p>
      </div>

      <div class="actions">
        <a class="follow" href={profile} target="_blank" rel="noreferrer">Follow</a>
        <a href={`https://ig.me/m/${handle}`} target="_blank" rel="noreferrer">Message</a>
      </div>
    </div>

    <div class="media-header">
      <h3>Posts</h3>
      <a href={`${profile}reels/`} target="_blank" rel="noreferrer">
        Reels <span aria-hidden="true">↗</span>
      </a>
    </div>

    <ul class="photo-grid" aria-label="Wedding posts">
      {#each posts as post (post.src)}
        <li>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={post.video
              ? `Play ${post.title}`
              : post.photos
                ? 'Open birthday photos'
                : undefined}
            onclick={() => openPost(post)}
          >
            <img src={post.thumbnail ?? post.src} alt={post.alt} loading="lazy" />
            {#if post.video}<span class="play-badge" aria-hidden="true">▶</span>{/if}
            {#if post.photos}<span class="play-badge" aria-hidden="true">▣</span>{/if}
          </button>
        </li>
      {/each}
    </ul>
  </div>

  <dialog
    class="post-viewer"
    bind:this={viewer}
    aria-label="Instagram post"
    onclose={closePost}
    onkeydown={navigatePhotos}
  >
    <form method="dialog" class="viewer-header">
      <button aria-label="Back to posts">Back</button>
      <strong>Post</strong>
    </form>
    {#if selectedPost}
      <div class="viewer-profile">
        <img class="avatar" src="/photos/lakeside.webp" alt="" width="44" height="44" />
        <div class="viewer-account">
          <strong>{handle}</strong>
          {#if selectedPost.detail}<p>{selectedPost.detail}</p>{/if}
        </div>
        <a href={profile} target="_blank" rel="noreferrer">Follow</a>
      </div>

      <div class="viewer-media">
        {#if selectedPost.video}
          <!-- svelte-ignore a11y_media_has_caption (The supplied reel has no caption file) -->
          <video
            bind:this={video}
            bind:paused
            bind:muted
            src={selectedPost.video}
            poster={selectedPost.src}
            aria-label={selectedPost.title}
            playsinline
          ></video>
          <button
            type="button"
            class="media-button play-toggle"
            aria-label={paused ? 'Play' : 'Pause'}
            onclick={() => (paused = !paused)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {#if paused}<path d="m9 5 11 7-11 7Z" />{:else}<path d="M9 6v12m6-12v12" />{/if}
            </svg>
          </button>
          <button
            type="button"
            class="media-button sound-toggle"
            aria-label={muted ? 'Unmute' : 'Mute'}
            onclick={() => (muted = !muted)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 5 6 9H3v6h3l5 4Z" />
              {#if muted}<path d="m16 9 6 6m0-6-6 6" />{:else}<path
                  d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"
                />{/if}
            </svg>
          </button>
        {:else if selectedPost.photos}
          <div
            class="photo-track"
            role="region"
            aria-label="Birthday photo carousel"
            bind:this={photoTrack}
            onscroll={({ currentTarget }) => {
              if (currentTarget.clientWidth) {
                photoIndex = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth);
              }
            }}
          >
            {#each selectedPost.photos as photo (photo.src)}
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            {/each}
          </div>
          <button
            class="media-button carousel-arrow previous-photo"
            type="button"
            aria-label="Previous photo"
            disabled={photoIndex === 0}
            onclick={() => showPhoto(photoIndex - 1)}
          >
            ‹
          </button>
          <button
            class="media-button carousel-arrow next-photo"
            type="button"
            aria-label="Next photo"
            disabled={photoIndex === selectedPost.photos.length - 1}
            onclick={() => showPhoto(photoIndex + 1)}
          >
            ›
          </button>
          <div class="photo-dots" role="group" aria-label="Choose birthday photo">
            {#each selectedPost.photos as photo, index (photo.src)}
              <button
                type="button"
                aria-label={`Photo ${index + 1} of ${selectedPost.photos.length}`}
                aria-current={index === photoIndex ? 'true' : undefined}
                onclick={() => showPhoto(index)}
              ></button>
            {/each}
          </div>
        {:else}
          <img src={selectedPost.src} alt={selectedPost.alt} />
        {/if}
      </div>

      <div class="post-actions" role="group" aria-label="Post actions">
        <button
          type="button"
          aria-label="Like"
          aria-pressed={reactions.liked}
          onclick={() => toggleReaction('liked')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 21 3.9 13A5.3 5.3 0 0 1 12 6.2a5.3 5.3 0 0 1 8.1 6.8Z" />
          </svg>
          {#if selectedPost.engagement}<span>
              {selectedPost.engagement.likes + Number(reactions.liked)}
            </span>{/if}
        </button>
        <a href={profile} target="_blank" rel="noreferrer" aria-label="Comment on Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 0 1 9 9c0 1.6-.4 3-1.1 4.3l1.1 4.7-4.7-1.1A9 9 0 1 1 12 3Z" />
          </svg>
          {#if selectedPost.engagement}<span>{selectedPost.engagement.comments}</span>{/if}
        </a>
        <a href={profile} target="_blank" rel="noreferrer" aria-label="Repost on Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 14V9a4 4 0 0 1 4-4h10m-4-4 4 4-4 4m6 1v5a4 4 0 0 1-4 4H6m4-4-4 4 4 4" />
          </svg>
          {#if selectedPost.engagement?.reposts !== undefined}<span>
              {selectedPost.engagement.reposts}
            </span>{/if}
        </a>
        <button type="button" aria-label="Share invitation" onclick={shareInvitation}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m3 10 18-7-7 18-3.7-7.3L3 10Zm7.3 3.7L21 3" />
          </svg>
          {#if selectedPost.engagement?.shares !== undefined}<span>
              {selectedPost.engagement.shares}
            </span>{/if}
        </button>
        <button
          class="save-post"
          type="button"
          aria-label="Save post"
          aria-pressed={reactions.saved}
          onclick={() => toggleReaction('saved')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4Z" /></svg>
        </button>
      </div>
      {#if shareStatus}<p class="share-feedback" role="status">{shareStatus}</p>{/if}
      {#if shareUrl}
        <label class="share-feedback">
          Copy invitation link
          <input readonly value={shareUrl} onfocus={(event) => event.currentTarget.select()} />
        </label>
      {/if}
    {/if}
  </dialog>
</section>

<style>
  .instagram {
    padding: 32cqw 3% 35cqw;
  }
  .profile-card {
    --divider: #ddcec3;
    --muted: #72564a;
    border: 1px solid var(--gold);
    border-radius: 16px;
    overflow: hidden;
    color: var(--night);
    background: #fcf6ed;
    box-shadow: 0 8px 28px #25071180;
    font:
      0.83em/1.4 system-ui,
      sans-serif;
    text-align: left;
  }
  .card-header {
    padding: 1em 1.15em;
    border-bottom: 1px solid var(--divider);
  }
  h2 {
    color: var(--wine);
    font-size: clamp(27px, 7cqw, 38px);
  }
  .handle {
    display: inline-block;
    margin-top: 0.2em;
    font-weight: 650;
    overflow-wrap: anywhere;
    text-decoration: none;
  }
  .profile-details {
    padding: 1.2em 1.15em;
  }
  .profile-top {
    display: grid;
    grid-template-columns: clamp(58px, 21cqw, 96px) minmax(0, 1fr);
    align-items: center;
    gap: clamp(10px, 4cqw, 24px);
  }
  .avatar {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    border: 1px solid var(--gold);
    border-radius: 50%;
    object-fit: cover;
    object-position: center 55%;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.25em;
    text-align: center;
  }
  .stats div {
    display: flex;
    flex-direction: column-reverse;
  }
  .stats div + div {
    border-left: 1px solid var(--divider);
  }
  .stats dt {
    color: var(--muted);
    font-size: 0.83em;
  }
  .stats dd {
    margin: 0;
    font-size: 1.12em;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .bio {
    margin-top: 1em;
    overflow-wrap: anywhere;
  }
  .bio a,
  .media-header a {
    color: var(--wine);
    text-decoration: none;
  }
  .actions {
    display: flex;
    gap: 0.5em;
    margin-top: 1em;
  }
  .actions a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    padding: 0.4em 1em;
    border-radius: 8px;
    background: #eee0d6;
    font-weight: 650;
    text-decoration: none;
  }
  .actions .follow {
    flex: 1;
    background: var(--wine);
    color: var(--ivory);
  }
  .actions a:hover {
    filter: brightness(1.16);
  }
  .media-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-inline: 1.15em;
    border-top: 1px solid var(--divider);
    border-bottom: 1px solid var(--divider);
  }
  .media-header h3,
  .media-header a {
    display: flex;
    align-items: center;
    gap: 0.4em;
    min-height: 44px;
    font: inherit;
    font-weight: 650;
  }
  .handle:hover,
  .bio a:hover,
  .media-header a:hover {
    text-decoration: underline;
  }
  .photo-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2px;
    list-style: none;
  }
  .photo-grid button {
    display: block;
    position: relative;
    width: 100%;
  }
  .photo-grid button:focus-visible {
    outline-offset: -3px;
  }
  .photo-grid img {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
  }
  .play-badge {
    position: absolute;
    top: 6px;
    right: 6px;
    display: grid;
    place-items: center;
    width: 24px;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #250711d9;
    color: var(--ivory);
    font-size: 0.76em;
  }
  .post-viewer {
    inset: 0;
    width: min(calc(100% - 12px), 29rem);
    max-height: calc(100dvh - 12px);
    margin: auto;
    border: 1px solid var(--gold);
    border-radius: 16px;
    background: #fcf6ed;
    color: var(--night);
    font:
      14px/1.4 system-ui,
      sans-serif;
    text-align: left;
    overscroll-behavior: contain;
  }
  .post-viewer::backdrop {
    background: #250711d9;
  }
  .viewer-header {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    min-height: 50px;
    padding: 0 12px;
    border-bottom: 1px solid #ddcec3;
    color: var(--wine);
  }
  .viewer-header strong {
    font: 600 26px/1.1 var(--serif);
  }
  .viewer-header button {
    display: flex;
    align-items: center;
    gap: 0.4em;
    justify-self: start;
    min-height: 44px;
    padding: 0 5px;
    font-weight: 650;
  }
  .viewer-header button::before {
    content: '';
    width: 7px;
    height: 7px;
    border-bottom: 1.5px solid currentColor;
    border-left: 1.5px solid currentColor;
    transform: rotate(45deg);
  }
  .viewer-profile {
    display: grid;
    grid-template-columns: 44px minmax(0, 1fr) auto;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--gold);
  }
  .viewer-account strong {
    overflow-wrap: anywhere;
  }
  .viewer-account p {
    color: #72564a;
    font-size: 12px;
  }
  .viewer-profile a {
    display: grid;
    place-items: center;
    min-height: 44px;
    padding: 0 10px;
    border: 1px solid #ddcec3;
    border-radius: 8px;
    color: var(--wine);
    font-weight: 700;
    text-decoration: none;
  }
  .viewer-media {
    position: relative;
    background: var(--night);
  }
  .viewer-media img,
  .viewer-media video {
    display: block;
    max-width: 100%;
    max-height: max(130px, calc(100dvh - 12rem));
    margin-inline: auto;
    object-fit: contain;
  }
  .photo-track {
    display: flex;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }
  .photo-track img {
    flex: 0 0 100%;
    width: 100%;
    aspect-ratio: 1200 / 1387;
    scroll-snap-align: start;
  }
  .carousel-arrow {
    top: 50%;
    bottom: auto;
    transform: translateY(-50%);
    font:
      28px/1 system-ui,
      sans-serif;
  }
  .carousel-arrow:disabled {
    visibility: hidden;
  }
  .previous-photo {
    left: 10px;
  }
  .next-photo {
    right: 10px;
  }
  .photo-dots {
    position: absolute;
    bottom: 8px;
    left: 50%;
    display: flex;
    padding-inline: 4px;
    border: 1px solid var(--gold);
    border-radius: 24px;
    background: #250711d9;
    transform: translateX(-50%);
  }
  .photo-dots button {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
  }
  .photo-dots button::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ivory);
    opacity: 0.55;
  }
  .photo-dots [aria-current='true']::before {
    background: var(--champagne);
    opacity: 1;
  }
  .viewer-media video {
    width: 100%;
    aspect-ratio: 9 / 16;
  }
  .media-button {
    position: absolute;
    bottom: 10px;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border: 1px solid var(--gold);
    border-radius: 50%;
    background: #250711d9;
    color: var(--ivory);
  }
  .play-toggle {
    left: 10px;
  }
  .sound-toggle {
    right: 10px;
  }
  .media-button svg,
  .post-actions svg {
    width: 22px;
    height: 22px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.65;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .post-actions {
    display: flex;
    align-items: center;
    gap: clamp(2px, 1vw, 8px);
    padding: 4px 8px;
    border-top: 1px solid var(--gold);
    background: #f2e6d9;
    color: var(--wine);
  }
  .post-actions button,
  .post-actions a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    min-width: 44px;
    min-height: 44px;
    padding-inline: 4px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 650;
    text-decoration: none;
  }
  .post-actions [aria-pressed='true'] svg {
    fill: currentColor;
  }
  .save-post {
    margin-inline-start: auto;
  }
  .post-actions button:hover,
  .post-actions a:hover,
  .viewer-profile a:hover {
    background: #ead9ca;
  }
  .share-feedback {
    display: block;
    padding: 8px 12px 12px;
    color: var(--wine);
  }
  .share-feedback input {
    width: 100%;
    margin-top: 4px;
    padding: 6px;
    border: 1px solid var(--gold);
    border-radius: 4px;
    font: inherit;
  }
</style>
