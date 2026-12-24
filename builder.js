/* Arsenal builder: which parts fit each gun, and how to draw them.
   Only parts whose store listing names this gun (or its thread / rail / tube size) go in here.
   cats: k id, label, none = what you get if you pick nothing, opts = part ids (from the site's parts list).
   lock = shown but switched off with this message until when(p) is true. needs(p) = extra parts a pick requires (added and priced automatically).
   draw(p) = picture layers back to front: {h:image, x,y,w,h2, t:transform}. sim = parts whose picture is the closest photo, not the exact part. */
window.BUILDER = [
{ id:"g19x", n:"VFC Glock 19X", note:"Tan gas blowback pistol by VFC / Elite Force", base:["g19x","g19xev"],
  cats:[
    {k:"fin",label:"Color",none:"Factory tan",opts:["ckod","ckbk"]},
    {k:"muz",label:"Muzzle",none:"Stock barrel",opts:["pmmfde","pmmbk","arcomp","killer","arc9","acsup","mbsup"]},
    {k:"dot",label:"Red dot",none:"Iron sights",opts:["sotacfde","sotacrmr","raid","mini"]},
    {k:"plate",label:"Dot plate",none:null,when:p=>!!p.dot,opts:["paplate","rwa"]},
    {k:"light",label:"Light",none:"No light",opts:["sotac","ne","sotacbk","wadsnbk"]},
    {k:"mw",label:"Magwell",none:"No magwell",opts:["mw"]},
    {k:"mag",label:"Magazine",none:"Comes with one mag",opts:["extmag","mag"]}
  ],
  needs:p=>{const r=[];if(p.muz&&p.muz!=="killer"&&p.muz!=="arc9")r.push({label:"Threaded barrel",p:"pabarrel",why:"your muzzle part screws onto it"});return r},
  sim:["arcomp","killer","arc9","acsup","mbsup","sotacrmr","raid","mini","ne","mw","sotac"],
  view:p=>{const s=p.muz==="acsup"||p.muz==="mbsup",e=p.mag==="extmag";return s?[-190,-42,810,512]:e?[-20,-14,690,436]:[0,-8,640,404]},
  draw:p=>{const s=p.fin==="ckod"?"_od":p.fin==="ckbk"?"_blk":"",L=[];
    const ext=p.mag==="extmag",mt=p.mw?"translate(488,387) rotate(-19.3)":"translate(486,381) rotate(-19.3)";
    L.push(ext?{h:"mag.webp",x:-45,y:-300,w:90,h2:300,t:mt}:{h:p.fin==="ckod"?"mag2_od.webp":"mag2.webp",x:-37,y:-262,w:74,h2:262,t:mt});
    L.push({h:`frame${s}.webp`,x:90,y:114.1,w:460,h2:264});
    if(p.mw)L.push({h:"guns/g19x/magwell.webp",x:400,y:332,w:160,h2:42});
    if(p.muz)L.push({h:"guns/g19x/barrel.webp",x:96,y:57,w:250,h2:51});
    if(p.muz==="pmmfde"||p.muz==="arcomp")L.push({h:"comp.webp",x:58,y:64,w:58,h2:38});
    if(["pmmbk","killer","arc9"].includes(p.muz))L.push({h:"comp_blk.webp",x:61,y:65,w:55,h2:46});
    if(p.muz==="acsup")L.push({h:"sup.webp",x:-157,y:58,w:275,h2:54});
    if(p.muz==="mbsup")L.push({h:"sup.webp",x:-82,y:58,w:200,h2:54});
    L.push({h:`slide${s}.webp`,x:113.5,y:52,w:436.5,h2:62.6});
    if(p.dot)L.push({h:p.dot==="sotacfde"?"rmr_de.webp":"rmr.webp",x:412,y:12,w:95,h2:52});
    if(p.light)L.push({h:p.light==="sotac"||p.light==="ne"?"light_de.webp":"light.webp",x:38,y:134,w:200,h2:83});
    return L}
},
{ id:"g17", n:"Elite Force Glock 17 Gen 5", note:"Black gas blowback pistol by VFC / Elite Force", base:["g17_gun"],
  cats:[
    {k:"muz",label:"Muzzle",none:"Stock barrel",opts:["g17_sup","acsup","mbsup","pmmbk","pmmfde"]}
  ],
  needs:p=>p.muz?[{label:"Threaded barrel",p:"g17_brl",why:"your muzzle part screws onto it"}]:[],
  sim:["acsup","mbsup","pmmbk","pmmfde"],
  view:p=>p.muz==="g17_sup"||p.muz==="acsup"||p.muz==="mbsup"?[-70,-140,1530,966]:[-190,-100,1300,821],
  draw:p=>{if(!p.muz)return[{h:"guns/g17/frame.webp",x:0,y:0,w:901,h2:627},{h:"guns/g17/slide.webp",x:0,y:0,w:901,h2:627}];
    const L=[{h:"guns/g17/barrel.webp",x:353,y:22,w:605,h2:99},{h:"guns/g17/frame.webp",x:0,y:0,w:901,h2:627},{h:"guns/g17/slide.webp",x:0,y:0,w:901,h2:627}];
    if(p.muz==="g17_sup")L.push({h:"guns/g17/sup.webp",x:886,y:-5,w:505,h2:145});
    const m=(h,x,y,w,h2)=>L.push({h,x:-w,y:0,w,h2,t:`translate(${x},${y}) scale(-1,1)`});
    if(p.muz==="acsup")m("sup.webp",893,18,486,100);
    if(p.muz==="mbsup")m("sup.webp",893,18,354,100);
    if(p.muz==="pmmbk")m("comp_blk.webp",897,29,98,80);
    if(p.muz==="pmmfde")m("comp.webp",897,31,102,74);
    return L}
},
{ id:"sr16", n:"VFC KAC SR16 E3 Mod 2", note:"Black gas blowback rifle by VFC", base:["bn_gun"],
  cats:[
    {k:"scope",label:"Scope",none:"Factory iron sights",opts:["bn_scope"]},
    {k:"dot",label:"Piggyback optic",none:"No piggyback optic",when:p=>!!p.scope,lock:"Pick a scope first",opts:["bn_dot","sotacrmr","sotacfde","raid","mini"]},
    {k:"laser",label:"Laser",none:"No laser",opts:["bn_peq"]},
    {k:"light",label:"Light",none:"No light",opts:["bn_light"]},
    {k:"muz",label:"Suppressor",none:"Factory flash hider",opts:["bn_sup"]},
    {k:"stock",label:"Stock",none:"Factory stock",opts:["bn_stock"]},
    {k:"grip",label:"Grip",none:"Factory grip",opts:["bn_grip"]},
    {k:"mag",label:"Spare mag",none:"Comes with one mag",opts:["bn_mag"]}
  ],
  needs:p=>p.dot&&p.scope?[{label:"Piggyback mount",p:"bn_dotmt",why:"it clamps the small dot onto the scope"}]:[],
  sim:["bn_sup","sotacrmr","sotacfde","raid","mini"],
  fit:{bn_gun:"The base gun. Comes with one 30rd mag. RedWolf lists this model as not for sale in the US, so check that a store can ship it to you. About $447 before shipping",
    bn_stock:"Made for mil-spec buffer tubes, the size this rifle uses",bn_grip:"Made for AR15 / M4 lowers",
    ...Object.fromEntries(["sotacrmr","raid","mini"].map(k=>[k,"RMR footprint, so it bolts onto the piggyback mount"])),
    sotacfde:"RMR footprint, so it bolts onto the piggyback mount. Take off the rail mount it comes with. Ships from overseas, so it can take weeks",
    bn_mag:"VFC's own V3 mag for its M4 gas rifles"},
  view:()=>[-40,-285,1460,922],
  draw:p=>{const D="guns/sr16/",I=(h,x,y,w,h2)=>({h:D+h+".webp",x,y,w,h2}),L=[];
    if(p.laser)L.push(I("peq",970,14,182,69));
    L.push(I("base",316,72.5,978,338.5));
    if(!p.scope)L.push(I("rear_f",453,45,49.5,73.5));
    if(!p.scope&&!p.laser&&!p.light)L.push(I("front_f",1141,41.5,48.5,67));
    if(p.muz)L.push(I("sup",1199,91,141,59.5));
    L.push(p.stock?I("stock",38.5,87,278.5,203.5):I("stock_f",17,93.5,307.5,194.5));
    L.push(p.grip?I("grip",362.4,185.2,103.5,150.5):I("grip_f",327.5,202,133.5,151));
    if(p.scope)L.push(I("scope",308.8,-43.5,449,125.5));
    if(p.scope&&p.dot){L.push(I("dotmount",647.1,-36.2,69,69.5));L.push(p.dot==="sotacfde"?{h:"rmr_de.webp",x:-69,y:0,w:69,h2:38,t:"translate(647.1,-72.7) scale(-1,1)"}:I("dot",647.1,-78.7,69,44))}
    if(p.light){L.push(I("lmount",1017,98,63.5,48));L.push(I("light",974,73,215.5,46.5))}
    return L}
}];

/* One studio background for every gun picture on the site. A = the picture's view box; id keeps ids unique on the page. */
window.STAGE = (A, id) => { const k = A[2] / 640, x = A[0] - 200 * k, y = A[1] - 200 * k, w = 1100 * k, h = 900 * k, g = 24 * k;
  return `<defs><radialGradient id="${id}s" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#d6d3cd"/><stop offset="1" stop-color="#8c8984"/></radialGradient><pattern id="${id}g" x="${A[0]}" y="${A[1]}" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M${g} 0H0V${g}" fill="none" stroke="#000" stroke-opacity=".05" stroke-width="${k}"/></pattern><filter id="${id}f" x="-30%" y="-60%" width="160%" height="260%"><feDropShadow dx="0" dy="${6 * k}" stdDeviation="${6 * k}" flood-opacity=".45"/></filter></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}s)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}g)"/>`; };
