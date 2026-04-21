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
      // Hostinger sits behind a reverse proxy — use the forwarded headers
      // so Next.js constructs the correct origin (pisosatm.com, not 0.0.0.0:3000)
      if (req.headers['x-forwarded-host']) {
        req.headers['host'] = req.headers['x-forwarded-host']
      }
      if (req.headers['x-forwarded-proto']) {
        req.headers['x-forwarded-proto'] = req.headers['x-forwarded-proto']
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
