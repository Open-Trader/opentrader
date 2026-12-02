module.exports = {
  apps: [
    {
      name: "opentrader",
      cwd: "./app",
      script: "dist/standalone.mjs",
      node_args: "--env-file=../.env",
      env: {
        NODE_ENV: "production",
      },
      autorestart: true,
      kill_timeout: 10000,
    },
  ],
};
