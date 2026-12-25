// Each signed-in person's saved guns, filed under their account id. Two kinds:
//   own: a gun they really own and submitted (shown in My Arsenal). Its id is the same "ref" sent with the community form.
//   everything else: a Workbench build, just for fun, never shown to anyone else.
//   GET /api/arsenal            list my guns
//   POST /api/arsenal           save a gun (new, or same id to update it)
//   DELETE /api/arsenal?id=x    remove one
//   DELETE /api/arsenal?account=1  delete my guns and my account
import { getUser, admin } from "@netlify/identity";
import { getStore } from "@netlify/blobs";

const MAX = 60, MAX_OWN = 20;
const json = (b, status = 200) => new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json", "Cache-Control": "private, no-store" } });
const ID = /^[a-z0-9]{6,40}$/, KEY = /^[A-Za-z0-9_-]{1,40}$/;

const line = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
function cleanOwn(d) {
  if (!ID.test(d.id || "")) return null;
  const out = { id: d.id, own: true, model: line(d.model, 60), name: line(d.name, 60), parts: [], photo: "", prog: d.prog === true, next: line(d.next, 200), savedAt: Date.now() };
  if (!out.model || !Array.isArray(d.parts) || d.parts.length > 15) return null;
  for (const p of d.parts) {
    let u; try { u = new URL(String(p?.u)); } catch { return null; }
    if (!/^https?:$/.test(u.protocol) || u.href.length > 600) return null;
    out.parts.push({ t: line(p.t, 40), u: u.href });
  }
  if (d.photo) { if (typeof d.photo !== "string" || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(d.photo)) return null; out.photo = d.photo; }
  return out;
}

function clean(d) {
  if (d && typeof d === "object" && d.own === true) return cleanOwn(d);
  if (!d || typeof d !== "object" || !KEY.test(d.gun || "")) return null;
  const out = { id: ID.test(d.id || "") ? d.id : crypto.randomUUID().replace(/-/g, ""), gun: d.gun, nick: String(d.nick || "").trim().slice(0, 40), savedAt: Date.now() };
  if (ID.test(d.ref || "")) out.ref = d.ref;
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
      if (raw.length > 110000) return json({ error: "That build is too big to save." }, 413);
      let d; try { d = clean(JSON.parse(raw)); } catch { d = null; }
      if (d && !d.own && raw.length > 6000) return json({ error: "That build is too big to save." }, 413);
      if (!d) return json({ error: "That build couldn't be read." }, 400);
      // guns they own and Workbench builds are filed separately, each with its own limit
      const dir = mine + (d.own ? "own/" : ""), { blobs } = await store.list({ prefix: mine });
      const same = blobs.filter((b) => b.key.startsWith(mine + "own/") === !!d.own), max = d.own ? MAX_OWN : MAX;
      if (same.length >= max && !same.some((b) => b.key === dir + d.id)) return json({ error: `${d.own ? "Your arsenal" : "Your Workbench"} is full (${max} guns). Remove one first.` }, 409);
      await store.setJSON(dir + d.id, d);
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
      await store.delete(mine + (url.searchParams.get("own") === "1" ? "own/" : "") + id);
      return json({ ok: true });
    }
    return json({ error: "Not allowed" }, 405);
  } catch (e) {
    console.error("arsenal", req.method, e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
};
export const config = { path: "/api/arsenal" };
