import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import node from '@sveltejs/adapter-node';
import vercel from '@sveltejs/adapter-vercel';

export default defineConfig({
  plugins: [sveltekit({ adapter: process.env.VERCEL ? vercel() : node() })],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/data/**', '**/*.sqlite*'] }
  }
});
