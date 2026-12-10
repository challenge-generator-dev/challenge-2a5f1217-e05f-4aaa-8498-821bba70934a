import type { Server } from "node:http";

import { createApp } from "./app";
import { loadEnvConfig as loadConfig } from "./config/env";

const SHUTDOWN_TIMEOUT_MS = 10_000;

// El arranque queda separado de createApp para que las pruebas puedan importar
// la aplicacion sin abrir sockets ni leer el entorno del proceso.
function startServer(): Server {
  const config = loadConfig(process.env);
  const app = createApp(config);
  const server = app.listen(config.port, () => {
    console.log(
      `[server] listening on port ${config.port} in ${config.nodeEnv} mode`,
    );
  });

  server.on("error", (error: Error) => {
    console.error(`[server] failed to start HTTP server: ${error.message}`);
  });

  return server;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      console.log(`[server] ${signal} received, shutdown already in progress`);
      return;
    }

    shuttingDown = true;
    console.log(`[server] ${signal} received, closing HTTP server`);

    const forceExitTimer = setTimeout(() => {
      console.error("[server] graceful shutdown timed out, forcing exit");
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forceExitTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forceExitTimer);

      if (error) {
        console.error(`[server] error while closing HTTP server: ${error.message}`);
        process.exit(1);
        return;
      }

      console.log("[server] HTTP server closed, exiting process");
      process.exit(0);
    });

    server.closeIdleConnections();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

const server = startServer();
registerGracefulShutdown(server);