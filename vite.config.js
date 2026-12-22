import { defineConfig } from 'vitest/config'
import express from 'express'
import login from './api/login.js'
import list from './api/products.js'

function attach(server) {
  const api = express()
  api.use(express.json())
  api.post('/api/login', login)
  api.get('/api/products', list)
  server.middlewares.use(api)
}

export default defineConfig({
  plugins: [{ name: 'demo-api', configureServer: attach,
    configurePreviewServer: attach }],
  test: { environment: 'jsdom' }
})
