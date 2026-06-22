module.exports = {
  apps: [
    {
      name: "sap-hierarchy-server",
      script: "./.next/standalone/server.js",
      cwd: "/root/sap-hierarchy/Next.js",
      interpreter: "bun",
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3013
      },
      // Mimics your original 'tee server.log' setup, managed natively by PM2
      output: "./server-out.log",
      error: "./server-error.log",
      merge_logs: true
    }
  ]
};
