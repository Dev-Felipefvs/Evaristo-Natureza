
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    // Garante que o sistema de arquivos seja assistido corretamente no Windows/OneDrive
    watch: {
      usePolling: true
    }
  },
  define: {
    // Forma mais segura de definir variáveis de ambiente sem expor tudo
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY || '')
  }
});
