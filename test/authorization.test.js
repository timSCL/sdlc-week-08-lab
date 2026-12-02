import test from "node:test";
import assert from "node:assert/strict";
import { canReadOrder } from "../src/authorization.js";
const alice = { id: "alice", role: "student" };
const bob = { id: "bob", role: "student" };
const admin = { id: "admin", role: "admin" };
const order = { ownerId: "alice" };

test("owner is authorized", () => {
  assert.equal(canReadOrder(alice, order), true);
});
test("another student is denied", () => {
  assert.equal(canReadOrder(bob, order), false);
});
test("administrator is authorized", () => {
  assert.equal(canReadOrder(admin, order), true);
});
test("missing identity is denied", () => {
  assert.equal(canReadOrder({}, order), false);
});
test("missing resource is denied", () => {
  assert.equal(canReadOrder(alice, {}), false);
});
