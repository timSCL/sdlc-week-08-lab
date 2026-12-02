import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { startFixture } from "../fixtures/http.js";
let lab;
before(async () => {
  lab = await startFixture();
  console.log(`Integration transport: ${lab.transport}`);
});
after(async () => { if (lab) await lab.close(); });

test("health endpoint is available", async () => {
  const res = await lab.request("/health");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});
test("public books are available", async () => {
  const res = await lab.request("/api/books");
  assert.equal(res.status, 200);
  assert.equal((await res.json()).length, 3);
});
test("owner receives their own order", async () => {
  const res = await lab.request("/api/orders/5001", "alice");
  const res2 = await lab.request("/api/orders/5002", "bob");
  const res3 = await lab.request("/api/orders/5001", "admin");
  const res4 = await lab.request("/api/orders/5002", "admin");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(),
    {
      bookId: 1,
      id: 5001,
      ownerId: 'alice',
      total: 250000
    }
  );
  assert.equal(res2.status, 200);
  assert.deepEqual(await res2.json(),
    {
      bookId: 2,
      id: 5002,
      ownerId: 'bob',
      total: 180000
    }
  );
  assert.equal(res3.status, 200);
  assert.deepEqual(await res3.json(),
    {
      bookId: 1,
      id: 5001,
      ownerId: 'alice',
      total: 250000
    }
  );
  assert.equal(res4.status, 200);
  assert.deepEqual(await res4.json(),
    {
      bookId: 2,
      id: 5002,
      ownerId: 'bob',
      total: 180000
    }
  );
});
test("missing and invalid identities are denied", async () => {
  const missing = await lab.request("/api/orders/5001");
  const invalid = await lab.request("/api/orders/5001", "unknown");
  assert.equal(missing.status, 401)
  assert.deepEqual(await missing.json(), { error: "authentication required" });
  assert.equal(invalid.status, 401)
  assert.deepEqual(await invalid.json(), { error: "authentication required" });
});
test("disallowed order access returns no protected record", async () => {
  const res = await lab.request("/api/orders/5002", "alice");
  assert.equal(res.status, 403)
  assert.deepEqual(await res.json(), { error: "forbidden" });
});
test("administrator policy is enforced", async () => {
  const allowed = await lab.request("/api/admin/summary", "admin");
  const denied = await lab.request("/api/admin/summary", "bob");
  assert.equal(allowed.status, 200)
  assert.equal(denied.status, 403)
});
test("invalid search is rejected; normal search succeeds", async () => {
  const invalid = await lab.request("/api/search?q=");
  const invalid2 = await lab.request("/api/search?=");
  const invalid3 = await lab.request("/api/search?qq=");
  const invalid4 = await lab.request("/api/search?q=111111111122222222223333333333444444444455555555556666666666888888888877777777779");
  const valid = await lab.request("/api/search?q=Security");
  assert.equal(invalid.status, 400)
  assert.equal(invalid2.status, 400)
  assert.equal(invalid3.status, 400)
  assert.equal(invalid4.status, 400)
  assert.equal(valid.status, 200)
});
test("unknown resource returns a controlled error", async () => {
  const res = await lab.request("/api/orders/9999", "alice");
  assert.equal(res.status, 404)
  assert.deepEqual(await res.json(), { error: "not found" });
});
test("internal errors do not disclose implementation details", async () => {
  const broken = await startFixture({ listBooks: () => { throw new Error("fixture internal detail"); } });
  try {
    const res = await broken.request("/api/books");
    // TODO(student): assert status and exact generic body, no internal detail.
    assert.equal(res.status, 500);
    assert.deepEqual(await res.json(), { error: "internal error" });
  } finally { await broken.close(); }
});
