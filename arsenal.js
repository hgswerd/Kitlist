/* My Arsenal (guns you own) and the Workbench (builds just for fun). Prices and links come from the site's parts list, so saved guns always show today's numbers. */
{
const $=i=>document.getElementById(i),{S,GUNS,ST,$p}=window.KL,B=window.BUILDER;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+n.toFixed(2),round=n=>"$"+Math.round(n).toLocaleString();
const ls={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let items=[],state="wait"; /* wait | out | load | ready | fail */

/* ---------- builds made in the builder ---------- */
const model=id=>B.find(m=>m.id===id);
const cats=(m,p)=>m.cats.filter(c=>!c.when||c.when(p));
/* keep only picks that still exist and make sense together */
function tidy(m,p){const o={};m.cats.forEach(c=>{const v=p[c.k];if(v&&c.opts.includes(v)&&S[v])o[c.k]=v});m.cats.forEach(c=>{if(c.when&&!c.when(o))delete o[c.k];else if(c.when&&c.none===null&&!o[c.k])o[c.k]=c.opts.find(k=>S[k].st!=="out")||c.opts[0]});
 const b=m.base.includes(p.base)?p.base:m.base[0];return{...o,base:b}}
function lines(m,p){const r=[{label:"Gun",p:p.base}];const need=m.needs(p);cats(m,p).forEach(c=>{if(p[c.k])r.push({label:c.label,p:p[c.k]});});need.forEach(n=>r.push(n));return r}
const total=(m,p)=>lines(m,p).reduce((a,l)=>a+S[l.p].p,0);
const plus=(m,p)=>lines(m,p).some(l=>S[l.p].from);
let uid=0;
function pic(m,p,label){const id="b"+(++uid),A=m.view(p);
 return `<svg viewBox="${A.join(" ")}" role="img" aria-label="${esc(label||m.n)}">${STAGE(A,id)}<g filter="url(#${id}f)">${m.draw(p).map(l=>{const i=`<image href="${l.h}" x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h2}" preserveAspectRatio="none"/>`;return l.t?`<g transform="${l.t}">${i}</g>`:i}).join("")}</g></svg>`}

/* ---------- workbench builds (just for fun, private) ---------- */
function look(it){ /* what a saved build is, or null if it's gone from the site */
 if(it.custom){const m=model(it.gun);if(!m)return null;const p=tidy(m,it.picks||{});return{name:it.nick||"My "+m.n,sub:m.n,n:lines(m,p).length,t:total(m,p),plus:plus(m,p),pic:pic(m,p,it.nick||m.n),open:"#workbench-"+m.id+"-"+it.id,ref:it.ref}}
 const g=GUNS.find(x=>x.id===it.gun);if(!g||!g.builds)return null;let i=g.builds.findIndex(b=>b.n===it.bn);if(i<0)i=it.bn?-1:it.b;const b=g.builds[i];if(!b)return null;
 const ks=b.slots.map((s,j)=>{const k=(it.picks||[])[j];return s[1].includes(k)?k:s[1][0]});
 return{name:it.nick||b.n,sub:g.n+" · "+b.n,n:b.slots.length,t:ks.reduce((a,k)=>a+S[k].p,0),plus:ks.some(k=>S[k].from),pic:`<img src="thumb_${esc(b.thumb||b.look)}.webp" alt="">`,site:{i,ks},open:`#build-${g.id}-${i}`}}
function empty(id,t,b,btn,fn){const w=$(id),x=el("div","empty");x.append(el("b","",t),el("p","sub",b));if(btn){const a=el("button","ghost2",btn);a.type="button";a.style.marginTop="12px";a.onclick=fn;x.append(a)}w.append(x)}
function rmBtn(it,after){const rm=el("button","rm","Remove");rm.type="button";
 rm.onclick=async()=>{if(!rm.classList.contains("sure")){rm.classList.add("sure");rm.textContent="Tap again to remove";setTimeout(()=>{if(rm.isConnected&&!rm.disabled){rm.classList.remove("sure");rm.textContent="Remove"}},3500);return}
  rm.disabled=true;try{await LG.api("DELETE","?id="+encodeURIComponent(it.id)+(it.own?"&own=1":""));items=items.filter(x=>x!==it);render()}catch(e){rm.disabled=false;rm.classList.remove("sure");rm.textContent="Couldn't remove. Try again"}};return rm}
function card(v){const c=el("button","card");c.type="button";c.innerHTML=v.pic;const row=el("div");row.append(el("b","",v.name),el("span","",round(v.t)+(v.plus?"+":"")));c.append(row,el("small","",`${v.sub} · ${v.n} part${v.n===1?"":"s"}`));
 if(v.ref)c.append(el("em","kb",(window.CONCEPTS||[]).some(x=>x.ref===v.ref)?"Shared":"Being checked"));
 c.onclick=()=>{if(v.site)v.site.ks.forEach((k,j)=>{KL.st.pick[`${v.site.i}-${j}`]=k});if(location.hash===v.open)KL.route();else location.hash=v.open};return c}
const newest=l=>[...l].sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));
function bench(){$("wGrid").replaceChildren();$("wEmpty").replaceChildren();
 if(state==="wait"||state==="load"){$("wEmpty").append(el("p","sub","Loading your builds…"));return}
 if(state==="out")return empty("wEmpty","Sign in to save builds.","You can try the Workbench without an account. Sign in to keep a build and open it on any device.","Sign in",()=>LG.open());
 if(state==="fail")return empty("wEmpty","Couldn't load your builds.","Check your connection and try again.","Try again",load);
 const l=newest(items.filter(x=>!x.own));if(!l.length)return empty("wEmpty","No saved builds yet.","Pick a gun above, or open any build on the site and tap Save to my Workbench.");
 l.forEach(it=>{const v=look(it),w=el("div","acard");let c;if(v)c=card(v);else{c=el("button","card");c.type="button";c.disabled=true;const row=el("div");row.append(el("b","",it.nick||"Saved build"));c.append(row,el("small","","This build isn't on the site anymore."))}
  w.append(c,rmBtn(it));$("wGrid").append(w)})}

