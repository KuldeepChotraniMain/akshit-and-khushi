import sharp from 'sharp';
import { test, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [430, 932],
  [1440, 900],
  [844, 390]
]) {
  test('invitation at ' + width + '×' + height, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: width === 390 ? 'no-preference' : 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const overflow = () => page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(await overflow()).toBe(false);
    await page.getByLabel('Play music').click();
    await page.getByLabel('Pause music').click();
    await page.locator('.gate').click();
    await expect(page.locator('.gate')).toHaveCount(0);
    await expect(page.locator('h1')).toContainText('Akshit Dani');
    await page.getByRole('link', { name: 'Scroll' }).click();
    await expect(page.locator('.families')).toBeInViewport();
    await page.getByRole('button', { name: /Tap to break/ }).click();
    await expect(page.locator('.letter article')).toContainText('the beginning of our forever');
    await expect(page.locator('h2')).toHaveText([
      'Our Families',
      'A Sealed Note',
      'The Celebrations',
      'Save the Date',
      'Dress Code',
      'Wedding Location',
      'Our Story',
      'Instagram',
      'RSVP',
      'Thank You'
    ]);
    await expect(page.locator('time')).toHaveText([
      '9:00 AM',
      '1:00 PM',
      '2:00 PM',
      '6:00 PM',
      '9:00 AM',
      '10:15 AM',
      '1:00 PM',
      '6:00 PM'
    ]);
    await expect(page.locator('.grid .active')).toHaveText(['25', '26']);
    const result = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Add to Calendar' }).click();
    const ics = readFileSync(await (await result).path(), 'utf8').replace(/\r\n /g, '');
    expect(ics.match(/BEGIN:VEVENT/g)?.length).toBe(2);
    expect(ics).toContain('DTSTART;VALUE=DATE:20270125');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270126');
    expect(ics).toContain('DTEND;VALUE=DATE:20270127');
    expect(ics).toContain('10:15 AM · Barat Swagat');
    for (const el of await page.locator('.reveal').all()) {
      await el.scrollIntoViewIfNeeded();
      await expect(el).toHaveCSS('opacity', '1');
    }
    await expect(page.locator('.thanks a')).toHaveAttribute('href', /^https:\/\/wa.me\//);
    expect(await overflow()).toBe(false);
    expect(errors).toEqual([]);
  });
}

test('RSVP validation, failure recovery and durable attendance records', async ({
  page,
  request
}) => {
  expect((await request.post('/api/rsvp', { data: { name: 'Blank' } })).status()).toBe(400);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const attending of [true, false]) {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.gate').click();
    await page.getByLabel('Guest Name').fill('Test Guest');
    await page.getByLabel('Phone Number').fill('abc1234');
    await page.locator('.submit').click();
    await expect(page.getByRole('alert')).toContainText('valid phone');
    await page.getByLabel('Phone Number').fill('+1 202 555 0112');
    await page.getByLabel('Wishes or Message').fill('Congratulations!');
    if (!attending) await page.getByLabel('Not Attending').check();
    else await page.getByLabel('Add guest').click();
    await page.route('**/api/rsvp', (route) => route.fulfill({ status: 503 }), { times: 1 });
    await page.locator('.submit').click();
    await expect(page.getByRole('alert')).toContainText('try again');
    await expect(page.getByLabel('Guest Name')).toHaveValue('Test Guest');
    const response = page.waitForResponse('**/api/rsvp');
    await page.locator('.submit').click();
    expect((await response).status()).toBe(201);
    await expect(page.locator('.rsvp h3')).toHaveText('Thank you, Test Guest!');
    const db = new DatabaseSync('test-results/responses.sqlite', { readOnly: true });
    expect(db.prepare('SELECT * FROM rsvps ORDER BY id DESC LIMIT 1').get()).toMatchObject({
      name: 'Test Guest',
      phone: '+1 202 555 0112',
      guests: attending ? 2 : 0,
      attending: Number(attending),
      message: 'Congratulations!'
    });
    db.close();
  }
});

