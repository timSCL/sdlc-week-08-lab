import { makeServer } from "../src/transport.js";
import { once } from "node:events";
import { authenticateFixture, headersFor } from "./identities.js";

export async function startFixture(options = {}) {
  const { server, transport } = await makeServer({ authenticate: authenticateFixture, ...options });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  return {
    baseUrl, transport,
    request: (path, identity) => fetch(baseUrl + path, {
      headers: identity ? headersFor(identity) : {}
    }),
    close: () => new Promise((resolve, reject) => {
      server.close(err => err ? reject(err) : resolve());
      server.closeAllConnections();
    })
  };
}
