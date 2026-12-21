/* Community builds. Each one is reviewed before it is added here, and every part is checked to fit the listed gun.
   Each build works like our own builds: same page, parts come apart and go back together, each part has a price and a store link.
   Parts: n name, s store, p price, u link, st stock status (in/out/na), f fit check against the gun, m:1 = matched from the photo (builder didn't name it), incl:1 = comes with the gun.
   cut: real-photo cutouts (from the builder's own photos) placed in one coordinate space. x,y = where the part sits on the gun.
        o1 = first move (slide off), o2 = where it ends up when taken apart. tag = label spot [x, y, anchor, ax, ay]. */
/* EXAMPLE ENTRY (format reference only, not shown on the site). Copy this shape for new builds:
{
  parts: {
    cj_gun:   {n:"Matrix \"Calico Jack\" Metal M4 AEG (Carbine / Advanced Receiver)", s:"Evike", p:255, u:"https://www.evike.com/products/21567/Matrix-Calico-Jack-Metal-M4-Airsoft-AEG-Rifle-w-M-LOK-Handguard-and-MOSFET-Model-Carbine-Advanced-Receiver/", st:"na", f:"The base gun. Made by Double Eagle, 380-410 FPS, M-LOK handguard, comes with a 180rd mid-cap mag",
               nx:"The builder listed a Matrix Calico Jack metal M4. Matrix sells it in a few lengths and receiver styles, so the exact version on this build may be slightly different."},
    cj_dot:   {n:"SIG Sauer AIR R5 red dot sight", s:"Evike", p:59, u:"https://www.evike.com/products/105330/SIG-Sauer-AIR-R5-MRD-Mini-Red-Dot-Sight/", st:"na", f:"Built-in Picatinny mount clamps straight onto the Calico Jack's flat top rail",
               nx:"The builder listed a \"Sig Sauer air guns 1x30 red dot\". We couldn't find that exact sight for sale, so this is the SIG airgun red dot that looks the same in the photo."},
    cj_sup:   {n:"Angel Custom HIVE mock suppressor (130mm, 14mm CCW)", s:"Evike", p:39.99, u:"https://evike.com/products/64804", st:"na", f:"14mm CCW threads, the thread Matrix M4 outer barrels use. Screws on in place of the flash hider",
               nx:"The builder listed a \"mock suppressor\" with no brand, and it's wrapped in camo in the photo. This one is the same size and thread, but it may not be the same brand."},
    cj_peq:   {n:"Matrix mock PEQ-15 LA-5 battery box with laser (tan)", s:"Evike", p:59, u:"https://www.evike.com/products/95319/Matrix-Mock-PEQ-15-LA-5-Battery-Box-w-Green-Laser-Color-Tan/", st:"na", f:"Picatinny mount. Sits on a Picatinny section on the M-LOK handguard; add an M-LOK rail section if your handguard has no rail there",
               nx:"The builder listed a \"PEQ-15\". This tan mock PEQ-15 matches the photo, but it may not be the same brand."},
    cj_stock: {n:"ICS UKSR adjustable stock (black)", s:"Evike", p:102, u:"https://www.evike.com/products/63279/ICS-UKSR-Adjustable-Sniper-Rifle-Stock-for-M4-M16-Series-Airsoft-AEGs-Color-Black/", st:"na", f:"Listed for M4 / M16 AEGs; fits over the standard M4 stock buffer tube the Calico Jack comes with",
               nx:"Not the stock in the photo. The builder's stock looks like a Magpul PRS Lite, but that one is made for real-gun buffer tubes and isn't confirmed to fit the Calico Jack. This is a PRS-style adjustable stock that is listed to fit, and it looks a little different."},
    cj_grip:  {n:"Strike Industries LINK Cobra M-LOK angled foregrip w/ cable management (black)", s:"Evike", p:25.95, u:"https://www.evike.com/products/97851/Strike-Industries-LINK-Cobra-M-LOK-and-Keymod-Tactical-Foregrip-w-Cable-Management/", st:"na", f:"M-LOK mount, bolts straight into the slots on the Calico Jack's M-LOK handguard",
               nx:"The builder didn't list this part; it's in the photo, partly under the tape. This M-LOK angled grip matches its shape and cable routing, but it may not be the same brand."},
    cj_mag:   {n:"Poseidon M904 180rd mid-cap mag (tan)", s:"Evike", p:0, incl:1, u:"https://evike.com/products/67567", st:"na", f:"Matrix M904 mag, the Calico Jack's own mag. One comes with the gun; this link is for spares ($11.95)",
               nx:"The builder listed \"Mag\". This is the Calico Jack's own tan mag, which matches the photo. The pull tab on the bottom of the builder's mag is an add-on that isn't included."}
  },
  gun: {
    id: "cjm4", comm: {by:"Hgswerd", added:"2026-12-20", real:true},
    n: "Matrix \"Calico Jack\" M4",
    note: "Real build by Hgswerd, from their own photos. Metal M4 AEG made by Double Eagle.",
    builds: [{
      n: "Henry's build", look: "cj-henry",
      d: "Tan Calico Jack with a SIG red dot, a mock PEQ-15 box, an angled M-LOK foregrip, a long mock suppressor and a PRS-style stock. Multicam wraps on the handguard and grip. The builder didn't name every exact part, so parts marked \"Closest match\" fit this gun but may not be the exact ones in the photos.",
      cut: {
        dir: "community/henrys-build/",
        A: [50,-205,1920,1212], B: [-320,-440,2700,1705],
        layers: [
          {k:"mag",   img:"cut_mag.webp",   x:1590,y:520, w:170, h:471, o1:[0,30],   o2:[-20,60],  key:"cmag",   tag:[1575,800,"end",1590,780], name:"Mag"},
          {k:"grip",  img:"cut_grip.webp",  x:518, y:310, w:272, h:95,  o1:[0,90],   o2:[500,330], key:"cgrip", tag:[654,450,"middle",654,402], name:"Foregrip"},
          {k:"base",  img:"cut_base.webp",  x:308, y:142, w:1199,h:461, key:"cgun", tag:[760,470,"middle",700,330], name:"Calico Jack M4 (gun)"},
          {k:"stock", img:"cut_stock.webp", x:1503,y:235, w:444, h:310, o1:[110,0],  o2:[330,330], key:"cstock", tag:[1725,620,"middle",1725,545], name:"Stock"},
          {k:"sup",   img:"cut_sup.webp",   x:129, y:213, w:183, h:109, o1:[-110,0], o2:[-170,330], key:"csup",  tag:[220,400,"middle",220,322], name:"Suppressor"},
          {k:"peq",   img:"cut_peq.webp",   x:236, y:123, w:283, h:96,  o1:[0,-70],  o2:[-190,-330], key:"cpeq", tag:[215,160,"end",240,170], name:"PEQ box"},
          {k:"dot",   img:"cut_dot.webp",   x:953, y:64,  w:180, h:148, o1:[0,-90],  o2:[130,-380], key:"cdot",  tag:[1150,120,"start",1130,130], name:"Red dot"}
        ]
      },
      slots: [
        ["Gun",["cj_gun"],"cgun"],["Red dot",["cj_dot"],"cdot"],["Suppressor",["cj_sup"],"csup"],
        ["PEQ box",["cj_peq"],"cpeq"],["Foregrip",["cj_grip"],"cgrip"],["Stock",["cj_stock"],"cstock"],["Mag",["cj_mag"],"cmag"]
      ]
    }]
  }
}
*/
window.COMMUNITY = [
];

