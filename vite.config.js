import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './vite-seo-plugin.js';

export default defineConfig({ plugins: [react(), seoPlugin()], server: { port: 5173 } });
