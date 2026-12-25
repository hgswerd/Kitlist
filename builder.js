/* Arsenal builder: which parts fit each gun, and how to draw them.
   Only parts whose store listing names this gun (or its thread / rail / tube size) go in here.
   cats: k id, label, none = what you get if you pick nothing, opts = part ids (from the site's parts list).
   lock = shown but switched off with this message until when(p) is true. needs(p) = extra parts a pick requires (added and priced automatically).
   draw(p) = picture layers back to front: {h:image, x,y,w,h2, t:transform}. sim = parts whose picture is the closest photo, not the exact part. */
/* height / width of the SR16 sight photos */
const HR={exps_bk: 0.7714, exps_de: 0.8, tii: 1.0286, chroma: 0.4781, ta31_de: 0.4471};
const DZ=0.3900,SR=0.8326; /* light and rail-mounted sight, height / width */
const HS=50.9; /* height of the hand stop */
window.BUILDER = [
{ id:"g19x", n:"VFC Glock 19X", note:"Tan gas blowback pistol by VFC / Elite Force", base:["g19x","g19xev"],
  cats:[
    {k:"fin",label:"Color",none:"Factory tan",opts:["ckod","ckbk"]},
    {k:"muz",label:"Muzzle",none:"Stock barrel",opts:["comp2fde","comp2bk","pmmfde","pmmbk","arcomp","killer","arc9","acsup","emgsup","emgsupde","mbsup"]},
    {k:"dot",label:"Red dot",none:"Iron sights",opts:["bn_dot","sotacfde","srobk","rmrhd","raid","sotacrmr","mini"]},
    {k:"plate",label:"Dot plate",none:null,when:p=>!!p.dot,opts:["evplate","paplate","rwa"]},
    {k:"light",label:"Light",none:"No light",opts:["wads2de","wads2bk","sotac","ne","sotacbk","wadsnbk","tlr7de","tlr7bk","x3bde","x3bbk","xh15bk","tlr9bk"]},
    {k:"mw",label:"Magwell",none:"No magwell",opts:["mw","mwbk"]},
    {k:"mag",label:"Magazine",none:"Comes with one mag",opts:["mag","gmagbk","extmag"]},
    {k:"noz",label:"Inside: nozzle spring",none:"Factory spring",opts:["nzs"]},
    {k:"rod",label:"Inside: guide rod",none:"Factory guide rod",opts:["grod"]},
    {k:"ham",label:"Inside: hammer",none:"Factory hammer",opts:["efham"]}
  ],
  needs:p=>{const r=[];if(p.muz&&p.muz!=="killer"&&p.muz!=="arc9")r.push({label:"Threaded barrel",p:"pabarrel",why:"your muzzle part screws onto it"});return r},
  sim:["pmmfde","pmmbk","arcomp","killer","arc9","mbsup","sotacfde","sotacrmr","mini","ne","mw","mwbk","sotac","sotacbk","wadsnbk","gmagbk"],
  fit:{bn_dot:"RMR-style dot; the store says it has the original footprint, so it should fit the plate. Not confirmed on this gun"},
  view:p=>{if(p.light==="tlr9bk"&&!["acsup","mbsup","emgsup","emgsupde"].includes(p.muz))return p.mag==="extmag"?[-130,-30,910,575]:[-85,-33,725,458];const s=p.muz==="acsup"||p.muz==="mbsup",e=p.mag==="extmag";if(/^emgsup/.test(p.muz))return e?[-245,-32,930,588]:[-245,-45,890,563];return s&&e?[-225,-30,910,575]:s?[-190,-42,810,512]:e?[-130,-30,910,575]:p.dot==="srobk"?[-20,-30,680,430]:[0,-8,640,404]},
  draw:p=>{const s=p.fin==="ckod"?"_od":p.fin==="ckbk"?"_blk":"",L=[],G="guns/g19x/",dy=p.mw?8:0;
    L.push(p.mag==="extmag"?{h:G+"mag_ext.webp",x:346,y:84+dy,w:243.8,h2:447.7}:{h:G+(p.mag==="gmagbk"?"mag_bk":"mag_tan")+".webp",x:350,y:85+dy,w:194.6,h2:291.2});
    L.push({h:`frame${s}.webp`,x:90,y:114.1,w:460,h2:264});
    if(p.mw)L.push({h:G+(p.mw==="mwbk"?"magwell_bk":"magwell")+".webp",x:400,y:332,w:160,h2:42});
    if(p.muz)L.push({h:"guns/g19x/barrel.webp",x:96,y:57,w:250,h2:51});
    if(["comp2fde","pmmfde","arcomp"].includes(p.muz))L.push({h:G+"comp_de.webp",x:49,y:60,w:77.8,h2:82.4});
    if(["comp2bk","pmmbk","killer","arc9"].includes(p.muz))L.push({h:G+"comp_bk.webp",x:49,y:60,w:77.8,h2:84.9});
    if(/^emgsup/.test(p.muz))L.push({h:G+(p.muz==="emgsupde"?"can_de":"can")+".webp",x:-206,y:39,w:322,h2:91});
    if(p.muz==="acsup")L.push({h:G+"acsup.webp",x:-160,y:49.5,w:276,h2:70});
    if(p.muz==="mbsup")L.push({h:"sup.webp",x:-82,y:58,w:200,h2:54});
    L.push({h:`slide${s}.webp`,x:113.5,y:52,w:436.5,h2:62.6});
    if(p.dot==="srobk")L.push({h:G+"sro_bk.webp",x:389,y:-11.7,w:119,h2:76.2});else if(p.dot==="rmrhd")L.push({h:G+"rmrhd_bk.webp",x:398,y:3.2,w:110,h2:61.3});else if(p.dot==="raid")L.push({h:G+"raid.webp",x:406,y:8.5,w:104,h2:56});else if(p.dot)L.push({h:G+(p.dot==="sotacfde"?"rmr_tan":"rmr_bk")+".webp",x:410,y:3.5,w:98,h2:61});
    if(p.light==="tlr7de"||p.light==="tlr7bk")L.push({h:G+`tlr_${p.light.slice(4)}.webp`,x:80,y:136,w:166,h2:81});else if(p.light==="wads2de"||p.light==="wads2bk")L.push({h:G+`light_${p.light.slice(5)}.webp`,x:34,y:137,w:205,h2:79});else if(p.light==="tlr9bk")L.push({h:G+"tlr9_bk.webp",x:-57,y:136,w:307,h2:98});else if(p.light==="xh15bk")L.push({h:G+"xh15_bk.webp",x:6,y:135,w:248,h2:100.0});else if(p.light)L.push({h:G+(p.light==="sotac"||p.light==="ne"||p.light==="x3bde"?"x300_de":"x300_bk")+".webp",x:16,y:134,w:226,h2:90});
    return L}
},
{ id:"g17", n:"Elite Force Glock 17 Gen 5", note:"Black gas blowback pistol by VFC / Elite Force", base:["g17_gun"],
  cats:[
    {k:"muz",label:"Muzzle",none:"Stock barrel",opts:["g17_sup","emgsup","emgsupde","comp2bk","comp2fde","pmmbk","pmmfde","acsup","mbsup"]},
    {k:"dot",label:"Red dot",none:"Iron sights",opts:["bn_dot","srobk","rmrhd","raid","sotacfde","sotacrmr","mini"]},
    {k:"plate",label:"Dot plate",none:null,when:p=>!!p.dot,opts:["evplate","paplate","rwa"]},
    {k:"light",label:"Light",none:"No light",opts:["wads2bk","wads2de","wadsnbk","sotacbk","sotac","tlr7bk","tlr7de","x3bbk","x3bde","xh15bk","tlr9bk"]},
    {k:"mag",label:"Magazine",none:"Comes with one mag",opts:["gmagbk","extmag"]},
    {k:"ham",label:"Inside: hammer",none:"Factory hammer",opts:["efham"]}
  ],
  needs:p=>p.muz?[{label:"Threaded barrel",p:"g17_brl",why:"your muzzle part screws onto it"}]:[],
  sim:["mbsup","pmmbk","pmmfde","wadsnbk","sotacbk","sotac","gmagbk","sotacfde","sotacrmr","mini"],
  fit:{bn_dot:"RMR-style dot; the store says it has the original footprint, so it should fit the plate. Not confirmed on this gun",paplate:"Pick the Gen 5 option, which is listed for the Glock 17",rwa:"Listed for the VFC Glock 17 Gen 5. Raised iron sights line up with the dot",tlr7de:"Compact 500 lumen light. Comes with several rail plates; the store doesn't name the Glock 17",tlr7bk:"Compact 500 lumen light. Comes with several rail plates; the store doesn't name the Glock 17",wadsnbk:"Comes with two rail mounts. Clamps onto the Glock's front rail",sotacbk:"Picatinny mount. Clamps onto the Glock's front rail",sotac:"Picatinny mount. Clamps onto the Glock's front rail"},
  view:p=>{const v=(()=>{const s=p.muz==="g17_sup"||p.muz==="acsup"||p.muz==="mbsup",e=p.mag==="extmag";if(/^emgsup/.test(p.muz))return e?[-140,-90,1700,1075]:[-70,-160,1640,1036];return e?[-140,-90,1660,1049]:s?[-70,-140,1530,966]:p.light==="tlr9bk"?[-150,-100,1360,859]:[-190,-100,1300,821]})();return p.dot?[v[0]-v[2]*.03,v[1]-45,v[2]*1.06,v[3]*1.06]:v},
  draw:p=>{const L=[],G="guns/g19x/",m=(h,x,y,w,h2)=>L.push({h,x:-w,y:0,w,h2,t:`translate(${x},${y}) scale(-1,1)`});
    if(p.mag==="extmag")m(G+"mag_ext.webp",-32,30,427,760);else L.push({h:"guns/g17/mag.webp",x:49,y:111,w:331,h2:495});
    if(p.muz)L.push({h:"guns/g17/barrel.webp",x:353,y:22,w:605,h2:99});
    if(p.muz==="comp2bk"||p.muz==="pmmbk")m(G+"comp_bk.webp",869,16,161,176);
    if(p.muz==="comp2fde"||p.muz==="pmmfde")m(G+"comp_de.webp",869,16,161,171);
    L.push({h:"guns/g17/frame_nomag.webp",x:0,y:0,w:901,h2:627},{h:"guns/g17/slide.webp",x:0,y:0,w:901,h2:627});
    if(p.dot==="raid")m(G+"raid.webp",96,-84,196,106.4);else if(p.dot){const d={srobk:["sro_bk",224,143],rmrhd:["rmrhd_bk",207,115.3],sotacfde:["rmr_tan",184,119.2]}[p.dot]||["rmr_bk",184,119.2];L.push({h:"guns/g17/"+d[0]+".webp",x:96,y:22-d[2],w:d[1],h2:d[2]})}
    if(p.muz==="g17_sup")L.push({h:"guns/g17/sup.webp",x:886,y:-5,w:505,h2:145});
    if(/^emgsup/.test(p.muz))L.push({h:G+(p.muz==="emgsupde"?"can_de":"can")+".webp",x:0,y:0,w:605,h2:171,t:"translate(1492,151) rotate(180)"});
    if(p.muz==="acsup")m(G+"acsup.webp",884,0,519,131);
    if(p.muz==="mbsup")m("sup.webp",893,18,354,100);
    if(p.light==="tlr7de"||p.light==="tlr7bk")L.push({h:`guns/g17/tlr_${p.light.slice(4)}.webp`,x:584,y:163,w:312,h2:152});else if(p.light==="wads2de"||p.light==="wads2bk")m(G+`light_${p.light.slice(5)}.webp`,597,165,385,148);else if(p.light==="tlr9bk")L.push({h:"guns/g17/tlr9_bk.webp",x:560,y:163,w:578,h2:184});else if(p.light==="xh15bk")L.push({h:"guns/g17/xh15_bk.webp",x:580,y:161,w:466,h2:187.9});else if(p.light)L.push({h:"guns/g17/"+(p.light==="sotac"||p.light==="x3bde"?"x300_de":"x300_bk")+".webp",x:590,y:160,w:425,h2:169});
    return L}
},
{ id:"sr16", n:"VFC KAC SR16 E3 Mod 2", note:"Black gas blowback rifle by VFC", base:["bn_gun"],
  cats:[
    {k:"scope",label:"Main sight",none:"Factory iron sights",opts:["bn_scope","expsbk","expsde","tii","chroma","ta31de","lpvo14"]},
    {k:"dot",label:"Piggyback optic",none:"No piggyback optic",when:p=>p.scope==="bn_scope",lock:"Goes on the SIG scope only",opts:["bn_dot","sotacrmr","sotacfde","raid","mini"]},
    {k:"laser",label:"Laser",none:"No laser",opts:["bn_peq","mawlbk"]},
    {k:"light",label:"Light",none:"No light",opts:["bn_light","m340de"]},
    {k:"fg",label:"Foregrip",none:"No foregrip",opts:["bcmvfg","ptshs","ncvfg","ddvfg","sifg"]},
    {k:"muz",label:"Suppressor",none:"Factory flash hider",opts:["bn_sup","acsup","emgsup","emgsupde"]},
    {k:"stock",label:"Stock",none:"Factory stock",opts:["bn_stock","slmbk","slmde"]},
    {k:"grip",label:"Grip",none:"Factory grip",opts:["bn_grip","epgbk","epgde"]},
    {k:"mag",label:"Spare mag",none:"Comes with one mag",opts:["bn_mag","vmagbk"]},
    {k:"hop",label:"Inside: hop-up",none:"Factory hop-up",opts:["srhop"]},
    {k:"bcg",label:"Inside: bolt carrier",none:"Factory bolt carrier",opts:["srbcg"]}
  ],
  needs:p=>p.scope==="lpvo14"?[{c:"scope",label:"Scope mount",p:"aeromnt",why:"this scope needs a 30mm mount"}]:p.dot&&p.scope?[{label:"Piggyback mount",p:"bn_dotmt",why:"it clamps the small dot onto the scope"}]:[],
  sim:["epgde","bn_sup","sotacrmr","sotacfde","mini"],
  fit:{bn_gun:"The base gun. Comes with one 30rd mag. RedWolf lists this model as not for sale in the US, so check that a store can ship it to you. About $447 before shipping",
    bn_stock:"Made for mil-spec buffer tubes, the size this rifle uses",bn_grip:"Made for AR15 / M4 lowers",
    ...Object.fromEntries(["sotacrmr","raid","mini"].map(k=>[k,"RMR footprint, so it bolts onto the piggyback mount"])),
    sotacfde:"RMR footprint, so it bolts onto the piggyback mount. Take off the rail mount it comes with. Ships from overseas, so it can take weeks",
    acsup:"14mm CCW threads, the same as the SR-16's barrel. 110mm long, 28mm wide. Has a white Semper Fi logo on one side; the picture shows the plain side",emgsup:"14mm CCW threads, the same as the SR-16's barrel. 132mm long, 38mm wide. Airsoft only, won't fit a real gun",
    emgsupde:"14mm CCW threads, the same as the SR-16's barrel. 132mm long, 38mm wide. Airsoft only, won't fit a real gun",
    bn_mag:"VFC's own V3 mag for its M4 gas rifles"},
  view:()=>[-40,-285,1460,922],
  draw:p=>{const D="guns/sr16/",I=(h,x,y,w,h2)=>({h:D+h+".webp",x,y,w,h2}),L=[];
    const F=(h,x,y,w,h2,d="guns/sr16/")=>L.push({h:d+h+".webp",x:-w,y:0,w,h2,t:`translate(${x},${y}) scale(-1,1)`});
    if(p.laser==="mawlbk")L.push(I("mawl",955,-16.7,195,102.7));else if(p.laser)L.push(I("peq",970,14,182,69));
    const V={bcmvfg:[900,96,117.8],ptshs:[905,78,HS],ncvfg:[905,77,124.5],ddvfg:[909,66,124.6]}[p.fg];if(V)L.push(I(p.fg==="bcmvfg"||p.fg==="ptshs"?p.fg:p.fg+"_side",V[0],150,V[1],V[2]));else if(p.fg)L.push(I("fgrip",930,150,70,50));
    if(p.mag==="vmagbk")L.push(I("vmag",551,131,111,284));
    L.push(I(p.mag==="vmagbk"?"base_nomag":"base",316,72.5,978,338.5));
    if(!p.scope)L.push(I("rear_f",453,45,49.5,73.5));
    if(!p.scope&&!p.laser&&!p.light)L.push(I("front_f",1141,41.5,48.5,67));
    if(p.muz==="acsup")F("acsup",1199,99.5,167,42.4,"guns/g19x/");else if(/^emgsup/.test(p.muz))L.push({h:`guns/g19x/${p.muz==="emgsupde"?"can_de":"can"}.webp`,x:0,y:0,w:196,h2:55.4,t:"translate(1391,148.5) rotate(180)"});else if(p.muz)L.push(I("sup",1199,91,141,59.5));
    if(p.stock==="slmbk"||p.stock==="slmde")L.push(I("tube_f",296.5,93.5,28,194.5),I(p.stock==="slmde"?"slm_de":"slm_bk",80,91,225,166.5));else L.push(p.stock?I("stock",38.5,87,278.5,203.5):I("stock_f",17,93.5,307.5,194.5));
    L.push(p.grip==="epgbk"||p.grip==="epgde"?I(p.grip==="epgde"?"epg_de":"epg_bk",352.9,176.7,120.6,182.1):p.grip?I("grip",362.4,185.2,103.5,150.5):I("grip_f",327.5,202,133.5,151));
    const O={expsbk:["exps_bk",500,-28,147],expsde:["exps_de",500,-32,147],tii:["tii",515,-22,103],chroma:["chroma",420,-25,228],ta31de:["ta31_de",424,-16,223]}[p.scope];
    if(O)L.push(I(O[0],O[1],84-O[3]*HR[O[0]],O[3],O[3]*HR[O[0]]));else if(p.scope==="lpvo14")L.push(I("lpvo",383,-48,380,101.2),I("aeromnt",450,-24,243,107.7));else if(p.scope)L.push(I("scope",308.8,-43.5,449,125.5));
    if(p.scope==="bn_scope"&&p.dot){L.push(I("dotmount",647.1,-36.2,69,69.5));L.push(p.dot==="sotacfde"?{h:"guns/g19x/rmr_tan.webp",x:-69,y:0,w:69,h2:43,t:"translate(647.1,-77.7) scale(-1,1)"}:p.dot==="raid"?{h:"guns/g19x/raid.webp",x:-72,y:0,w:72,h2:38.8,t:"translate(646,-73.4) scale(-1,1)"}:I("dot",647.1,-78.7,69,44))}
    if(p.light==="m340de")L.push(I("m340_de",991,78,170,57));else if(p.light){L.push(I("lmount",1017,98,63.5,48));L.push(I("light",974,73,215.5,46.5))}
    return L}
},
{ id:"calico", n:"Matrix Calico Jack M4", note:"Black electric rifle by Double Eagle", base:["cjgun"],
  cats:[
    {k:"bat",label:"Battery (not included with the gun)",none:"I already have one",opts:["cjbat"]},
    {k:"chg",label:"Charger",none:"I already have one",opts:["cjchg"]},
    {k:"scope",label:"Main sight",none:"Flip-up sights that come with it",opts:["tii","expsbk","expsde","chroma","ta31de","lpvo14","bn_scope"]},
    {k:"laser",label:"Laser",none:"No laser",opts:["bn_peq","mawlbk"]},
    {k:"light",label:"Light",none:"No light",opts:["m340de","bn_light"]},
    {k:"fg",label:"Foregrip",none:"No foregrip",opts:["bcmvfg","ptshs","ncvfg","ddvfg","sifg"]},
    {k:"muz",label:"Suppressor",none:"Factory orange tip",opts:["acsup","emgsup","emgsupde"]},
    {k:"grip",label:"Grip",none:"Factory grip",opts:["epgaeg"]},
    {k:"mag",label:"Spare mag",none:"Comes with one 180rd mag",opts:["mid140","posmag"]},
    {k:"hop",label:"Inside: hop-up",none:"Factory hop-up bucking",opts:["cjbuck"]}
  ],
  needs:p=>p.scope==="lpvo14"?[{c:"scope",label:"Scope mount",p:"aeromnt",why:"this scope needs a 30mm mount"}]:[],
  sim:["epgaeg","posmag"],
  fit:{tii:"Clamps to the flat top rail. Pick a mount style on the store page and confirm the mount and stock before you pay",expsbk:"Built-in lever mount clamps to the flat top rail",
    bn_scope:"Comes with its own mount that clamps to the flat top rail. 30mm tube",bn_light:"Comes with an M-LOK mount, bolts to the M-LOK handguard",
    ...Object.fromEntries([["acsup","110mm long, 28mm wide. Has a white Semper Fi logo on one side; the picture shows the plain side"],["emgsup","132mm long, 38mm wide. Airsoft only, won't fit a real gun"],["emgsupde","132mm long, 38mm wide. Airsoft only, won't fit a real gun"]].map(([k,t])=>[k,"14mm CCW threads, the size other stores list for this rifle. It goes on in place of the orange tip, so check your field and state rules first. "+t]))},
  view:()=>[-60,-285,1460,922],
  draw:p=>{const D="guns/sr16/",I=(h,x,y,w,h2)=>({h:D+h+".webp",x,y,w,h2}),C=(h,x,y,w,h2)=>({h:"guns/calico/"+h+".webp",x,y,w,h2}),L=[],nm=p.mag==="mid140",ng=p.grip==="epgaeg";
    if(p.laser==="mawlbk")L.push(I("mawl",838,-17,195,102.7));else if(p.laser)L.push(I("peq",850,14,182,69));
    const V={bcmvfg:[875,96,117.8],ptshs:[880,78,HS],ncvfg:[880,77,124.5],ddvfg:[884,66,124.6]}[p.fg];if(V)L.push(I(p.fg==="bcmvfg"||p.fg==="ptshs"?p.fg:p.fg+"_side",V[0],148,V[1],V[2]));else if(p.fg)L.push(I("fgrip",890,148,70,50));
    if(nm)L.push(C("mid140",567,205,115,234));
    if(ng)L.push(I("epg_bk",353,150,128,184));
    L.push(C(nm&&ng?"base_bare":nm?"base_nomag":ng?"base_nogrip":"base",0,-38,1202,489.2));
    if(p.muz==="acsup")L.push({h:"guns/g19x/acsup.webp",x:-167,y:0,w:167,h2:42.4,t:"translate(1146,100) scale(-1,1)"});else if(p.muz)L.push({h:`guns/g19x/${p.muz==="emgsupde"?"can_de":"can"}.webp`,x:0,y:0,w:196,h2:55.4,t:"translate(1342,149) rotate(180)"});
    const O={expsbk:["exps_bk",510,147],expsde:["exps_de",510,147],tii:["tii",530,103],chroma:["chroma",490,228],ta31de:["ta31_de",498,223]}[p.scope];
    if(O)L.push(I(O[0],O[1],84-O[2]*HR[O[0]],O[2],O[2]*HR[O[0]]));else if(p.scope==="lpvo14")L.push(I("lpvo",443,-48,380,101.2),I("aeromnt",510,-24,243,107.7));else if(p.scope)L.push(I("scope",390,-43.5,449,125.5));
    if(p.light==="m340de")L.push(I("m340_de",936,80,170,57));else if(p.light)L.push(I("lmount",962,100,63.5,48),I("light",919,75,215.5,46.5));
    return L}
},
{ id:"ax15", n:"Aeroknox AX-15 M4", note:"Black electric rifle by Double Eagle", base:["ax15gun"],
  cats:[
    {k:"bat",label:"Battery (not included with the gun)",none:"I already have one",opts:["ax74"]},
    {k:"chg",label:"Charger",none:"I already have one",opts:["cjchg"]},
    {k:"scope",label:"Main sight",none:"Flip-up sights that come with it",opts:["tii","expsbk","expsde","chroma","ta31de"]},
    {k:"light",label:"Light",none:"No light",opts:["m340de","bn_light"]},
    {k:"fg",label:"Foregrip",none:"No foregrip",opts:["ptshs","bcmvfg","ncvfg","ddvfg"]},
    {k:"muz",label:"Suppressor",none:"Factory orange tip",opts:["acsup","emgsup","emgsupde"]},
    {k:"mag",label:"Spare mag",none:"Comes with one mag",opts:["mid140","posmag"]}
  ],
  needs:()=>[], sim:["posmag"],
  fit:{ax74:"Evike recommends a small 7.4V stick LiPo for this gun. Deans plug, the same as the gun. It goes in the stock, so it doesn't show in the picture. 100 x 15 x 10.5mm",tii:"Clamps to the top rail. Pick a mount style on the store page and confirm the mount and stock before you pay",expsbk:"Built-in lever mount clamps to the top rail",bn_light:"Comes with an M-LOK mount, bolts to the M-LOK handguard",
    mid140:"A standard electric M4 mag. The listing doesn't name this gun, so check with the store. The gun already comes with one mag",posmag:"A standard electric M4 mag. The listing doesn't name this gun, so check with the store. The gun already comes with one mag",
    ...Object.fromEntries([["acsup","110mm long, 28mm wide. Has a white Semper Fi logo on one side; the picture shows the plain side"],["emgsup","132mm long, 38mm wide. Airsoft only, won't fit a real gun"],["emgsupde","132mm long, 38mm wide. Airsoft only, won't fit a real gun"]].map(([k,t])=>[k,"14mm CCW threads, the same as this gun's barrel. It goes on in place of the orange tip, so check your field and state rules first. "+t]))},
  view:()=>[20,-235,1360,859],
  draw:p=>{const D="guns/sr16/",I=(h,x,y,w,h2)=>({h:D+h+".webp",x,y,w,h2}),C=(h,x,y,w,h2)=>({h:"guns/ax15/"+h+".webp",x,y,w,h2}),L=[],nm=p.mag==="mid140";
    const V={bcmvfg:[872,96,117.8],ptshs:[935,78,HS],ncvfg:[855,77,124.5],ddvfg:[859,66,124.6]}[p.fg];if(V)L.push(I(p.fg==="bcmvfg"||p.fg==="ptshs"?p.fg:p.fg+"_side",V[0],144,V[1],V[2]));
    if(nm)L.push({h:"guns/calico/mid140.webp",x:603,y:196,w:115,h2:234});
    L.push(C(nm?"base_nomag":"base",0,-99.5,1232.6,575));if(!p.muz)L.push(C("tip",1132.6,99.8,78.0,35.4));
    if(p.muz==="acsup")L.push({h:"guns/g19x/acsup.webp",x:-167,y:0,w:167,h2:42.4,t:"translate(1132,95.5) scale(-1,1)"});else if(p.muz)L.push({h:`guns/g19x/${p.muz==="emgsupde"?"can_de":"can"}.webp`,x:0,y:0,w:196,h2:55.4,t:"translate(1327,144) rotate(180)"});
    const O={expsbk:["exps_bk",535,147],expsde:["exps_de",535,147],tii:["tii",560,103],chroma:["chroma",515,228],ta31de:["ta31_de",523,223]}[p.scope];if(O)L.push(I(O[0],O[1],84-O[2]*HR[O[0]],O[2],O[2]*HR[O[0]]));
    if(p.light==="m340de")L.push(I("m340_de",950,68,170,57));else if(p.light)L.push(I("lmount",942,101,63.5,48),I("light",899,78,215.5,46.5));
    return L}
},
{ id:"stribog", n:"Stribog SP10A3", note:"Black electric SMG by Delta Armory", base:["stribgun"],
  cats:[
    {k:"bat",label:"Battery (not included with the gun)",none:"I already have one",opts:["sbbat"]},
    {k:"chg",label:"Charger",none:"I already have one",opts:["cjchg"]},
    {k:"scope",label:"Main sight",none:"No sight",opts:["tii","srobk","chroma","ta31de"]},
    {k:"stock",label:"Stock (not included with the gun)",none:"No stock",opts:["ku5stk"]},
    {k:"light",label:"Light",none:"No light",opts:["drizzle"]},
    {k:"muz",label:"Suppressor",none:"Factory muzzle",opts:["acsup","emgsup","emgsupde"]}
  ],
  needs:()=>[], sim:[],
  fit:{ku5stk:"The gun has a rear 1913 rail for a stock but comes without one. This one is listed for any airsoft rifle with a 1913 / 20mm stock rail. Folds to the side",tii:"Clamps to the top rail. Pick a mount style on the store page and confirm the mount and stock before you pay",srobk:"Comes with a rail mount that clamps to the top rail. Big round window, 2.5 MOA dot",drizzle:"Clamps under the front, on the short Picatinny rail. 125mm long, comes with a pressure switch",
    ...Object.fromEntries([["acsup","110mm long, 28mm wide. Has a white Semper Fi logo on one side; the picture shows the plain side"],["emgsup","132mm long, 38mm wide. Airsoft only, won't fit a real gun"],["emgsupde","132mm long, 38mm wide. Airsoft only, won't fit a real gun"]].map(([k,t])=>[k,"14mm CCW threads, the same as this gun's barrel. Check your field and state rules on orange tips first. "+t]))},
  view:()=>[-200,-148,1200,757.5],
  draw:p=>{const L=[],F=(h,x,y,w,h2)=>L.push({h:"guns/sr16/"+h+".webp",x:-w,y:0,w,h2,t:`translate(${x},${y}) scale(-1,1)`});
    if(p.light)L.push({h:"guns/sr16/drizzle.webp",x:0,y:0,w:190,h2:190*DZ,t:`translate(${200},${170+190*DZ}) rotate(180)`});
    if(p.stock)L.push({h:"guns/stribog/stock5ku.webp",x:603,y:121,w:347.9,h2:152.3});
    L.push({h:"guns/stribog/base.webp",x:0,y:-129.5,w:960,h2:721.7});
    if(p.muz==="acsup")L.push({h:"guns/g19x/acsup.webp",x:-129,y:123.5,w:167,h2:42.4});else if(p.muz)L.push({h:`guns/g19x/${p.muz==="emgsupde"?"can_de":"can"}.webp`,x:-158,y:117,w:196,h2:55.4});
    if(p.scope==="srobk")L.push({h:"guns/stribog/sro_rail.webp",x:300,y:84-86*SR,w:86,h2:86*SR});else{const O={tii:["tii",290,103],chroma:["chroma",235,228],ta31de:["ta31_de",238,223]}[p.scope];if(O)F(O[0],O[1],84-O[2]*HR[O[0]],O[2],O[2]*HR[O[0]])}
    return L}
}];

