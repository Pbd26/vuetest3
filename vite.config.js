import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue({
      template: {
        compilerOptions: {
          // Instructs Vue to skip component resolution for <card-holder>, with a base tag name several components can be addressed at once. 
          isCustomElement: (tag) => tag === 'card-holder'
        }
      }
    })],
})
