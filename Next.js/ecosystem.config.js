module.exports = {
  apps: [
    {
      name: "sap-hierarchy-prod-server",
      script: "./node_modules/next/dist/bin/next", // Points to the Next.js production runner
      args: "start",                               // Tells Next.js to start the production server
      cwd: "/root/sap-hierarchy-prod/Next.js",
      interpreter: "bun",                          // Keeps your Bun runtime active
      exec_mode: "fork",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3015                                 // Next.js will automatically bind to port 3015
      },
      output: "./server-out.log",
      error: "./server-error.log",
      merge_logs: true
    }
  ]
};
