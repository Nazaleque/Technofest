import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  server: {
    allowedHosts: [
      '6d48aa9cabe4.ngrok-free.app',
      "3c509a40116b.ngrok-free.app"
    ]
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
});