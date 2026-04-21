// Servidor de entrada para Hostinger Node.js (hPanel)
// Este archivo inicia Next.js respetando el PORT asignado por Hostinger

const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = '0.0.0.0'
const port = parseInt(process.env.PORT || '3000', 10)

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      // Hostinger's proxy doesn't forward the real host — force it via env var
      // Set SITE_HOST=pisosatm.com in Hostinger environment variables
      if (process.env.SITE_HOST) {
        req.headers['host'] = process.env.SITE_HOST
      }
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error al manejar la solicitud:', req.url, err)
      res.statusCode = 500
      res.end('Error interno del servidor')
    }
  }).listen(port, hostname, () => {
    console.log(`> Pisos ATM corriendo en http://${hostname}:${port}`)
    console.log(`> Entorno: ${process.env.NODE_ENV || 'development'}`)
  })
})
