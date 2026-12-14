(function attachGuestbookClient(root, factory) {
  const client = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = client;
  } else {
    root.GuestbookClient = client;
  }
}(typeof globalThis === "undefined" ? window : globalThis, function createGuestbookClient() {
  "use strict";

  function create(config, fetchImpl = fetch, authClient = null) {
    const url = String(config?.url || "").trim();
    const publishableKey = String(config?.publishableKey || "").trim();
    const configured = Boolean(url && publishableKey);

    if (Boolean(url) !== Boolean(publishableKey)) {
      throw new Error("Both the Supabase URL and publishable key are required.");
    }

    if (publishableKey.startsWith("sb_secret_") || publishableKey === "service_role") {
      throw new Error("A Supabase publishable key is required; secret keys cannot be used in the browser.");
    }

    let endpoint = null;
    if (configured) {
      let base;
      try {
        base = new URL(url);
      } catch {
        throw new Error("The Supabase project URL is invalid.");
      }
      if (base.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(base.hostname)) {
        throw new Error("The Supabase project URL must use HTTPS.");
      }
      endpoint = new URL("/rest/v1/guestbook_entries", base).toString();
    }

    async function request(method, body, query, prefer) {
      if (!configured) {
        throw new Error("The guestbook database is not configured.");
      }

      const requestUrl = query ? `${endpoint}?${query.toString()}` : endpoint;
      const { data, error } = authClient
        ? await authClient.auth.getSession()
        : { data: { session: null }, error: null };
      if (error) {
        throw error;
      }
      const headers = {
        apikey: publishableKey,
        Authorization: `Bearer ${data.session?.access_token || publishableKey}`,
      };
      if (body) {
        headers["Content-Type"] = "application/json";
      }
      if (prefer) {
        headers.Prefer = prefer;
      }
      const response = await fetchImpl(requestUrl, {
        method,
        headers,
        ...(body ? { body: JSON.stringify(body) } : {}),
      });

      if (!response.ok) {
        throw new Error(`Guestbook request failed with HTTP ${response.status}.`);
      }

      if (response.status === 204) {
        return null;
      }
      return response.json();
    }

    return {
      configured,
      async list() {
        const query = new URLSearchParams({
          select: "id,name,text,created_at,user_id",
          order: "created_at.desc",
          limit: "100",
        });
        const rows = await request("GET", undefined, query);
        if (!Array.isArray(rows)) {
          throw new Error("The guestbook response was not a list.");
        }
        return rows;
      },
      async add({ name, text, userId = null }) {
        const cleanName = String(name || "").trim() || "Anonymous";
        const cleanText = String(text || "").trim();
        if (cleanName.length > 40 || cleanText.length < 1 || cleanText.length > 280) {
          throw new Error("Guestbook entries must have a name up to 40 characters and a note of 1-280 characters.");
        }
        const rows = await request(
          "POST",
          { name: cleanName, text: cleanText, user_id: userId },
          null,
          "return=representation",
        );
        if (!Array.isArray(rows) || !rows[0]) {
          throw new Error("The guestbook did not return the saved entry.");
        }
        return rows[0];
      },
      async update({ id, name, text }) {
        const cleanName = String(name || "").trim() || "Anonymous";
        const cleanText = String(text || "").trim();
        if (cleanName.length > 40 || cleanText.length < 1 || cleanText.length > 280) {
          throw new Error("Guestbook entries must have a name up to 40 characters and a note of 1-280 characters.");
        }
        const query = new URLSearchParams({
          id: `eq.${String(id || "")}`,
          select: "id,name,text,created_at,user_id",
        });
        const rows = await request(
          "PATCH",
          { name: cleanName, text: cleanText },
          query,
          "return=representation",
        );
        if (!Array.isArray(rows) || !rows[0]) {
          throw new Error("The note was not updated; it may not belong to this account.");
        }
        return rows[0];
      },
      async remove(id) {
        const query = new URLSearchParams({
          id: `eq.${String(id || "")}`,
          select: "id",
        });
        const rows = await request("DELETE", undefined, query, "return=representation");
        if (!Array.isArray(rows) || !rows[0]) {
          throw new Error("The note was not removed; it may not belong to this account.");
        }
      },
    };
  }

  return { create };
}));
