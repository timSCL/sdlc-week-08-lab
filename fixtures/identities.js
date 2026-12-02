// Synthetic in-process test fixture ONLY. Never import from server.js.
const identities = new Map([
  ["Bearer fixture-alice", { id: "alice", role: "student" }],
  ["Bearer fixture-bob", { id: "bob", role: "student" }],
  ["Bearer fixture-admin", { id: "admin", role: "admin" }]
]);
export async function authenticateFixture(req) {
  return identities.get(req.headers.authorization) ?? null;
}
export function headersFor(name) {
  return { Authorization: `Bearer fixture-${name}` };
}
