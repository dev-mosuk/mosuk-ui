// pm2 start ecosystem.config.cjs
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env.production') });

const port = process.env.SERVICE_PORT;
const appName = process.env.SERVICE_DOMAIN;

module.exports = {
  apps: [
    {
      name: appName,
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: ['start', '-H', '0.0.0.0', '-p', String(port)],
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 15,
      min_uptime: '10s',
      restart_delay: 3000,
      exp_backoff_restart_delay: 100,
      kill_timeout: 5000,
      listen_timeout: 10000,
      max_memory_restart: '2G',
      env: {
        NODE_ENV: 'production',
        PORT: String(port),
      },
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      merge_logs: true,
      time: true,
    },
  ],
};
