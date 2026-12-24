/* My Arsenal (saved guns) and the builder. Prices and links come from the site's parts list, so saved guns always show today's numbers. */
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

/* ---------- saved guns ---------- */
function look(it){ /* what a saved gun is, or null if that build is gone from the site */
 if(it.custom){const m=model(it.gun);if(!m)return null;const p=tidy(m,it.picks||{});return{name:it.nick||"My "+m.n,sub:m.n+" · my build",n:lines(m,p).length,t:total(m,p),plus:plus(m,p),pic:pic(m,p,it.nick||m.n),open:"#builder-"+m.id+"-"+it.id}}
 const g=GUNS.find(x=>x.id===it.gun);if(!g||!g.builds)return null;let i=g.builds.findIndex(b=>b.n===it.bn);if(i<0)i=it.bn?-1:it.b;const b=g.builds[i];if(!b)return null;
 const ks=b.slots.map((s,j)=>{const k=(it.picks||[])[j];return s[1].includes(k)?k:s[1][0]});
 return{name:it.nick||b.n,sub:g.n+" · "+b.n,n:b.slots.length,t:ks.reduce((a,k)=>a+S[k].p,0),plus:ks.some(k=>S[k].from),pic:`<img src="thumb_${esc(b.thumb||b.look)}.webp" alt="">`,site:{i,ks},open:`#build-${g.id}-${i}`}}
function empty(t,b,btn,fn){const w=$("aEmpty"),x=el("div","empty");x.append(el("b","",t),el("p","sub",b));if(btn){const a=el("button","ghost2",btn);a.type="button";a.onclick=fn;x.append(a)}w.replaceChildren(x)}
function render(){$("aGrid").replaceChildren();$("aEmpty").replaceChildren();$("astats").hidden=true;
 if(state==="wait"||state==="load"){$("aEmpty").append(el("p","sub","Loading your arsenal…"));return}
 if(state==="out")return empty("Sign in to see your arsenal.","You can build a gun without an account. Sign in to save it and open it on any device.","Sign in",()=>LG.open());
 if(state==="fail")return empty("Couldn't load your arsenal.","Check your connection and try again.","Try again",load);
 const list=[...items].sort((a,b)=>(b.savedAt||0)-(a.savedAt||0)).map(it=>[it,look(it)]);
 if(!list.length)return empty("Your arsenal is empty.","Build a gun from scratch, or open any build on the site and tap Save to my arsenal.","Build a gun",()=>{location.hash="#builder"});
 const live=list.filter(x=>x[1]);$("astats").hidden=!live.length;$("aCount").textContent=live.length;$("aValue").textContent=round(live.reduce((a,x)=>a+x[1].t,0));$("aParts").textContent=live.reduce((a,x)=>a+x[1].n,0);
 list.forEach(([it,v])=>{const w=el("div","acard"),c=el("button","card");c.type="button";const row=el("div");
  if(!v){c.disabled=true;row.append(el("b","",it.nick||"Saved gun"));c.append(row,el("small","","This build isn't on the site anymore."))}
  else{c.innerHTML=v.pic;row.append(el("b","",v.name),el("span","",round(v.t)+(v.plus?"+":"")));c.append(row,el("small","",`${v.sub} · ${v.n} part${v.n===1?"":"s"}`));
   c.onclick=()=>{if(v.site)v.site.ks.forEach((k,j)=>{KL.st.pick[`${v.site.i}-${j}`]=k});if(location.hash===v.open)KL.route();else location.hash=v.open}}
  const rm=el("button","rm","Remove");rm.type="button";
  rm.onclick=async()=>{if(!rm.classList.contains("sure")){rm.classList.add("sure");rm.textContent="Tap again to remove";setTimeout(()=>{if(rm.isConnected&&!rm.disabled){rm.classList.remove("sure");rm.textContent="Remove"}},3500);return}
   rm.disabled=true;try{await LG.api("DELETE","?id="+encodeURIComponent(it.id));items=items.filter(x=>x!==it);render()}catch(e){rm.disabled=false;rm.classList.remove("sure");rm.textContent="Couldn't remove. Try again"}};
  w.append(c,rm);$("aGrid").append(w)})}
