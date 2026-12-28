import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/hashnode-rss': {
        target: 'https://franciscoshub.hashnode.dev',
        changeOrigin: true,
        rewrite: () => '/rss.xml',
      },
    },
  },
})