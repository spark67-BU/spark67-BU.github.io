import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base:'/',
  build: {
      outDir: '../docs',
  emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        contact: resolve(__dirname, 'contactForm.html'),
        hobbies: resolve(__dirname, 'myHobbies.html'),
        photoGallery:resolve(__dirname, 'photoGallery.html'),
        myExperience:resolve(__dirname, 'myExperience.html'),
      },
    },
  },
})
