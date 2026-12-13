import { json, error, type RequestHandler } from '@sveltejs/kit';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

export const POST: RequestHandler = async ({ request, url }) => {
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) error(403, 'Invalid origin');
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json')
    error(415, 'JSON required');
  const reader = request.body?.getReader();
  if (!reader) error(400, 'Missing response');
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) error(413, 'Response too large');
    chunks.push(value);
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    error(400, 'Invalid response');
  }

  const clean = (s: unknown) => (typeof s === 'string' ? s.trim() : '');
  const name = clean(body?.name);
  const phone = clean(body?.phone);
  const message = clean(body?.message);
  const guests = body?.guests;
  const attending = body?.attending;
  if (
    !name ||
    name.length > 100 ||
    message.length > 1000 ||
    !/^\+?[\d ().-]{7,25}$/.test(phone) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, '')) ||
    typeof attending !== 'boolean' ||
    !Number.isInteger(guests) ||
    (attending ? guests < 1 || guests > 99 : guests !== 0)
  ) {
    error(400, 'Please review your name, phone number and party size.');
  }

  let db;
  try {
    if (process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN) {
      await put(
        'rsvps/' + randomUUID() + '.json',
        JSON.stringify({
          name,
          phone,
          attending,
          guests,
          message,
          created_at: new Date().toISOString()
        }),
        {
          access: 'private',
          contentType: 'application/json'
        }
      );
    } else {
      const path = resolve(process.env.RSVP_DB_PATH || 'data/rsvps.sqlite');
      mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
      db = new DatabaseSync(path);
      db.exec(`PRAGMA busy_timeout=3000;
      CREATE TABLE IF NOT EXISTS rsvps (
        id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL,
        attending INTEGER NOT NULL, guests INTEGER NOT NULL,
        message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) STRICT`);
      db.prepare(
        'INSERT INTO rsvps (name, phone, attending, guests, message) VALUES (?, ?, ?, ?, ?)'
      ).run(name, phone, Number(attending), guests, message);
    }
  } catch (cause) {
    console.error('Could not save RSVP', cause instanceof Error ? cause.name : 'Database error');
    error(503, 'Please try again later.');
  } finally {
    db?.close();
  }
  return json({ saved: true }, { status: 201, headers: { 'Cache-Control': 'no-store' } });
};
