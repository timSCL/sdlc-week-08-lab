import { makeServer } from "./transport.js";
const { server, transport } = await makeServer({
  onError: () => console.error("Internal application error")
});
server.listen(3000, "127.0.0.1", () => {
  console.log(`University Bookstore Lab (${transport})`);
  console.log("http://127.0.0.1:3000/health");
  console.log("Protected routes use test-only identities in integration tests.");
});
