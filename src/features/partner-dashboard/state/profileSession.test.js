import test from "node:test";
import assert from "node:assert/strict";
import { createProfileSession } from "./profileSession.js";

const user = { uid: "sample", provider: "password" };
const other = { uid: "second", provider: "password" };

test("profile saves match both the active account and its provider, including on return", () => {
  let current = user;
  const session = createProfileSession(user, () => current);
  assert.equal(session.begin(other), null);
  assert.equal(session.begin({ ...user, provider: "demo-org" }), null);
  const accept = session.begin(user);
  assert.equal(accept({ ...user }), true);
  assert.equal(accept(other), false);
  assert.equal(accept(null), false);
  current = { ...user, provider: "demo-org" };
  assert.equal(accept(user), false);
  current = other;
  assert.equal(accept(user), false);
  assert.equal(session.begin(user), null);
  current = null;
  assert.equal(accept(user), false);
});

test("a late reply cannot supersede a newer save, sign-out or a fresh sign-in", () => {
  const session = createProfileSession(user, () => user);
  const first = session.begin(user);
  const second = session.begin(user);
  assert.equal(first(user), false);
  assert.equal(second(user), true);
  session.end();
  assert.equal(second(user), false);
  assert.equal(session.begin(user), null);
  const next = createProfileSession(user, () => user);
  assert.equal(next.begin(user)(user), true);
  assert.equal(second(user), false);
});
