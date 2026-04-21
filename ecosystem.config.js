// Configuración PM2 — para Hostinger VPS o cualquier servidor con PM2
// Uso: pm2 start ecosystem.config.js

module.exports = {
  apps: [
    {
      name: 'pisosatm',
      script: 'server.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
}
