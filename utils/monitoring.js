import { register, collectDefaultMetrics, Gauge } from "prom-client";

collectDefaultMetrics();

export const activeConnections = new Gauge({
  name: "websocket_active_connections",
  help: "Number of active WebSocket connections",
});

export const dbConnectionStatus = new Gauge({
  name: "db_connection_status",
  help: "Database connection status (1 for connected, 0 for disconnected)",
});

export { register };

