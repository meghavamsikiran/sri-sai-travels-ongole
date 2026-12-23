import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
