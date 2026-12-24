/* Accounts: email + password or Google, through Netlify Identity (auth.js is the bundled @netlify/identity library).
   If Identity isn't enabled in Netlify yet, the window just says accounts are opening soon. */
{
const $=i=>document.getElementById(i),A=window.LGAuth,acct=$("acct"),subs=[];
let mode="in",user=null,settings=null,checked=null,known=false;
const lock=on=>document.body.classList.toggle("lock",on);
const say=(t,ok)=>{const m=$("aMsg");m.textContent=t||"";m.classList.toggle("ok",!!ok)};
const tell=()=>subs.forEach(f=>f(user));
/* is sign-in switched on, and which ways? */
const check=()=>checked||(checked=A.getSettings().then(s=>settings=s).catch(()=>{checked=null;return null}));
const soon="Accounts are opening soon. Sign-in isn't switched on yet.";
const T={in:["Sign in to Loadout Gallery","Keep the guns you own in your arsenal, and save Workbench builds.","Sign in","New here?","Create an account"],
 up:["Create your account","It's free. Keep the guns you own in your arsenal, and save Workbench builds.","Create account","Already have an account?","Sign in"],
 forgot:["Reset your password","Enter your email and we'll send you a link to pick a new one.","Send reset link","Remembered it?","Sign in"],
 reset:["Pick a new password","Choose a new password for your account.","Save new password","",""]};
function setMode(m){mode=m;const t=T[m];$("acctT").textContent=t[0];$("acctSub").textContent=t[1];$("aGo").textContent=t[2];$("aSwapT").textContent=t[3];$("aSwap").textContent=t[4];
 $("aEmailL").hidden=m==="reset";$("aPassL").hidden=m==="forgot";$("aForgot").hidden=m!=="in";$("aPassT").textContent=m==="in"?"Password":"Password (8 characters or more)";
 const alone=m==="forgot"||m==="reset";$("aGoogle").hidden=alone||(settings&&!settings.providers.google);$("aOr").hidden=$("aGoogle").hidden;$("aSwapP").hidden=m==="reset";
 $("aPass").autocomplete=m==="in"?"current-password":"new-password";$("aPass").value="";say("")}
function show(){const resetting=mode==="reset";$("acctIn").hidden=!!user&&!resetting;$("acctOut").hidden=!user||resetting;if(user)$("aWho").textContent="Signed in as "+(user.email||user.name||"you")+".";$("acctLbl").textContent=user?"Account":"Sign in";$("aDel").textContent="Delete my account";$("aDel").classList.remove("sure");$("aOutMsg").textContent=""}
let back=null;
async function open(note){back=document.activeElement;if(!user&&mode!=="reset")setMode("in");acct.hidden=false;lock(true);show();if(typeof note==="string")say(note,true);
 setTimeout(()=>(user&&mode!=="reset"?$("aOut"):$("acctX")).focus(),50);
 if(!user){const s=await check();if(!s)say(soon);else{$("aGoogle").hidden=!s.providers.google||mode==="forgot"||mode==="reset";$("aOr").hidden=$("aGoogle").hidden}}}
function close(){acct.hidden=true;lock(false);say("");if(mode==="reset")setMode("in");back?.focus?.()}
$("acctBtn").addEventListener("click",()=>open());$("acctX").addEventListener("click",close);
acct.addEventListener("click",e=>{if(e.target===acct)close()});
document.addEventListener("keydown",e=>{if(acct.hidden)return;if(e.key==="Escape")close();
 if(e.key==="Tab"){const f=[...acct.querySelectorAll("button,input")].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$("aSwap").addEventListener("click",()=>setMode(mode==="in"?"up":"in"));
$("aForgot").addEventListener("click",()=>setMode("forgot"));
const nice=e=>{const m=(e&&e.message||"").toLowerCase(),s=e&&e.status;
 if(s===429||m.includes("rate limit"))return"Too many tries. Wait 15 minutes, and check your inbox and spam for the email we already sent.";
 if(m.includes("confirm"))return"Check your email first and tap the link we sent, then sign in. It may be in spam.";
 if(m.includes("already"))return"There's already an account with that email. Try signing in, or use Google if you signed up that way.";
 if(m.includes("no user found")||m.includes("invalid password")||m.includes("invalid_grant")||m.includes("invalid grant"))return"That email and password don't match.";
 if(m.includes("signups not allowed")||m.includes("disabled"))return"New accounts are closed right now.";
 if(m.includes("password"))return"That password won't work. Try a longer one.";
 if(m.includes("email"))return"That email doesn't look right.";
 return"Something went wrong. Please try again."};
const remember=()=>{try{sessionStorage.setItem("lg_back",location.hash)}catch(e){}};
$("aGoogle").addEventListener("click",async()=>{if(!await check())return say(soon);remember();try{A.oauthLogin("google")}catch(e){say(nice(e))}});
$("acctF").addEventListener("submit",async e=>{e.preventDefault();const em=$("aEmail").value.trim(),pw=$("aPass").value;
 if(mode!=="reset"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return say("Enter your email.");
 if(mode!=="forgot"&&!pw)return say("Enter a password.");
 if((mode==="up"||mode==="reset")&&pw.length<8)return say("Use a password with at least 8 characters.");
 const go=$("aGo"),was=go.textContent;go.disabled=true;go.textContent="One moment…";
 try{if(!await check()){say(soon);return}
  if(mode==="in"){user=await A.login(em,pw);tell();close();show()}
  else if(mode==="up"){remember();const u=await A.signup(em,pw);const now=await A.getUser().catch(()=>null);
   if(now&&(settings.autoconfirm||u.confirmedAt)){user=now;tell();close();show()}else{setMode("in");$("aEmail").value=em;say("Almost done! We sent a link to "+em+". Tap it to finish, then you're in. Check spam too.",true)}}
  else if(mode==="forgot"){await A.requestPasswordRecovery(em).catch(x=>{if(x.status===429)throw x});setMode("in");$("aEmail").value=em;say("If there's an account for "+em+", a reset link is on its way. Check spam too.",true)}
  else{user=await A.updateUser({password:pw});setMode("in");tell();show();$("aOutMsg").textContent="Your new password is saved."}}
 catch(err){say(nice(err))}
 finally{go.disabled=false;go.textContent=mode==="in"||mode==="up"||mode==="forgot"||mode==="reset"?T[mode][2]:was}});
$("aOut").addEventListener("click",async()=>{try{await A.logout()}catch(e){}user=null;tell();show();close()});
$("aDel").addEventListener("click",async e=>{const b=e.currentTarget;if(!b.classList.contains("sure")){b.classList.add("sure");b.textContent="Tap again to delete your account and everything saved in it";return}
 b.disabled=true;try{await A.refreshSession();const r=await fetch("/api/arsenal?account=1",{method:"DELETE"});if(!r.ok)throw 0;try{await A.logout()}catch(x){}user=null;tell();show();close()}
 catch(x){$("aOutMsg").textContent="Couldn't delete it. Try again, or email hello@loadoutgallery.com."}finally{b.disabled=false}});
window.LG={get user(){return user},get known(){return known},open,onUser(f){subs.push(f);if(known)f(user)},
 async api(method,q="",body){await A.refreshSession().catch(()=>{});const r=await fetch("/api/arsenal"+q,{method,headers:body?{"Content-Type":"application/json"}:{},body:body?JSON.stringify(body):undefined});
  if(r.status===401){user=null;tell();show()}if(!r.ok){const t=await r.json().catch(()=>({}));throw Object.assign(new Error(t.error||"Couldn't reach your saved guns."),{status:r.status})}return r.json()}};
/* finish Google sign-in, email confirmation and password reset links */
(async()=>{let cb=null;const tok=/(access|confirmation|recovery|invite|email_change)_token=|[#&]error=/.test(location.hash);
 try{cb=await A.handleAuthCallback()}catch(e){if(tok){history.replaceState(null,"",location.pathname);open().then(()=>say("That link has expired or was already used. Sign in, or ask for a new one."))}}
 if(tok&&!cb&&/error=/.test(location.hash)){history.replaceState(null,"",location.pathname);open().then(()=>say("Sign-in didn't finish. Please try again."))}
 try{user=cb&&cb.user||await A.getUser()}catch(e){user=null}
 known=true;tell();show();
 if(cb){let b="";try{b=sessionStorage.getItem("lg_back")||"";sessionStorage.removeItem("lg_back")}catch(e){}
  if(cb.type==="recovery"){setMode("reset");open()}else location.hash=/^#(build|arsenal|workbench|mine|share)/.test(b)?b:"#arsenal"}
})();
}
