import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createApp } from "./app.js";

// Offline-first baseline. After npm install express@5.3.0 the same
// handler is exercised via Express by all integration tests.
export async function makeServer(options = {}) {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  const handler = createApp(options);
  if (pkg.dependencies?.express) {
    const { default: express } = await import("express");
    const app = express();
    app.disable("x-powered-by");
    app.use(handler);
    return { server: createServer(app), transport: "Express" };
  }
  return { server: createServer(handler), transport: "Node HTTP" };
}
