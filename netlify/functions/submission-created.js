// Runs automatically every time Netlify accepts a form submission (spam is filtered out first).
// Sends the submitter a "thanks for your build" email from hello@loadoutgallery.com via Resend.
// Needs these Netlify environment variables:
//   RESEND_API_KEY  - from resend.com (domain loadoutgallery.com verified there)
//   FROM_EMAIL      - optional, defaults to "Loadout Gallery <hello@loadoutgallery.com>"
// Until RESEND_API_KEY is set, this does nothing, so it is safe to deploy first.

const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

exports.handler = async (event) => {
  try {
    const { payload } = JSON.parse(event.body || "{}");
    if (!payload || payload.form_name !== "build-submit") return { statusCode: 200, body: "skip: other form" };

    const d = payload.data || {};
    const to = String(d.email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { statusCode: 200, body: "skip: no email given" };

    const key = process.env.RESEND_API_KEY;
    if (!key) { console.log("RESEND_API_KEY not set; thank-you email skipped"); return { statusCode: 200, body: "skip: not configured" }; }
    const from = process.env.FROM_EMAIL || "Loadout Gallery <hello@loadoutgallery.com>";

    const name = String(d.name || "").trim() || "there";
    const build = String(d.build || "").trim() || "your build";
    const gun = String(d.gun || "").trim();
    let parts = 0;
    for (let i = 1; i <= 15; i++) if (String(d[`part${i}_url`] || "").trim()) parts++;
    const hasPhoto = !!d.photo && (typeof d.photo === "string" ? d.photo : d.photo.url);

    const subject = `Thanks for submitting ${build} to Loadout Gallery`;
    const text =
`Hey ${name},

Thanks for submitting your build to Loadout Gallery! We got it.

Build: ${build}${gun ? `\nGun: ${gun}` : ""}
Parts listed: ${parts}${hasPhoto ? "\nPhoto: included" : ""}

Every build gets checked before it goes up: we make sure each part is real, in stock, and fits your gun. We'll email you here once it's live, or if we have a question about a part.

Thanks for being part of the community,
Loadout Gallery
https://loadoutgallery.com`;

    const html = `<!doctype html><html><body style="margin:0;background:#f6f3ee;font-family:Barlow,Arial,sans-serif;color:#262421">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:14px;border:1px solid #e2dbcf">
<tr><td style="padding:20px 24px;border-bottom:1px solid #e2dbcf;font:800 24px Arial,sans-serif">Loadout<span style="color:#8b6a40">Gallery</span></td></tr>
<tr><td style="padding:24px;font-size:16px;line-height:1.6">
<h1 style="margin:0 0 10px;font:800 26px/1.15 Arial,sans-serif">Thanks for submitting your build!</h1>
<p style="margin:0 0 16px">Hey ${esc(name)}, we got it.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;background:#f6f3ee;border-radius:10px;margin:0 0 16px"><tr><td style="padding:14px 16px;font-size:15px">
<b>Build:</b> ${esc(build)}<br>${gun ? `<b>Gun:</b> ${esc(gun)}<br>` : ""}<b>Parts listed:</b> ${parts}${hasPhoto ? "<br><b>Photo:</b> included" : ""}
</td></tr></table>
<p style="margin:0 0 16px">Every build gets checked before it goes up: we make sure each part is real, in stock, and fits your gun. We'll email you here once it's live, or if we have a question about a part.</p>
<p style="margin:0 0 22px">Thanks for being part of the community.</p>
<a href="https://loadoutgallery.com" style="display:inline-block;padding:12px 22px;border-radius:22px;background:#262421;color:#fff;text-decoration:none;font-weight:700">Browse builds</a>
</td></tr></table>
<p style="font-size:12px;color:#6e685e;margin:14px 0 0">You're getting this because you submitted a build on loadoutgallery.com.</p>
</td></tr></table></body></html>`;

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: "hello@loadoutgallery.com", subject, text, html }),
    });
    const out = await r.text();
    if (!r.ok) console.error("Resend error", r.status, out);
    return { statusCode: 200, body: r.ok ? "sent" : "send failed" };
  } catch (e) {
    console.error("thank-you email failed", e);
    return { statusCode: 200, body: "error" };
  }
};
