const assert = require("node:assert/strict");
const test = require("node:test");
const { create } = require("../portfolio-site/guestbook-client");

const config = {
  url: "https://portfolio-test.supabase.co",
  publishableKey: "sb_publishable_test-key",
};

test("guestbook client stays unconfigured until both public settings are supplied", async () => {
  let called = false;
  const client = create({ url: "", publishableKey: "" }, async () => {
    called = true;
  });

  assert.equal(client.configured, false);
  await assert.rejects(client.list(), /not configured/);
  assert.equal(called, false);
  assert.throws(() => create({ url: config.url, publishableKey: "" }), /Both the Supabase URL/);
});

test("guestbook client refuses secret keys and non-HTTPS production URLs", () => {
  assert.throws(
    () => create({ ...config, publishableKey: "sb_secret_private" }),
    /secret keys cannot be used in the browser/,
  );
  assert.throws(
    () => create({ ...config, url: "http://portfolio-test.supabase.co" }),
    /must use HTTPS/,
  );
});

test("guestbook client reads entries using the public PostgREST endpoint", async () => {
  const calls = [];
  const client = create(config, async (url, options) => {
    calls.push({ url: new URL(url), options });
    return { ok: true, json: async () => [{ id: "entry-1", name: "Visitor", text: "Hello" }] };
  });

  const rows = await client.list();
  assert.equal(rows[0].id, "entry-1");
  assert.equal(calls[0].url.pathname, "/rest/v1/guestbook_entries");
  assert.equal(calls[0].url.searchParams.get("order"), "created_at.desc");
  assert.equal(calls[0].options.method, "GET");
  assert.equal(calls[0].options.headers.apikey, config.publishableKey);
});

test("guestbook client validates and creates public entries", async () => {
  const calls = [];
  const client = create(config, async (url, options) => {
    calls.push({ url, options });
    return { ok: true, json: async () => [{ id: "entry-2", name: "Visitor", text: "A note" }] };
  });

  const entry = await client.add({ name: " Visitor ", text: " A note " });
  assert.equal(entry.id, "entry-2");
  assert.deepEqual(JSON.parse(calls[0].options.body), { name: "Visitor", text: "A note" });
  assert.equal(calls[0].options.headers.Prefer, "return=representation");
  await assert.rejects(client.add({ name: "Visitor", text: " ".repeat(281) }), /1-280 characters/);
});

test("guestbook client surfaces database HTTP failures", async () => {
  const client = create(config, async () => ({ ok: false, status: 403 }));
  await assert.rejects(client.list(), /HTTP 403/);
});
