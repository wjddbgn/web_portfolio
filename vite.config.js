import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function requestLogger() {
  const logRequest = (req, _res, next) => {
    const clientIp = req.socket.remoteAddress || "unknown";
    console.log(`${req.url} <- ${clientIp}`);

    next();
  };

  return {
    name: "request-logger",
    configureServer(server) {
      server.middlewares.use(logRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(logRequest);
    }
  };
}

export default defineConfig({
  plugins: [react(), requestLogger()],
  server: {
    host: "0.0.0.0",
    port: 4173
  },
  preview: {
    host: "0.0.0.0",
    port: 4173
  }
});
