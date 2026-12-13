// Behind a reverse proxy, provide the public HTTPS origin explicitly.
process.env.HOST ??= '127.0.0.1';
if (['localhost', '127.0.0.1'].includes(process.env.HOST)) {
  process.env.ORIGIN ??= 'http://' + process.env.HOST + ':' + (process.env.PORT || '3000');
}
await import('../build/index.js');