/* One studio background for every gun picture on the site. A = the picture's view box; id keeps ids unique on the page. */
window.STAGE = (A, id) => { const k = A[2] / 640, x = A[0] - 200 * k, y = A[1] - 200 * k, w = 1100 * k, h = 900 * k, g = 24 * k;
  return `<defs><radialGradient id="${id}s" cx="50%" cy="45%" r="62%"><stop offset="0" stop-color="#d6d3cd"/><stop offset="1" stop-color="#8c8984"/></radialGradient><pattern id="${id}g" x="${A[0]}" y="${A[1]}" width="${g}" height="${g}" patternUnits="userSpaceOnUse"><path d="M${g} 0H0V${g}" fill="none" stroke="#000" stroke-opacity=".05" stroke-width="${k}"/></pattern><filter id="${id}f" x="-30%" y="-60%" width="160%" height="260%"><feDropShadow dx="0" dy="${6 * k}" stdDeviation="${6 * k}" flood-opacity=".45"/></filter></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}s)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}g)"/>`; };

/* Parts with a small photo in guns/parts/ for the dropdowns. own = the photo is the real part even though the big picture uses a stand-in. */
window.PARTPICS = new Set("acsup arc9 arcomp ax74 bcmvfg bn_dot bn_grip bn_light bn_mag bn_peq bn_scope bn_stock bn_sup chroma cjbat cjbuck cjchg ckbk ckod comp2bk comp2fde ddvfg drizzle efham emgsup emgsupde epgaeg epgbk epgde evplate expsbk expsde extmag g17_sup gmagbk grod killer ku5stk lpvo14 m340de mag mawlbk mbsup mid140 mini mw mwbk ncvfg ne nzs pmmbk pmmfde posmag ptshs raid rmrhd sbbat sifg slmbk slmde sotac sotacbk sotacfde sotacrmr srobk ta31de tii tlr7bk tlr7de tlr9bk vmagbk wads2bk wads2de wadsnbk x3bbk x3bde xh15bk".split(" "));
window.PARTPICS.own = ["epgaeg","posmag","bn_mag"];
