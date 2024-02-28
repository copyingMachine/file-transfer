import { defineConfig } from 'vite'
import { resolve } from "path";
import { Form } from "multiparty";
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
const myPlugin = () => ({
  name: 'configure-server',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url === '/upload') {
        var form = new Form({ uploadDir: './src/assets' });
        form.parse(req, (err) => {
          if (err) {
            res.end()
          } else {
            res.end()
          }
        })
      } else {
        next()
      }
    })
  },
})
export default defineConfig({
  plugins: [vue(), myPlugin()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  server: {
    open: "/",
  }
})
