import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The package build. The site build (vite.config.ts) writes to dist/, so this one writes to dist-lib/.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    // The oldest browsers with light-dark(): an older CSS target makes the minifier rewrite it into a fallback that breaks, since the theme sets color-scheme inline.
    cssTarget: ['chrome123', 'firefox120', 'safari17.5'],
    lib: { entry: 'src/lib/index.ts', formats: ['es', 'cjs'], fileName: 'index', cssFileName: 'styles' },
    // material-color-utilities is bundled: its extensionless imports do not resolve in Node.
    rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
  },
});
