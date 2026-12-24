// Each signed-in person's private arsenal. One stored record per saved gun, filed under their account id.
//   GET /api/arsenal            list my guns
//   POST /api/arsenal           save a gun (new, or same id to update it)
//   DELETE /api/arsenal?id=x    remove one
//   DELETE /api/arsenal?account=1  delete my guns and my account
import { getUser, admin } from "@netlify/identity";
import { getStore } from "@netlify/blobs";

const MAX = 60;
const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" } });
const ID = /^[a-z0-9]{6,40}$/, KEY = /^[A-Za-z0-9_-]{1,40}$/;

function clean(d) {
  if (!d || typeof d !== "object" || !KEY.test(d.gun || "")) return null;
  const out = { id: ID.test(d.id || "") ? d.id : crypto.randomUUID().replace(/-/g, ""), gun: d.gun, nick: String(d.nick || "").trim().slice(0, 40), savedAt: Date.now() };
  if (d.custom) {
    if (!d.picks || typeof d.picks !== "object" || Array.isArray(d.picks)) return null;
    const e = Object.entries(d.picks);
    if (e.length > 20 || !e.every(([k, v]) => KEY.test(k) && typeof v === "string" && KEY.test(v))) return null;
    out.custom = true; out.picks = Object.fromEntries(e);
  } else {
    if (!Number.isInteger(d.b) || d.b < 0 || d.b > 50) return null;
    const p = Array.isArray(d.picks) ? d.picks : [];
    if (p.length > 30 || !p.every((v) => typeof v === "string" && KEY.test(v))) return null;
    out.b = d.b; out.bn = String(d.bn || "").slice(0, 60); out.picks = p;
  }
  return out;
}

export default async (req, context) => {
  // state-changing calls must come from this site's own pages
  if (req.method !== "GET" && req.headers.get("origin") !== new URL(req.url).origin) return json({ error: "Not allowed" }, 403);
  let user;
  try { user = await getUser(); } catch { user = null; }
  if (!user?.id) return json({ error: "Sign in first." }, 401);
  // test deploys never touch the live site's data
  const store = getStore({ name: context.deploy?.context === "production" ? "arsenal" : "arsenal-test", consistency: "strong" });
  const mine = `${user.id}/`, url = new URL(req.url);
  try {
    if (req.method === "GET") {
      const { blobs } = await store.list({ prefix: mine });
      const items = (await Promise.all(blobs.map((b) => store.get(b.key, { type: "json" })))).filter(Boolean);
      return json({ items });
    }
    if (req.method === "POST") {
      const raw = await req.text();
      if (raw.length > 6000) return json({ error: "That build is too big to save." }, 413);
      let d; try { d = clean(JSON.parse(raw)); } catch { d = null; }
      if (!d) return json({ error: "That build couldn't be read." }, 400);
      const { blobs } = await store.list({ prefix: mine });
      if (blobs.length >= MAX && !blobs.some((b) => b.key === mine + d.id)) return json({ error: `Your arsenal is full (${MAX} guns). Remove one first.` }, 409);
      await store.setJSON(mine + d.id, d);
      return json({ item: d });
    }
    if (req.method === "DELETE") {
      if (url.searchParams.get("account") === "1") {
        const { blobs } = await store.list({ prefix: mine });
        await Promise.all(blobs.map((b) => store.delete(b.key)));
        await admin.deleteUser(user.id);
        return json({ ok: true });
      }
      const id = url.searchParams.get("id") || "";
      if (!ID.test(id)) return json({ error: "Which gun?" }, 400);
      await store.delete(mine + id);
      return json({ ok: true });
    }
    return json({ error: "Not allowed" }, 405);
  } catch (e) {
    console.error("arsenal", req.method, e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
};
export const config = { path: "/api/arsenal" };
