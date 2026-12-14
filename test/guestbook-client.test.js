const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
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
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    name: "Visitor",
    text: "A note",
    user_id: null,
  });
  assert.equal(calls[0].options.headers.Prefer, "return=representation");
  await assert.rejects(client.add({ name: "Visitor", text: " ".repeat(281) }), /1-280 characters/);
});

test("guestbook client surfaces database HTTP failures", async () => {
  const client = create(config, async () => ({ ok: false, status: 403 }));
  await assert.rejects(client.list(), /HTTP 403/);
});

test("authenticated guestbook writes use the Supabase session and attach the user id", async () => {
  const calls = [];
  const sessionClient = {
    auth: {
      getSession: async () => ({
        data: { session: { access_token: "visitor-session-token" } },
        error: null,
      }),
    },
  };
  const client = create(config, async (url, options) => {
    calls.push({ url: new URL(url), options });
    const body = JSON.parse(options.body);
    return {
      ok: true,
      json: async () => [{
        id: "entry-owned",
        name: body.name,
        text: body.text,
        user_id: body.user_id || "visitor-1",
        created_at: "2026-12-14T20:00:00Z",
      }],
    };
  }, sessionClient);

  await client.add({ name: "Visitor", text: "My note", userId: "visitor-1" });
  const rows = await client.update({ id: "entry-owned", name: "Visitor", text: "Edited note" });
  assert.equal(rows.id, "entry-owned");
  assert.equal(calls[0].options.headers.Authorization, "Bearer visitor-session-token");
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    name: "Visitor",
    text: "My note",
    user_id: "visitor-1",
  });
  assert.equal(calls[1].options.method, "PATCH");
  assert.equal(calls[1].url.searchParams.get("id"), "eq.entry-owned");
  assert.deepEqual(JSON.parse(calls[1].options.body), { name: "Visitor", text: "Edited note" });
});

test("guestbook delete requires an affected row and reports RLS rejections", async () => {
  const calls = [];
  const client = create(config, async (url, options) => {
    calls.push({ url: new URL(url), options });
    return {
      ok: true,
      status: 200,
      json: async () => options.method === "DELETE" ? [] : [],
    };
  });
  await assert.rejects(client.remove("someone-elses-note"), /may not belong to this account/);
  assert.equal(calls[0].options.method, "DELETE");
  assert.equal(calls[0].url.searchParams.get("id"), "eq.someone-elses-note");
});

test("guestbook RLS limits owner access to a confirmed social account", () => {
  const sql = fs.readFileSync(path.join(__dirname, "..", "supabase", "guestbook_auth.sql"), "utf8");
  assert.match(sql, /account\.email_confirmed_at is not null/);
  assert.match(sql, /lower\(account\.email\) = 'ahmedridha\.lazhari@esprit\.tn'/);
  assert.match(sql, /app_metadata.*provider.*google.*github/s);
  assert.match(sql, /user_id = \(select auth\.uid\(\)\)/);
  assert.match(sql, /Authors and owner can update guestbook entries/);
  assert.match(sql, /Authors and owner can delete guestbook entries/);
});
