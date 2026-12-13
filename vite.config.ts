import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}'],
    // The package has one extensionless import that Node cannot resolve.
    server: { deps: { inline: ['@material/material-color-utilities'] } },
  },
});