async function load(){state="load";render();try{items=(await LG.api("GET")).items||[];state="ready"}catch(e){state=e.status===401?"out":"fail"}render();if(/^#builder-/.test(location.hash)&&state==="ready")route()}
window.arsRender=render;
LG.onUser(u=>{if(u)load();else{items=[];state="out";render()}});
async function save(doc,btn,msg,edit){
 if(!LG.user){LG.open("Sign in or create an account to save this.");msg.textContent="Your build is still here. Sign in, then tap save again.";return null}
 btn.disabled=true;msg.textContent="Saving…";
 try{const r=await LG.api("POST","",doc);items=[r.item,...items.filter(x=>x.id!==r.item.id)];state="ready";render();
  msg.textContent=edit?"Updated! ":"Saved! ";const a=el("a","","See it in My Arsenal");a.href="#arsenal";msg.append(a);return r.item}
 catch(e){msg.textContent=e.status===401?"You've been signed out. Sign in and tap save again.":e.message;return null}
 finally{btn.disabled=false}}
/* save button on the site's own builds */
$("saveF").addEventListener("submit",async e=>{e.preventDefault();const st=KL.st,g=GUNS.find(x=>x.id===st.g),b=g.builds[st.b];
 if(await save({gun:st.g,b:st.b,bn:b.n,picks:b.slots.map((s,i)=>KL.pickOf(st.b,s,i)),nick:$("nick").value.trim()},$("saveBtn"),$("saveMsg")))$("nick").value=""});

/* ---------- builder ---------- */
let cur=null; /* {m,p,id} */
const draft=()=>ls.set("lg_draft",cur&&{gun:cur.m.id,picks:cur.p,id:cur.id||null,nick:$("bNick").value});
function chooser(){cur=null;$("bPick").hidden=false;$("bWork").hidden=true;
 $("bGuns").replaceChildren(...B.map(m=>{const p=tidy(m,{}),c=el("button","card");c.type="button";c.innerHTML=pic(m,p,m.n);const r=el("div");r.append(el("b","",m.n),el("span","","from "+round(total(m,p))));c.append(r,el("small","",m.note));c.onclick=()=>{location.hash="#builder-"+m.id};return c}))}
function route(){const h=location.hash.match(/^#builder(?:-([a-z0-9]+)(?:-([a-z0-9]+))?)?$/),m=h&&h[1]&&model(h[1]);if(!m)return chooser();
 if(cur&&cur.m===m&&(cur.id||"")===(h[2]||""))return paint();
 const it=h[2]&&items.find(x=>x.id===h[2]),d=ls.get("lg_draft");let p={},nick="",id=null;
 if(it){p=it.picks||{};nick=it.nick||"";id=it.id}else if(d&&d.gun===m.id&&(d.id||"")===(h[2]||"")){p=d.picks||{};nick=d.nick||"";id=d.id||null}
 cur={m,p:tidy(m,p),id};$("bNick").value=nick;$("bMsg").textContent="";form();paint()}
window.bldRoute=route;
const fit=(m,k)=>(m.fit&&m.fit[k])||S[k].f;
function row(m,c,k){const o=S[k];return `<label class="bop"><input type="radio" name="b_${c.k}" value="${k}"><span><b>${esc(o.n)}</b><small>${esc(o.s)}${o.st==="out"?' · <span class="so">sold out when checked</span>':""}</small><small>${esc(fit(m,k))}</small></span><em>${c.k==="base"?"":"+"}${esc($p(o).replace("from ",""))}${o.from?"+":""}</em></label>`}
function form(){const m=cur.m;$("bPick").hidden=true;$("bWork").hidden=false;$("bName").textContent=m.n;$("bNoteG").textContent="Pick parts below. The picture and the price update as you go.";
 const all=[...(m.base.length>1?[{k:"base",label:"Where to get the gun",none:null,opts:m.base}]:[]),...m.cats];
 $("bCats").innerHTML=all.map(c=>`<fieldset class="bcat" data-c="${c.k}"><legend>${esc(c.label)}</legend><div class="bops">${c.none===null?"":`<label class="bop"><input type="radio" name="b_${c.k}" value=""><span><b>${esc(c.none)}</b></span><em>$0</em></label>`}${c.opts.filter(k=>S[k]).map(k=>row(m,c,k)).join("")}</div><p class="bauto" hidden></p></fieldset>`).join("")}
$("bCats").addEventListener("change",e=>{const k=e.target.name.slice(2),p={...cur.p};if(e.target.value)p[k]=e.target.value;else delete p[k];cur.p=tidy(cur.m,p);$("bMsg").textContent="";paint();draft()});
function paint(){const{m,p}=cur;$("bStage").innerHTML=pic(m,p,"Your "+m.n+" build");
 m.cats.concat({k:"base"}).forEach(c=>{const f=$("bCats").querySelector(`[data-c="${c.k}"]`);if(!f)return;f.hidden=!!(c.when&&!c.when(p));f.querySelectorAll("input").forEach(i=>{i.checked=i.value===(p[c.k]||"")})});
 const need=m.needs(p);$("bCats").querySelectorAll(".bauto").forEach(x=>x.hidden=true);
 const host=$("bCats").querySelector(`[data-c="${m.id==="sr16"?"dot":"muz"}"] .bauto`);if(host&&need.length){host.hidden=false;host.textContent=need.map(n=>`Added for you: ${S[n.p].n}, ${money(S[n.p].p)}, because ${n.why}.`).join(" ")}
 const L=lines(m,p),t=total(m,p),g=S[p.base].p,sim=L.filter(l=>m.sim.includes(l.p));
 $("bTotal").textContent=money(t)+(plus(m,p)?"+":"");$("bSub").textContent=t>g?`Gun ${money(g)} + parts ${money(t-g)}`:"Just the gun so far";
 $("bNote").textContent=sim.length?"Picture note: "+sim.map(l=>S[l.p].n).join(", ")+(sim.length>1?" are":" is")+" shown with the closest photo we have, so the real part may look different.":"";
 $("bList").innerHTML=L.map(l=>{const o=S[l.p];return `<div class="row"><div class="slot">${esc(l.label)}</div><div><div class="nm">${esc(o.n)}</div><div class="meta">${esc(o.s)}</div><div class="fit">${esc(fit(m,l.p))}</div><span class="st ${o.st}">${o.chk?ST[o.st].replace(/checked .*/,"checked "+o.chk):ST[o.st]}</span>${m.sim.includes(l.p)?`<div class="nx">The picture shows the closest photo we have. This part may look different.</div>`:""}</div><div class="buy"><span class="price">${esc($p(o))}</span><a class="go" href="${esc(o.u)}" target="_blank" rel="noopener">Open at ${esc(o.s)}</a></div></div>`}).join("");
 $("bSaveBtn").textContent=cur.id?"Save changes":"Save to my arsenal"}
$("bNick").addEventListener("input",draft);
$("bReset").addEventListener("click",()=>{cur.p=tidy(cur.m,{});paint();draft();$("bMsg").textContent=""});
$("bSave").addEventListener("submit",async e=>{e.preventDefault();draft();const was=cur.id,mine=cur;
 const it=await save({...(was?{id:was}:{}),custom:true,gun:cur.m.id,picks:cur.p,nick:$("bNick").value.trim()},$("bSaveBtn"),$("bMsg"),!!was);
 if(it){ls.set("lg_draft",null);if(cur===mine){cur.id=it.id;history.replaceState(null,"","#builder-"+cur.m.id+"-"+it.id);paint()}}});
$("bCopy").addEventListener("click",async e=>{const b=e.currentTarget,{m,p}=cur,txt=`${$("bNick").value.trim()||"My build"}: ${m.n}, ${$("bTotal").textContent}\n`+lines(m,p).map(l=>`- ${l.label}: ${S[l.p].n} (${S[l.p].s}) ${$p(S[l.p])}\n  ${S[l.p].u}`).join("\n")+"\nBuilt on loadoutgallery.com";
 let ok=false;try{await navigator.clipboard.writeText(txt);ok=true}catch(x){}b.textContent=ok?"Copied!":"Copy failed";setTimeout(()=>b.textContent="Copy parts list",1800)});
render();if(/^#builder/.test(location.hash))route();
}
