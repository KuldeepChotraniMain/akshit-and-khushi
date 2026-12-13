<script lang="ts">
  import Ornament from './Ornament.svelte';
  let name = $state(''),
    phone = $state(''),
    message = $state('');
  let attending = $state(true),
    guests = $state(1);
  let sending = $state(false),
    saved = $state(false),
    problem = $state('');

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (sending) return;
    problem = '';
    if (!name.trim()) {
      problem = 'Please enter your name.';
      return;
    }
    if (
      !/^\+?[\d ().-]{7,25}$/.test(phone.trim()) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, ''))
    ) {
      problem = 'Please enter a valid phone number with 7 to 15 digits.';
      return;
    }
    sending = true;
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, attending, guests: attending ? guests : 0, message })
      });
      if (response.status !== 201 || !(await response.json()).saved) throw Error();
      saved = true;
    } catch {
      problem = 'We couldn’t confirm your RSVP. Please try again.';
    } finally {
      sending = false;
    }
  }
</script>

<section class="rsvp">
  <div class="reveal">
    <Ornament />
    <h2>RSVP</h2>
    <p>Grace us with your presence.</p>
    <div class="card" aria-live="polite">
      {#if saved}
        <Ornament />
        <h3>Thank you, {name.trim()}!</h3>
        <p>
          {attending
            ? 'We look forward to celebrating with you.'
            : 'We’ll miss you and send you our love.'}
        </p>
        <Ornament />
      {:else}
        <form onsubmit={submit}>
          <fieldset disabled={sending}>
            <label>
              Guest Name<input
                required
                maxlength="100"
                autocomplete="name"
                name="name"
                bind:value={name}
              />
            </label>
            <label>
              Phone Number<input
                required
                type="tel"
                maxlength="25"
                autocomplete="tel"
                name="phone"
                bind:value={phone}
              />
            </label>
            <div class="options">
              {#each [true, false] as yes}
                <label class:selected={attending === yes}>
                  <input type="radio" name="attending" value={yes} bind:group={attending} />
                  {yes ? 'Attending' : 'Not Attending'}
                </label>
              {/each}
            </div>
            <div class="count">
              Number of Guests
              <button
                type="button"
                aria-label="Remove guest"
                disabled={!attending || guests <= 1}
                onclick={() => guests--}
              >
                −
              </button>
              <output>{attending ? guests : 0}</output>
              <button
                type="button"
                aria-label="Add guest"
                disabled={!attending || guests >= 99}
                onclick={() => guests++}
              >
                +
              </button>
            </div>
            <label>
              Wishes or Message<textarea
                name="message"
                rows="3"
                maxlength="1000"
                bind:value={message}></textarea>
            </label>
            {#if problem}<div role="alert">{problem}</div>{/if}
            <button class="submit" type="submit">{sending ? 'Sending…' : 'Send RSVP'}</button>
          </fieldset>
        </form>
      {/if}
    </div>
    <Ornament />
  </div>
</section>

<style>
  .rsvp {
    background:
      linear-gradient(#4a0512ab, #670f1dd9),
      url('/art/surround.webp') center/cover;
    color: var(--ivory);
    padding: 12cqw 7%;
  }
  .rsvp:before {
    content: '';
    position: absolute;
    inset: 0 2%;
    border-inline: 4px double #d9974a99;
    pointer-events: none;
  }
  .card {
    margin: 8cqw auto;
    padding: 6cqw;
    overflow-wrap: anywhere;
  }
  fieldset {
    border: none;
    min-width: 0;
    display: grid;
    gap: 1.05em;
    text-align: left;
    font-size: clamp(16px, 4.1cqw, 20px);
  }
  input,
  textarea,
  .options label,
  .submit {
    font: inherit;
    border: 1px solid #d9bc99;
    border-radius: 4px;
    color: inherit;
    background: #fffcf6;
    width: 100%;
    padding: 0.6em;
    display: block;
    min-height: 45px;
    margin-top: 0.35em;
  }
  textarea {
    resize: vertical;
  }
  .options,
  .count {
    display: flex;
    align-items: center;
  }
  .options {
    gap: 10px;
  }
  .options label {
    display: grid;
    place-items: center;
    padding: 0.4em 0.1em;
    margin: 0;
    text-align: center;
    cursor: pointer;
    position: relative;
  }
  .options input {
    position: absolute;
    opacity: 0;
    inset: 0;
    cursor: pointer;
    margin: 0;
  }
  .options label:focus-within {
    outline: 2px solid var(--gold);
    outline-offset: 1px;
  }
  .options .selected,
  .submit {
    background: var(--wine);
    color: white;
    border-color: var(--wine);
  }
  .count button {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #f5e4c8;
    border: 1px solid #dcba92;
    font-size: 1.16em;
  }
  .count button:first-of-type {
    margin-left: auto;
  }
  output {
    width: 2em;
    text-align: center;
    font-variant-numeric: lining-nums;
  }
  button:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .submit {
    letter-spacing: 0.05em;
    font-size: 1.1em;
  }
</style>
