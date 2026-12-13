import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    // material-color-utilities 0.4.0 has extensionless imports that Node cannot resolve.
    server: { deps: { inline: ['@material/material-color-utilities'] } },
  },
});
