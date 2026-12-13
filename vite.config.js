import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/petshop-elegancia-pi2/',
  devtools: {
    apply: 'serve',
  },
  build: {
    rollupOptions: {
      input: {
        app: resolve(process.cwd(), 'index.html'),
        areaCliente: resolve(process.cwd(), 'src/pages/area-cliente.html'),
        agendar: resolve(process.cwd(), 'src/pages/agendar.html'),
        agendamentos: resolve(process.cwd(), 'src/pages/agendamentos.html'),
        cadastro: resolve(process.cwd(), 'src/pages/cadastro.html'),
      },
    },
  },
  plugins: [vue()],
})