/* Draws a community build's take-apart picture from its cutouts. */
window.CUT = function (b, prices) {
  const c = b.cut, esc = t => String(t).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
  let css = "", body = "";
  c.layers.forEach((L, i) => {
    const id = "cm-" + L.k, mv = !!L.o2;
    if (mv) {
      const d = (i % 3) * 4, a = 6 + d, m = 32 + d, e = 56 + d;
      const kf = `{0%,${a}%{transform:translate(0,0)}${m}%{transform:translate(${L.o1[0]}px,${L.o1[1]}px)}${e}%,100%{transform:translate(${L.o2[0]}px,${L.o2[1]}px)}}`;
      css += `@keyframes ${id}O${kf}@keyframes ${id}I${kf}.ex #${id}{animation:${id}O 2.6s cubic-bezier(.45,0,.25,1) both}.as #${id}{animation:${id}I 2.6s cubic-bezier(.45,0,.25,1) reverse both}`;
    }
    const t = L.tag, pr = prices[L.key], nm = (b.close && b.close[L.key] ? "≈ " : "") + L.name;
    const tag = t ? `<text class="tag" data-key="${L.key}" data-ax="${t[3]}" data-ay="${t[4]}" x="${t[0]}" y="${t[1]}" text-anchor="${t[2]}"><tspan class="tn">${esc(nm)}</tspan><tspan class="tp" x="${t[0]}" dy="84">${esc(pr || "")}</tspan></text>` : "";
    body += `<g class="mv" id="${id}"><image href="${esc(c.dir + L.img)}" x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" filter="url(#csh)"/>${tag}</g>`;
  });
  return `<svg id="cutSvg" viewBox="${c.A.join(" ")}" role="img" aria-label="${b.comm?"The finished build, made from the builder's photos.":"The finished build, made from real product photos."} Tap to take it apart and see each part's price.">
<style>${css}#cutSvg .tag{font-size:60px}#cutSvg .tag .tp{font-size:84px}#cutSvg .pill{stroke-width:3.6}#cutSvg .ld{stroke-width:4.8;stroke-dasharray:9 9}#cutSvg .dotk{r:10px}.as #rigc{animation:shk .22s 2.45s}#cutSvg .mv{transform-box:view-box}#cutSvg .lbl:has(+ .lg) .dotk,#cutSvg .lbl:has(+ .lg) .ld{display:none}#cutSvg .lg .tn{fill:#f3d9a4}</style>
<defs><radialGradient id="cspot" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#d6d3cd"/><stop offset="1" stop-color="#8c8984"/></radialGradient>
<pattern id="cgrid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke="#000" stroke-opacity=".05" stroke-width="3"/></pattern>
<filter id="csh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-opacity=".45"/></filter></defs>
<rect x="-1200" y="-1200" width="5000" height="4000" fill="url(#cspot)"/><rect x="-1200" y="-1200" width="5000" height="4000" fill="url(#cgrid)"/>
<g id="rigc">${body}</g>${b.close ? `<text class="tag lg" x="${c.B[0]+40}" y="${c.B[1]+80}" text-anchor="start"><tspan class="tn">≈ = closest match, may not be the exact part</tspan></text>` : ""}</svg>`;
};
