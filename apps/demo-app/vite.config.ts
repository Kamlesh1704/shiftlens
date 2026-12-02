import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Fixed ports so ShiftLens config files can point at a known baseUrl.
const DEV_PORT = 5173;
const PREVIEW_PORT = 4173;

export default defineConfig({
  plugins: [react()],
  server: { port: DEV_PORT, strictPort: true },
  preview: { port: PREVIEW_PORT, strictPort: true },
  build: {
    // Serve images as real files, never inlined as data URIs: the demo must exercise
    // image loading and lazy loading the way a real app does.
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
