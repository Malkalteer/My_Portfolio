// PM2 — يبقي السيرفر يعمل دائماً ويعيد تشغيله تلقائياً
//   pm2 start deploy/ecosystem.config.cjs && pm2 save && pm2 startup
module.exports = {
  apps: [
    {
      name: 'alteer',
      cwd: './server',
      script: 'src/index.js',
      env: { NODE_ENV: 'production' },
      max_memory_restart: '300M',
    },
  ],
};