/* ---------- arsenal: guns people own and submitted. it.id is the "ref" sent with the form; community.js puts the same ref on the build when it goes live ---------- */
const liveOf=ref=>{for(const g of GUNS){const i=(g.builds||[]).findIndex(b=>b.ref===ref);if(i>=0)return{g,i,b:g.builds[i]}}return null};
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return""}};
function ownCard(it,saved){const L=liveOf(it.id),w=el("div","acard");
 if(L){const ks=L.b.slots.map(s=>s[1][0]),v={name:L.b.n,sub:L.g.n,n:L.b.slots.length,t:ks.reduce((a,k)=>a+S[k].p,0),plus:ks.some(k=>S[k].from),pic:`<img src="thumb_${esc(L.b.thumb||L.b.look)}.webp" alt="">`,open:`#build-${L.g.id}-${L.i}`};w.append(card(v),el("span","badge on","On the site"))}
 else{const c=el("div","own");if(it.photo&&/^data:image\/jpeg;base64,/.test(it.photo)){const i=el("img");i.src=it.photo;i.alt="Your photo of "+(it.name||it.model);c.append(i)}else c.append(el("div","noph","No photo"));
  const b=el("div","ob");b.append(el("b","",it.name||it.model),el("small","",it.model),el("span","badge","Being checked"));if(it.prog)b.append(el("small","","In progress"+(it.next?". Wants next: "+it.next:"")));
  const ps=(it.parts||[]).filter(p=>/^https?:\/\//.test(p.u));if(ps.length){const d=el("details"),ul=el("ul");d.append(el("summary","",`${ps.length} part${ps.length===1?"":"s"}`));ps.forEach(p=>{const li=el("li"),a=el("a","",`${p.t}: ${host(p.u)}`);a.href=p.u;a.target="_blank";a.rel="noopener nofollow";li.append(a);ul.append(li)});d.append(ul);b.append(d)}
  c.append(b);w.append(c)}
 if(saved)w.append(rmBtn(it));return w}
let note="";
function render(){bench();$("aGrid").replaceChildren();$("aEmpty").replaceChildren();$("astats").hidden=true;$("aNote").hidden=!note;$("aNote").textContent=note;
 const sent=ls.get("lg_sent");
 if(state==="wait"||state==="load"){$("aEmpty").append(el("p","sub","Loading your arsenal…"));return}
 if(state==="out"){if(sent)$("aGrid").append(ownCard(sent));return empty("aEmpty",sent?"Sign in to keep this gun in your arsenal.":"Sign in to see your arsenal.",sent?"Make a free account or sign in, and it's saved here for you.":"Every gun you submit is kept here, on any device.","Sign in",()=>LG.open())}
 if(state==="fail")return empty("aEmpty","Couldn't load your arsenal.","Check your connection and try again.","Try again",load);
 const l=newest(items.filter(x=>x.own));if(!l.length)return empty("aEmpty","No guns here yet.","Submit a gun you own, with a photo and its parts. It shows up here right away, and on that gun's page once it's checked.","Add a gun you own",()=>{location.hash="#share"});
 const live=l.filter(x=>liveOf(x.id)).length;$("astats").hidden=false;$("aCount").textContent=l.length;$("aLive").textContent=live;$("aWait").textContent=l.length-live;
 l.forEach(it=>$("aGrid").append(ownCard(it,true)))}
/* a gun that was just submitted (or claimed with a #mine- link) waits on this device until it's saved to an account */
async function keep(){const d=ls.get("lg_sent");if(!d||!LG.user)return;
 try{const r=await LG.api("POST","",d);items=[r.item,...items.filter(x=>!(x.own&&x.id===r.item.id))];ls.set("lg_sent",null)}
 catch(e){if(e.status===400||e.status===413)ls.set("lg_sent",null);if(e.status!==401)note=(note?note+" ":"")+"It couldn't be saved to your arsenal: "+e.message}}
async function load(){state="load";render();try{items=(await LG.api("GET")).items||[];state="ready";await keep()}catch(e){state=e.status===401?"out":"fail"}render();if(/^#workbench-/.test(location.hash)&&state==="ready")route()}
window.arsSent=async d=>{note="Thanks! We got your gun. We check every build before it goes on the gun's page.";ls.set("lg_sent",d);location.hash="#arsenal";if(LG.user&&state==="ready"){await keep();render()}else if(LG.user&&state==="fail")load();else render()};
window.arsRender=()=>{const h=location.hash.match(/^#mine-([a-z0-9]+)$/);if(h){const L=liveOf(h[1]);history.replaceState(null,"","#arsenal");
  note="";if(L&&!items.some(x=>x.own&&x.id===h[1])){ls.set("lg_sent",{own:true,id:h[1],model:L.g.n,name:L.b.n,parts:[],photo:""});if(LG.user&&state==="ready")keep().then(render)}}render()};
addEventListener("hashchange",()=>{if(!/^#(arsenal|mine-)/.test(location.hash))note=""});
LG.onUser(u=>{if(u)load();else{items=[];state="out";render()}});
async function save(doc,btn,msg,edit){
 if(!LG.user){LG.open("Sign in or create an account to save this.");msg.textContent="Your build is still here. Sign in, then tap save again.";return null}
 btn.disabled=true;msg.textContent="Saving…";
 try{const r=await LG.api("POST","",doc);items=[r.item,...items.filter(x=>x.own||x.id!==r.item.id)];state="ready";render();
  msg.textContent=edit?"Updated! ":"Saved! ";const a=el("a","","See it on your Workbench");a.href="#workbench";msg.append(a);return r.item}
 catch(e){msg.textContent=e.status===401?"You've been signed out. Sign in and tap save again.":e.message;return null}
 finally{btn.disabled=false}}
/* save button on the site's own builds */
$("saveF").addEventListener("submit",async e=>{e.preventDefault();const st=KL.st,g=GUNS.find(x=>x.id===st.g),b=g.builds[st.b];
 if(await save({gun:st.g,b:st.b,bn:b.n,picks:b.slots.map((s,i)=>KL.pickOf(st.b,s,i)),nick:$("nick").value.trim()},$("saveBtn"),$("saveMsg")))$("nick").value=""});

/* ---------- builder ---------- */
let cur=null; /* {m,p,id} */
const draft=()=>ls.set("lg_draft",cur&&{gun:cur.m.id,picks:cur.p,id:cur.id||null,nick:$("bNick").value});
function chooser(){cur=null;$("bPick").hidden=false;$("bWork").hidden=true;
 $("bGuns").replaceChildren(...B.map(m=>{const p=tidy(m,{}),c=el("button","card");c.type="button";c.innerHTML=pic(m,p,m.n);const r=el("div");r.append(el("b","",m.n),el("span","","from "+round(total(m,p))));c.append(r,el("small","",m.note));c.onclick=()=>{location.hash="#workbench-"+m.id};return c}))}
function route(){const cc=location.hash.match(/^#concept-([a-z0-9]+)$/);
 if(cc){const c=(window.CONCEPTS||[]).find(x=>x.id===cc[1]),m=c&&model(c.gun);if(!m)return chooser();start(m,c.picks,`“${c.n}”, a concept by ${c.by}. Change anything to make it your own.`);return}
 const h=location.hash.match(/^#workbench(?:-([a-z0-9]+)(?:-([a-z0-9]+))?)?$/),m=h&&h[1]&&model(h[1]);if(!m)return chooser();
 if(cur&&cur.m===m&&(cur.id||"")===(h[2]||""))return paint();
 const it=h[2]&&items.find(x=>x.id===h[2]&&!x.own),d=ls.get("lg_draft");let p={},nick="",id=null,ref=null;
 if(it){p=it.picks||{};nick=it.nick||"";id=it.id;ref=it.ref||null}else if(d&&d.gun===m.id&&(d.id||"")===(h[2]||"")){p=d.picks||{};nick=d.nick||"";id=d.id||null}
 cur={m,p:tidy(m,p),id,ref};$("bNick").value=nick;$("bMsg").textContent="";form();paint()}
window.bldRoute=route;
/* open the builder with parts already picked: a remix, or someone's shared concept */
function start(m,p,why){cur={m,p:tidy(m,p),id:null};$("bNick").value="";$("bMsg").textContent="";form();$("bNoteG").textContent=why;paint()}
window.BLD={
 concept(c){const m=model(c.gun);if(!m)return null;const p=tidy(m,c.picks||{});return{m,t:total(m,p),gun:S[p.base].p,plus:plus(m,p),pic:pic(m,p,c.n+" concept")}},
 remix(m,keys,name,by){const p={};keys.forEach(k=>{if(m.base.includes(k))p.base=k;else{const c=m.cats.find(c=>!p[c.k]&&c.opts.includes(k));if(c)p[c.k]=k}});
  const t=tidy(m,p),has=new Set(lines(m,t).map(l=>l.p)),miss=keys.filter(k=>!has.has(k));
  start(m,p,`Remix of “${name}”${by?" by "+by:""}. Swap any part to make it your own.${miss.length?" Not on the Workbench: "+miss.map(k=>S[k].n).join(", ")+".":""}`);
  history.pushState(null,"","#workbench-"+m.id);KL.route()}};
const fit=(m,k)=>(m.fit&&m.fit[k])||S[k].f;
/* one searchable dropdown per kind of part. Each holds exactly one pick. */
const allCats=m=>[...(m.base.length>1?[{k:"base",label:"Where to get the gun",none:null,opts:m.base}]:[]),...m.cats];
const cost=(c,k)=>k?(c.k==="base"?"":"+")+$p(S[k]).replace("from ","")+(S[k].from?"+":""):"$0";
/* small photo of a part; guns use a picture of the gun itself */
const ph=(m,k,none)=>{const f=m.base.includes(k)||(!k&&none&&!/^(no |i already)/i.test(none))?"gun_"+m.id:window.PARTPICS.has(k)?k:"";return`<i class="ph${f?"":" no"}">${f?`<img src="guns/parts/${f}.webp" alt="" width="96" height="76">`:k?"No photo yet":"None"}</i>`};
const info=(m,c,k)=>ph(m,k,c.none)+(k?`<span><b>${esc(S[k].n)}</b><small>${esc(S[k].s)}${S[k].st==="out"?' · <span class="so">sold out when checked</span>':""}</small><small>${esc(fit(m,k))}</small>${S[k].w?`<small><b>What it does:</b> ${esc(S[k].w)}</small>`:""}${m.sim.includes(k)&&!window.PARTPICS.own.includes(k)?`<small class="cl">Photo shows the closest match</small>`:""}</span><em>${esc(cost(c,k))}</em>`:`<span><b>${esc(c.none)}</b></span><em>$0</em>`);
let dd=null; /* the open dropdown: {c,box,act} */
function shut(focus){if(!dd)return;const b=dd.box.querySelector(".ddb");dd.box.querySelector(".ddp").remove();b.setAttribute("aria-expanded","false");dd=null;if(focus)b.focus()}
function open(c,box){shut();dd={c,box,act:0};const id="dd_"+c.k,p=el("div","ddp");
 p.innerHTML=`<input class="ddq" type="search" role="combobox" aria-expanded="true" aria-controls="${id}" aria-autocomplete="list" autocomplete="off" aria-label="Search ${esc(c.label.toLowerCase())}" placeholder="Search ${esc(c.label.toLowerCase())}"><ul class="ddl" id="${id}" role="listbox" aria-label="${esc(c.label)}"></ul><p class="ddn" role="status" hidden>No parts match. Try a brand or store name.</p>`;
 box.append(p);box.querySelector(".ddb").setAttribute("aria-expanded","true");const q=p.querySelector("input");
 q.addEventListener("input",()=>{dd.act=q.value.trim()?0:-1;opts()});
 q.addEventListener("keydown",e=>{const n=p.querySelectorAll("li").length;if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();if(n)mark((dd.act+(e.key==="ArrowDown"?1:n-1)+n)%n)}else if(e.key==="Enter"){e.preventDefault();const li=p.querySelectorAll("li")[dd.act];if(li)choose(li.dataset.v)}});
 const v=cur.p[c.k]||"",ks=[...(c.none===null?[]:[""]),...c.opts];dd.act=Math.max(0,ks.indexOf(v));opts();
 /* on phones, let people see the list before the keyboard covers it */
 if(matchMedia("(hover:hover)").matches)q.focus({preventScroll:true});
 const r=p.getBoundingClientRect();if(r.bottom>innerHeight)scrollBy({top:Math.min(r.bottom-innerHeight+12,r.top-innerHeight*.45),behavior:"smooth"})}
function opts(){const{c,box}=dd,m=cur.m,w=box.querySelector(".ddq").value.toLowerCase().split(/\s+/).filter(Boolean),ul=box.querySelector(".ddl");
 const ks=[...(c.none===null||w.length?[]:[""]),...c.opts.filter(k=>{if(!S[k])return false;const t=(S[k].n+" "+S[k].s+" "+fit(m,k)).toLowerCase();return w.every(x=>t.includes(x))})];
 ul.innerHTML=ks.map((k,i)=>`<li role="option" id="dd_${c.k}_${i}" data-v="${k}" aria-selected="${k===(cur.p[c.k]||"")}">${info(m,c,k)}</li>`).join("");box.querySelector(".ddn").hidden=!!ks.length;ul.hidden=!ks.length;mark(Math.min(dd.act,ks.length-1))}
function mark(i){dd.act=i;const q=dd.box.querySelector(".ddq"),l=[...dd.box.querySelectorAll("li")];l.forEach((x,j)=>x.classList.toggle("act",j===i));if(l[i]){q.setAttribute("aria-activedescendant",l[i].id);const u=l[i].parentNode,a=l[i].offsetTop-u.offsetTop;if(a<u.scrollTop)u.scrollTop=a;else if(a+l[i].offsetHeight>u.scrollTop+u.clientHeight)u.scrollTop=a+l[i].offsetHeight-u.clientHeight}else q.removeAttribute("aria-activedescendant")}
function choose(v){const k=dd.c.k,p={...cur.p};if(v)p[k]=v;else delete p[k];shut(true);cur.p=tidy(cur.m,p);$("bMsg").textContent="";paint();draft()}
function form(){dd=null;$("cMsg").textContent="";$("cMsg").classList.remove("ok");const m=cur.m;$("bPick").hidden=true;$("bWork").hidden=false;$("bName").textContent=m.n;$("bNoteG").textContent="Pick one part from each list. The picture and the price update as you go.";
 $("bCats").innerHTML=allCats(m).map(c=>`<fieldset class="bcat" data-c="${c.k}"><legend>${esc(c.label)}</legend><div class="dd"><button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(c.label)}"></button></div><p class="bauto" hidden></p></fieldset>`).join("")}
$("bCats").addEventListener("click",e=>{const li=e.target.closest(".ddl li"),b=e.target.closest(".ddb");if(li)return choose(li.dataset.v);
 if(b){const box=b.parentNode;if(dd&&dd.box===box)return shut();open(allCats(cur.m).find(c=>c.k===box.parentNode.dataset.c),box)}});
$("bCats").addEventListener("keydown",e=>{if(e.key==="Escape"&&dd){e.preventDefault();shut(true)}});
$("bCats").addEventListener("focusout",e=>{if(dd&&e.relatedTarget&&!dd.box.contains(e.relatedTarget))shut()});
document.addEventListener("pointerdown",e=>{if(dd&&!dd.box.contains(e.target))shut()});
function paint(){const{m,p}=cur;$("bStage").innerHTML=pic(m,p,"Your "+m.n+" build");
 allCats(m).forEach(c=>{const f=$("bCats").querySelector(`[data-c="${c.k}"]`),b=f.querySelector(".ddb"),off=!!(c.when&&!c.when(p)),v=p[c.k]||"";f.hidden=off&&!c.lock;b.disabled=off;b.classList.toggle("on",!!v&&c.k!=="base");
  b.innerHTML=off?`<i class="ph no"></i><span><b>${esc(c.lock||"")}</b></span><em></em>`:info(m,c,v);b.setAttribute("aria-label",`${c.label}: ${off?c.lock||"":v?S[v].n+", "+cost(c,v):c.none}`)});
 const need=m.needs(p);$("bCats").querySelectorAll(".bauto").forEach(x=>x.hidden=true);
 const by={};need.forEach(n=>{const c=n.c||(m.id==="sr16"?"dot":"muz");(by[c]=by[c]||[]).push(n)});
 for(const c in by){const host=$("bCats").querySelector(`[data-c="${c}"] .bauto`);if(host){host.hidden=false;host.textContent=by[c].map(n=>`Added for you: ${S[n.p].n}, ${money(S[n.p].p)}, because ${n.why}.`).join(" ")}}
 const L=lines(m,p),t=total(m,p),g=S[p.base].p,sim=L.filter(l=>m.sim.includes(l.p));
 $("bTotal").textContent=money(t)+(plus(m,p)?"+":"");$("bSub").textContent=t>g?`Gun ${money(g)} + parts ${money(t-g)}`:"Just the gun so far";
 $("bNote").textContent=sim.length?"Picture note: "+sim.map(l=>S[l.p].n).join(", ")+(sim.length>1?" are":" is")+" shown with the closest photo we have, so the real part may look different.":"";
 $("bList").innerHTML=L.map(l=>{const o=S[l.p];return `<div class="row"><div class="slot">${esc(l.label)}</div><div><div class="nm">${esc(o.n)}</div><div class="meta">${esc(o.s)}</div><div class="fit">${esc(fit(m,l.p))}</div>${o.w?`<div class="why"><b>What it does:</b> ${esc(o.w)}</div>`:""}<span class="st ${o.st}">${o.chk?ST[o.st].replace(/checked .*/,"checked "+o.chk):ST[o.st]}</span>${m.sim.includes(l.p)?`<div class="nx">The picture shows the closest photo we have. This part may look different.</div>`:""}</div><div class="buy"><span class="price">${esc($p(o))}</span><a class="go" href="${esc(o.u)}" target="_blank" rel="noopener">Open at ${esc(o.s)}</a></div></div>`}).join("");
 $("cForm").hidden=!!cur.ref;$("cNote").textContent=cur.ref?((window.CONCEPTS||[]).some(x=>x.ref===cur.ref)?"This one is on the site as a concept.":"You shared this one. It shows on the gun's page once it's checked."):"Want other people to see this idea? We check it first. Then it shows on this gun's page, marked as a concept.";
 $("bSaveBtn").textContent=cur.id?"Save changes":"Save to my Workbench"}
$("bNick").addEventListener("input",draft);
$("cForm").addEventListener("submit",async e=>{e.preventDefault();const mine=cur,{m,p}=cur,n=$("bNick").value.trim(),msg=$("cMsg"),go=$("cGo");
 if(!m.cats.some(c=>p[c.k])){msg.textContent="Add at least one part first.";return}
 if(!n){msg.textContent="Give your build a name first (the box above).";$("bNick").focus();return}
 go.disabled=true;go.textContent="Sending…";msg.textContent="";
 const ref=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,"0")).join(""),fd=new URLSearchParams({"form-name":"build-submit","bot-field":"",kind:"concept",ref,gun:m.n,build:n,name:$("cBy").value.trim(),code:JSON.stringify({gun:m.id,picks:p}),parts:"CONCEPT made on the Workbench, no photo\n"+lines(m,p).map(l=>`${l.label}: ${S[l.p].n} ${S[l.p].u}`).join("\n"),agree:"yes"});
 try{if(!window.LG_PREVIEW){const r=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:fd.toString()});if(!r.ok)throw 0}
  mine.ref=ref;$("cOk").checked=false;msg.classList.add("ok");msg.textContent=window.LG_PREVIEW?"Preview only: nothing was sent. On the real site, this would go to review.":"Sent! We'll check it before it goes up.";if(cur===mine)paint();
  if(LG.user){const it=await save({...(mine.id?{id:mine.id}:{}),custom:true,gun:m.id,picks:p,nick:n,ref},$("bSaveBtn"),$("bMsg"),!!mine.id);if(it){mine.id=it.id;if(cur===mine){history.replaceState(null,"","#workbench-"+m.id+"-"+it.id);paint()}}}}
 catch(x){msg.classList.remove("ok");msg.textContent="That didn't send. Check your connection and try again."}
 finally{go.disabled=false;go.textContent="Share as a concept"}});
$("bReset").addEventListener("click",()=>{cur.p=tidy(cur.m,{});paint();draft();$("bMsg").textContent=""});
$("bSave").addEventListener("submit",async e=>{e.preventDefault();draft();const was=cur.id,mine=cur;
 const it=await save({...(was?{id:was}:{}),custom:true,gun:cur.m.id,picks:cur.p,nick:$("bNick").value.trim(),...(cur.ref?{ref:cur.ref}:{})},$("bSaveBtn"),$("bMsg"),!!was);
 if(it){ls.set("lg_draft",null);if(cur===mine){cur.id=it.id;history.replaceState(null,"","#workbench-"+cur.m.id+"-"+it.id);paint()}}});
$("bCopy").addEventListener("click",async e=>{const b=e.currentTarget,{m,p}=cur,txt=`${$("bNick").value.trim()||"My build"}: ${m.n}, ${$("bTotal").textContent}\n`+lines(m,p).map(l=>`- ${l.label}: ${S[l.p].n} (${S[l.p].s}) ${$p(S[l.p])}\n  ${S[l.p].u}`).join("\n")+"\nBuilt on loadoutgallery.com";
 let ok=false;try{await navigator.clipboard.writeText(txt);ok=true}catch(x){}b.textContent=ok?"Copied!":"Copy failed";setTimeout(()=>b.textContent="Copy parts list",1800)});
render();KL.results();if(/^#(workbench|concept-)/.test(location.hash))route();
}
