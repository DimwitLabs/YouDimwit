import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  // The oldest browsers with light-dark(): an older CSS target makes the minifier rewrite it into a fallback that breaks, since the theme sets color-scheme inline.
  build: { cssTarget: ['chrome123', 'firefox120', 'safari17.5'] },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    // material-color-utilities 0.4.0 has extensionless imports that Node cannot resolve.
    server: { deps: { inline: ['@material/material-color-utilities'] } },
  },
});