test('one continuous entrance with music, function-specific attire, directions and photos', async ({
  page
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    const gate = document.querySelector('.gate')!;
    const arch = gate.querySelector('.architecture')!;
    const frames: { size: number; opacity: number }[] = [];
    Object.assign(window, { framesSeen: frames });
    function sample() {
      if (!gate.isConnected) return;
      frames.push({
        size: arch.getBoundingClientRect().width,
        opacity: Number(getComputedStyle(arch).opacity)
      });
      requestAnimationFrame(sample);
    }
    sample();
  });
  await page.locator('.gate').click();
  await expect(page.getByLabel('Pause music')).toBeVisible();
  await expect(page.locator('.gate')).toHaveCount(0);
  const frames = await page.evaluate(
    () => (window as Window & { framesSeen?: { size: number; opacity: number }[] }).framesSeen!
  );
  expect(frames.length).toBeGreaterThan(4);
  expect(frames.at(-1)!.opacity).toBeLessThan(0.1);
  for (let i = 1; i < frames.length; i++) {
    expect(frames[i].size).toBeGreaterThanOrEqual(frames[i - 1].size - 0.1);
    expect(frames[i].opacity).toBeLessThanOrEqual(frames[i - 1].opacity + 0.001);
  }
  const status = await page
    .locator('audio')
    .evaluate((a: HTMLAudioElement) => ({ t: a.currentTime, loop: a.loop, duration: a.duration }));
  expect(status.t).toBeGreaterThan(0);
  expect(status.loop).toBe(true);
  expect(status.duration).toBeCloseTo(230, 0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const attire = page.locator('.attire');
  const picker = attire.getByRole('combobox');
  await expect(picker).toHaveValue('0');
  await expect(attire.locator('label span')).toHaveText('Haldi Carnival');
  await expect(attire.locator('.colours')).toContainText('Yellow');
  const schedule = await page
    .locator('.event > div')
    .evaluateAll((els) => els.map((el) => el.firstChild?.textContent?.trim()));
  for (let i = 0; i < 8; i++) {
    await expect(attire.locator('label span')).toHaveText(schedule[i]!);
    await expect(attire.locator('img')).toHaveAttribute('src', '/attire/' + i + '.webp');
    await expect(attire.locator('.colours span')).toHaveCount(5);
    await attire.locator('img').scrollIntoViewIfNeeded();
    await attire.locator('img').evaluate((el: HTMLImageElement) => el.decode());
    await attire.getByLabel('Next function').click();
  }
  await expect(picker).toHaveValue('0');
  await attire.getByLabel('Previous function').click();
  await expect(picker).toHaveValue('7');
  await picker.selectOption({ label: 'Phere' });
  await expect(attire.locator('h3')).toHaveText('Traditional Indian attire');
  await expect(page.locator('.location')).toContainText('Rupis Resort');
  await expect(page.locator('.place')).toHaveAttribute(
    'href',
    'https://share.google/1dZx8yuMZP0HpJ7mI'
  );
  await expect(page.getByText('Get directions')).toHaveAttribute(
    'href',
    /destination=Rupis%20Resort/
  );
  const ics = (await (await page.request.get('/wedding.ics')).text()).replace(/\r\n /g, '');
  expect(ics.match(/LOCATION:Rupis Resort/g)?.length).toBe(2);
  const story = page
    .locator('.story')
    .filter({ has: page.getByRole('heading', { name: 'Our Story' }) });
  const instagram = page.getByRole('region', { name: 'Instagram' });
  await expect(instagram.getByRole('link', { name: 'Follow' })).toHaveAttribute(
    'href',
    'https://www.instagram.com/akshitfoundhiskhushi/'
  );
  await expect(instagram.getByRole('link', { name: 'Message' })).toHaveAttribute(
    'href',
    'https://ig.me/m/akshitfoundhiskhushi'
  );
  await expect(instagram.getByRole('link', { name: 'Reels' })).toHaveAttribute(
    'href',
    'https://www.instagram.com/akshitfoundhiskhushi/reels/'
  );
  const postButtons = instagram.getByRole('list', { name: 'Wedding posts' }).getByRole('button');
  const postViewer = instagram.getByRole('dialog', { name: 'Instagram post' });
  await expect(postButtons).toHaveCount(5);
  const invitationUrl = page.url();
  const [firstPost, secondPost, birthdayPost, diwaliPost, monogramPost] = await postButtons.all();
  await firstPost.click();
  const reel = postViewer.getByLabel('And just like that, forever has a date!');
  await expect(reel).toHaveAttribute('src', '/instagram/forever-has-a-date.mp4');
  await expect(reel).toHaveJSProperty('paused', false);
  await expect
    .poll(() => reel.evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  await expect(page.locator('audio')).toHaveJSProperty('paused', true);
  await expect(postViewer.getByText('Hamza Malik, Zain Zohaib · Alfaaz')).toBeVisible();
  await postViewer.getByRole('button', { name: 'Mute', exact: true }).click();
  await expect(reel).toHaveJSProperty('muted', true);
  await postViewer.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(reel).toHaveJSProperty('paused', true);
  await postViewer.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(reel).toHaveJSProperty('paused', false);
  const postActions = postViewer.getByRole('group', { name: 'Post actions' });
  const like = postActions.getByRole('button', { name: 'Like', exact: true });
  const save = postActions.getByRole('button', { name: 'Save post' });
  await expect(like).toHaveText('706');
  await like.click();
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(like).toHaveText('707');
  await save.click();
  await expect(save).toHaveAttribute('aria-pressed', 'true');
  await expect(postActions.getByRole('link', { name: 'Comment on Instagram' })).toHaveAttribute(
    'href',
    'https://www.instagram.com/akshitfoundhiskhushi/'
  );
  await expect(postActions.getByRole('link', { name: 'Repost on Instagram' })).toHaveText('19');
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await expect(reel).toHaveCount(0);
  await expect(page.locator('audio')).toHaveJSProperty('paused', false);
  await expect(firstPost).toBeFocused();
  await secondPost.click();
  const secondReel = postViewer.getByLabel('And so, the wedding festivities begin');
  await expect(secondReel).toHaveAttribute('src', '/instagram/wedding-festivities.mp4');
  await expect
    .poll(() => secondReel.evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  await expect(postViewer.getByText('Udaipur, Rajasthan')).toBeVisible();
  await expect(like).toHaveText('149');
  await expect(like).toHaveAttribute('aria-pressed', 'false');
  await expect(save).toHaveAttribute('aria-pressed', 'false');
  await expect(postActions.getByRole('link', { name: 'Comment on Instagram' })).toHaveText('4');
  await expect(postActions.getByRole('link', { name: 'Repost on Instagram' })).toHaveText('8');
  await expect(postActions.getByRole('button', { name: 'Share invitation' })).toHaveText('15');
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await expect(secondReel).toHaveCount(0);
  await birthdayPost.click();
  const carousel = postViewer.getByRole('region', { name: 'Birthday photo carousel' });
  const photos = carousel.getByRole('img');
  const photoDots = postViewer
    .getByRole('group', { name: 'Choose birthday photo' })
    .getByRole('button');
  await expect(photos).toHaveCount(5);
  await expect(like).toHaveText('336');
  await expect(postActions.getByRole('link', { name: 'Comment on Instagram' })).toHaveText('25');
  await expect(photoDots.first()).toHaveAttribute('aria-current', 'true');
  await postViewer.getByRole('button', { name: 'Next photo' }).click();
  await expect(photoDots.nth(1)).toHaveAttribute('aria-current', 'true');
  await postViewer.getByRole('button', { name: 'Next photo' }).press('ArrowLeft');
  await expect(photoDots.first()).toHaveAttribute('aria-current', 'true');
  await photoDots.last().click();
  await expect(photoDots.last()).toHaveAttribute('aria-current', 'true');
  await expect(photos.last()).toBeInViewport();
  await photos.last().evaluate((photo: HTMLImageElement) => photo.decode());
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await birthdayPost.click();
  await expect(photoDots.first()).toHaveAttribute('aria-current', 'true');
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await diwaliPost.click();
  const diwaliReel = postViewer.getByLabel('Last Diwali at home');
  await expect(diwaliReel).toHaveAttribute('src', '/instagram/last-diwali-at-home.mp4');
  await expect
    .poll(() => diwaliReel.evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeGreaterThan(0);
  await expect(postViewer.getByText('Kalyani Chauhan · Babul')).toBeVisible();
  await expect(like).toHaveText('165');
  await expect(postActions.getByRole('link', { name: 'Comment on Instagram' })).toHaveText('7');
  await expect(postActions.getByRole('link', { name: 'Repost on Instagram' })).toHaveText('7');
  await expect(postActions.getByRole('button', { name: 'Share invitation' })).toHaveText('20');
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await expect(diwaliReel).toHaveCount(0);
  await expect(diwaliPost).toBeFocused();
  await monogramPost.click();
  await expect(postViewer.locator('.viewer-media img')).toHaveAttribute(
    'src',
    '/photos/peacocks.webp'
  );
  await postViewer.getByRole('button', { name: 'Back to posts' }).click();
  await expect(postViewer).toBeHidden();
  await expect(monogramPost).toBeFocused();
  await firstPost.press('Enter');
  await expect(postViewer).toBeVisible();
  await expect(like).toHaveAttribute('aria-pressed', 'true');
  await expect(save).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(postViewer).toBeHidden();
  await expect(page).toHaveURL(invitationUrl);
  await expect(instagram.locator('.stats dd')).toHaveText(['5', '102', '2']);
  await story.getByLabel('View photo 2').click();
  await story.getByLabel('Enlarge photo').click();
  await expect(story.locator('dialog img')).toHaveAttribute('src', '/photos/lakeside.webp');
  await page.keyboard.press('ArrowLeft');
  await expect(story.locator('dialog img')).toHaveAttribute('src', '/photos/entrance.webp');
  await page.keyboard.press('Escape');
  await page.locator('.crest').scrollIntoViewIfNeeded();
  await page.locator('.crest').evaluate((img: HTMLImageElement) => img.decode());
  expect(
    await page.locator('audio').evaluate((a: HTMLAudioElement) => a.currentTime)
  ).toBeGreaterThan(status.t);
  await page.getByLabel('Pause music').click();
  await expect(page.locator('audio')).toHaveJSProperty('paused', true);
});

test('the temple remains uncovered throughout the zoom', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.gate').click();
  await expect(page.locator('.cover-copy')).toHaveCSS('opacity', '0');
  // Inspect the actual rendered pixels. A composited frame can cover the temple
  // even when the transforms and opacity all progress monotonically.
  for (const ms of [1200, 1500, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2600]) {
    await page.evaluate((t) => {
      for (const a of document.getAnimations()) {
        if (a instanceof CSSAnimation && /enter|approach|swing|shine/.test(a.animationName)) {
          a.pause();
          a.currentTime = t;
        }
      }
    }, ms);
    const shot = await page.screenshot({ clip: { x: 150, y: 372, width: 90, height: 100 } });
    const { channels } = await sharp(shot).stats();
    expect(channels[1].mean, 'parchment visible at ' + ms + 'ms').toBeGreaterThan(180);
  }
});
