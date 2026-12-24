import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const BUILD_ID =
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 8) || Date.now().toString(36);

function emitVersionJson(): Plugin {
  return {
    name: 'emit-version-json',
    apply: 'build',
    closeBundle() {
      const outDir = path.resolve('dist');
      if (fs.existsSync(outDir)) {
        fs.writeFileSync(
          path.join(outDir, 'version.json'),
          JSON.stringify({ buildId: BUILD_ID, builtAt: new Date().toISOString() }),
          'utf-8'
        );
      }
    },
  };
}

export default defineConfig({
  define: {
    __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  plugins: [react(), tailwindcss(), emitVersionJson()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'motion', test: /node_modules\/(framer-motion|motion-dom|motion-utils)/ },
            { name: 'vendor', test: /node_modules\/(react|react-dom|lucide-react)/ },
            { name: 'locale-data', test: /src\/data\/(translations|uiCopy|searchPlaces)\.ts/ },
          ],
        },
      },
    },
  },
});
