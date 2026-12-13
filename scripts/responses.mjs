import { DatabaseSync } from 'node:sqlite';
import { existsSync } from 'node:fs';

const path = process.env.RSVP_DB_PATH || 'data/rsvps.sqlite';
if (!existsSync(path)) {
  console.log('No RSVP database found at ' + path);
} else {
  const db = new DatabaseSync(path, { readOnly: true });
  try {
    const entries = db.prepare('SELECT * FROM rsvps ORDER BY id').all();
    console.log(JSON.stringify(entries, null, 2));
  } finally {
    db.close();
  }
}
