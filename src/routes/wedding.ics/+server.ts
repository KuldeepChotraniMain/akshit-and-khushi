import { wedding, couple, timeLabel } from '#lib/wedding.ts';

function escapeText(text: string) {
  return text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
}

// RFC 5545 folds lines by bytes, without splitting UTF-8 characters.
function fold(line: string) {
  let result = '',
    length = 0;
  for (const char of line) {
    const bytes = Buffer.byteLength(char);
    if (length + bytes > 75) {
      result += '\r\n ';
      length = 1;
    }
    result += char;
    length += bytes;
  }
  return result;
}

export function GET() {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AK//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN'
  ];
  for (const [index, day] of wedding.days.entries()) {
    const date = day.date.replaceAll('-', '');
    const next = new Date(Date.parse(day.date) + 86400000)
      .toISOString()
      .slice(0, 10)
      .replaceAll('-', '');
    const schedule = day.events.map((e) => timeLabel(e.time) + ' · ' + e.name).join('\n');
    lines.push(
      'BEGIN:VEVENT',
      'UID:ak-wedding-' + date + '@akshit-khushi.local',
      'DTSTAMP:' + stamp,
      'DTSTART;VALUE=DATE:' + date,
      'DTEND;VALUE=DATE:' + next,
      'SUMMARY:' + escapeText(couple + ' | Wedding celebrations · Day ' + (index + 1)),
      'DESCRIPTION:' + escapeText(schedule + '\n' + wedding.timeZone)
    );
    if (wedding.venue)
      lines.push('LOCATION:' + escapeText(wedding.venue.name + ', ' + wedding.venue.address));
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="wedding.ics"'
    }
  });
}
