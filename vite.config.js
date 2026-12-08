import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const fromRoot = (file) => fileURLToPath(new URL(file, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: fromRoot('./index.html'),
        ejercicio1: fromRoot('./js_ejercicio_1.html'),
        ejercicio2: fromRoot('./js_ejercicio_2.html'),
        ejercicio3: fromRoot('./js_ejercicio_3.html'),
        ejercicio4: fromRoot('./js_ejercicio_4.html'),
        ejercicio5: fromRoot('./js_ejercicio_5.html'),
        ejercicio6: fromRoot('./js_ejercicio_6.html'),
        ejercicio7: fromRoot('./js_ejercicio_7.html'),
        ejercicio8: fromRoot('./js_ejercicio_8.html'),
        ejercicio9: fromRoot('./js_ejercicio_9.html'),
      },
    },
  },
});
