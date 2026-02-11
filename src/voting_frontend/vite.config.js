import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import EnvironmentPlugin from 'vite-plugin-environment';

export default defineConfig({
    plugins: [
        react(),
        EnvironmentPlugin('all')
    ],
    define: {
        'global': 'window',
        'process.env': {}
    },
    server: {
        proxy: {
            '/api': 'http://localhost:4943',
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
    optimizeDeps: {
        esbuildOptions: {
            define: {
                global: 'globalThis'
            }
        }
    }
});
