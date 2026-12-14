(function(){
if(window.__RB)return;window.__RB=1;
const tok=()=>{try{return localStorage.getItem("bu_tok")||""}catch(e){return""}};
const call=async(p,b)=>{try{const r=await fetch(window.__SB.url.replace(/\/+$/,"")+"/e/"+p,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tok()},body:JSON.stringify(b||{})});const j=await r.json().catch(()=>({}));if(!j||typeof j!=="object")return{ok:false,error:"Server problem, try again."};if(r.status===401)return{ok:false,error:"Please log in again."};return j}catch(e){return{ok:false,error:"Network problem, try again."}}};
window.__rbcall=call;
let HOLD=0;const hold=ms=>{HOLD=Math.max(HOLD,Date.now()+ms)};
const apply=r=>{if(!r||typeof r.gems!=="number")return;PEND=null;try{hold(1500)}catch(e){}setTimeout(function(){try{window.__rbsub&&window.__rbsub()}catch(e){}},2200);S.gems=r.gems;S.inv=r.inv||{};S.xp=+r.xp||0;if(r.st){S.wag=+r.st.wag||0;S.net=+r.st.net||0;S.big=+r.st.big||0;S.pl=+r.st.pl||0;S.wn=+r.st.wn||0}if(Array.isArray(r.hs))S.hist=r.hs;try{save()}catch(e){}try{upd()}catch(e){}try{bal()}catch(e){}};
const applyDoc=x=>{if(!x)return;S.gems=Math.max(0,Math.floor(+x.gems||0));try{S.inv=JSON.parse(x.inv||"{}")||{}}catch(e){}S.xp=+x.xp||0;try{const st=JSON.parse(x.st||"null");if(st){S.wag=+st.wag||0;S.net=+st.net||0;S.big=+st.big||0;S.pl=+st.pl||0;S.wn=+st.wn||0}}catch(e){}try{const hs=JSON.parse(x.hs||"null");if(Array.isArray(hs))S.hist=hs}catch(e){}try{S.wl=JSON.parse(x.wl||"[]")||[]}catch(e){}try{localStorage.setItem("pu2",JSON.stringify(S))}catch(e){}try{upd()}catch(e){}try{bal()}catch(e){}};
let PEND=null;
const inGame=()=>{try{return busy||UB||EGB||(M&&M.on&&M.busy)||Date.now()<HOLD}catch(e){return false}};
setInterval(()=>{if(PEND&&!inGame()){const x=PEND;PEND=null;applyDoc(x)}},700);
const PROT=["gems","inv","xp","st","hs","tp"];
let installed=false;
function install(){if(installed)return;if(typeof DB==="undefined"||!DB||typeof UID==="undefined"||!UID)return;installed=true;
try{const od=DB.doc;DB.doc=function(path){const r=od.apply(DB,arguments);try{if(path==="players/"+UID){const fix=d=>{if(d&&typeof d==="object"){const bad=PROT.filter(k=>d[k]!==undefined);if(bad.length&&typeof d.gems==="number"&&d.gems>(S.gems||0)*1.02+5000)call("flag",{f:bad});const o=Object.assign({},d);PROT.forEach(k=>delete o[k]);return o}return d};const os=r.set,ou=r.update;if(os)r.set=function(d){return os.call(r,fix(d))};if(ou)r.update=function(d){return ou.call(r,fix(d))}}}catch(e){}return r}}catch(e){}
let UNS=null;window.__rbsub=function(){try{if(typeof UNS==="function")UNS()}catch(e){}try{UNS=DB.doc("players/"+UID).onSnapshot(d=>{try{if(!d||!d.exists)return;const x=d.data();if(!x)return;if(inGame()){PEND=x;return}applyDoc(x)}catch(e){}},()=>{})}catch(e){}};window.__rbsub();
}
setInterval(install,500);
/* ---- Upgrader ---- */
window.roll=async function(){if(busy)return;if(DB&&!window.__poolOk){say("Still loading, try again in a second");return}const N=Math.min(Math.max(Math.floor(+$("npl").value)||1,1),10);if(!chance())return;busy=true;window.RF=Object.assign({},stake());const R=$("res");R.textContent="";R.className="res";let wins=0,played=0;
for(let i=0;i<N;i++){const c=chance();if(!c)break;const t=tl(),tqm=new Map(tgts),s=stake(),gv=gt(),sp=[...selPets],nm=p=>p.n.replace("Gargantuan ","Garg ")+((tqm.get(p.id)||1)>1?" x"+tqm.get(p.id):"");
if(s.g>S.gems||sp.some(([n,q])=>(S.inv[n]||0)<q)){R.textContent=played?`Stopped after ${played}: not enough left to stake.`:"You don't have enough for that stake.";break}
const res=await call("up",{g:Math.floor(s.g),pets:Object.fromEntries(sp),gt:Math.floor(gv),tg:t.map(p=>[p.id,Math.max(1,Math.min(tqm.get(p.id)||1,rem(p)))]),off});
if(!res.ok){R.textContent=res.error||"Could not play, try again.";R.className="res l";break}
const win=!!res.win,ang=res.r*3.6,fast=N>1;S.gems-=s.g;selPets.forEach((q,n)=>{S.inv[n]-=q});
$("ptr").style.transitionDuration=fast?"1s":"";rot+=360*(fast?2:5)+((ang)-(rot%360)+360)%360;$("ptr").style.transform=`rotate(${rot}deg)`;upd();$("go").disabled=true;
await sleep(fast?1150:3300);played++;
if(win){wins++;for(const p of t){S.cu=S.cu||{};S.cu[p.n]={n:p.n,e:p.e||"",v:p.v||0,img:p.img&&p.img.length<4000?p.img:""};tgts.delete(p.id)}
R.textContent=(fast?`Play ${played}/${N}: `:"")+"You won "+t.map(nm).concat(res.wg?[fmt(res.wg)+" gems"]:[]).join(", ")+"!";R.className="res w"}
else{R.textContent=(fast?`Play ${played}/${N}: `:"")+"Not this time. You lost your stake.";R.className="res l"}
apply(res);redraw()}
if(played>1||(played&&played<N)){R.textContent=`Played ${played}: ${wins} win${wins==1?"":"s"}, ${played-wins} loss${played-wins==1?"":"es"}.`+(played<N?" Stopped early.":"");R.className="res"}
$("ptr").style.transitionDuration="";window.RF=null;selPets.clear();$("gin").value="";$("gt").value="";busy=false;redraw()};
/* ---- Wheel ---- */
window.uGo=async function(){if(UB)return;const g=Math.floor(pv($("ubet").value))||0,pvl=uVal();if(!(g>0)&&!(pvl>0)){say("Enter gems or add a pet.");return}if(g>S.gems){say("Not enough gems.");return}for(const [n,q] of Object.entries(UP))if((S.inv[n]||0)<q){say("You no longer have those pets.");return}uDraw();const tot=g+pvl,m=UM;UB=true;
const res=await call("wheel",{g,pets:Object.assign({},UP),m,off:UO});if(!res.ok){UB=false;say(res.error||"Could not play, try again.");return}
S.gems-=g;for(const [n,q] of Object.entries(UP))S.inv[n]-=q;UP={};bal();uPets();uDraw();$("ures").textContent="";$("ures").className="res";UR=Math.ceil(UR/360)*360+1440+res.r*360;$("uptr").style.transform="rotate("+UR+"deg)";
setTimeout(()=>{apply(res);$("ures").textContent=res.win?"You won "+fmt(res.w)+" gems (x"+m.toFixed(2)+")!":"You lost your stake worth "+fmt(tot)+".";$("ures").className="res "+(res.win?"w":"l");UB=false},3300)};
/* ---- Mines ---- */
window.mStart=async function(){if(M&&M.on)return;const b=bet("mbet");if(!b)return;const m=+$("mn").value;const res=await call("mines",{a:"start",bet:b,m});if(!res.ok){say(res.error||"Could not start.");return}apply(res);M={on:1,b,m,mines:new Set(),rev:new Set()};$("mgo").classList.add("hide");$("mco").classList.remove("hide");mDraw();avDraw();avSet(avHome())};
window.mPick=async function(i){if(!M||!M.on||M.busy||M.rev.has(i))return;M.busy=true;const P=call("mines",{a:"pick",i});await avJump(avPos(i));const res=await P;if(!res.ok){M.busy=false;say(res.error||"Something went wrong.");return}
if(res.boom){M.on=0;M.rev.add(i);M.mines=new Set(res.mines);boom(i);const a=$("mav");a.animate([{transform:"rotate(0) translate(0,0) scale(1)",opacity:1},{transform:"rotate(540deg) translate(0,-130px) scale(.5)",opacity:0}],{duration:800,easing:"ease-out",fill:"forwards"});setTimeout(()=>{a.style.display="none";apply(res);mEnd("Boom. You lost "+fmt(M.b)+" gems.")},650)}
else if(res.cashed){M.rev.add(i);M.on=0;M.mines=new Set(res.mines);apply(res);avCheer();mEnd("Cashed out "+fmt(res.w)+" gems (x"+res.x.toFixed(2)+").")}
else{M.rev.add(i);mDraw();avCheer()}M.busy=false};
window.mCash=async function(){if(!M||!M.on||M.busy)return;M.busy=true;const res=await call("mines",{a:"cash"});M.busy=false;if(!res.ok){say(res.error||"Could not cash out.");return}M.on=0;M.mines=new Set(res.mines);apply(res);avCheer();mEnd("Cashed out "+fmt(res.w)+" gems (x"+res.x.toFixed(2)+").")};
/* ---- Towers ---- */
window.tStart=async function(){if(T&&T.on)return;const b=bet("tbet");if(!b)return;const d=TMD[TM];const res=await call("tower",{a:"start",bet:b,k:TM});if(!res.ok){say(res.error||"Could not start.");return}apply(res);T={on:1,k:TM,cols:d.c,b,row:0,bombs:Array.from({length:8},()=>new Set()),pick:[]};$("tgo").classList.add("hide");$("tco").classList.remove("hide");tModes();tDraw()};
window.tPick=async function(c){if(!T||!T.on||T.busy)return;T.busy=true;const res=await call("tower",{a:"pick",c});T.busy=false;if(!res.ok){say(res.error||"Something went wrong.");return}T.pick[T.row]=c;
if(res.boom){T.bombs=res.bombs.map(a=>new Set(a));T.on=0;apply(res);tEnd("Bomb. You lost "+fmt(T.b)+" gems.",1)}
else if(res.cashed){T.row++;T.bombs=res.bombs.map(a=>new Set(a));T.on=0;apply(res);tEnd("Cashed out "+fmt(res.w)+" gems (x"+res.x.toFixed(2)+").",0)}
else{T.row++;tDraw()}};
window.tCash=async function(){if(!T||!T.on||T.busy)return;T.busy=true;const res=await call("tower",{a:"cash"});T.busy=false;if(!res.ok){say(res.error||"Could not cash out.");return}T.on=0;T.bombs=res.bombs.map(a=>new Set(a));apply(res);tEnd("Cashed out "+fmt(res.w)+" gems (x"+res.x.toFixed(2)+").",0)};
/* ---- Egg hatch ---- */
window.eggHatch=async function(n){if(EGB)return;const e=EGGS[EGI],ec=eggPrice(e),R=$("egr"),RL2=$("egrl");if(S.gems<ec){R.innerHTML='<div class="note">Not enough gems.</div>';return}EGB=true;drawEgg();
const res=await call("egg",{k:e.k,n});if(!res.ok){EGB=false;drawEgg();R.innerHTML='<div class="note">'+esc(res.error||"Could not hatch.")+"</div>";return}
const local=eggOdds(e,{}).map(x=>x.p),picks=res.picks.map(x=>Object.assign({},local.find(p=>p.id==x.id)||{id:x.id,n:x.n,e:"🐾",img:""},{v:x.v})),m=picks.length,cost=res.cost,short=res.short?"Only "+m+" egg"+(m>1?"s":"")+" could open (gems or stock ran out).":"";
S.gems-=cost;bal();$("eb").textContent=fmt(S.gems);R.innerHTML="";RL2.innerHTML="";
const v=$("egv");v.className="egv e"+m;v.innerHTML=Array(m).fill(eggSvg(e.a,e.b)).join("");v.classList.add("shk");eggSnd("shake");await sleep(1500);
eggSnd("crack");v.classList.remove("shk");v.classList.add("pop");await sleep(450);v.className="egv";v.innerHTML="";
const od=eggOdds(e,{}),fill=od.length?od.map(x=>x.p):picks;RL2.innerHTML=picks.map(()=>'<div class="reel"></div>').join("");const boxes=[...RL2.children];
await Promise.all(picks.map((pk,i)=>eggReel(boxes[i],fill,pk,ec,i==0)));
let best=0;const cards=[];for(const pick of picks){S.won=(S.won||0)+pick.v;const x=pick.v/ec;best=Math.max(best,x);const rc=eggRc(pick,ec),lab=x>=3?"JACKPOT!":x>=1.2?"Great hatch!":x>=.6?"Nice!":"Hatched";cards.push(`<div class="egcard" style="--rc:${rc}">${ic(pick,picks.length>1?84:120)}<b>${esc(eggFmt(pick))}</b><small style="color:${rc}">${lab} · +💎 ${fmt(pick.v)} gems</small></div>`);EGH.unshift({p:pick,e:e.n})}
EGH=EGH.slice(0,8);apply(res);eggSnd("win",best>=1.2?1:0);R.innerHTML=(short?'<div class="note" style="width:100%;flex-basis:100%">'+short+"</div>":"")+cards.join("");redraw();EGB=false;$("egv").innerHTML=eggSvg(e.a,e.b);drawEgg()};
/* ---- Coin Flip ---- */
window.cfNew=async function(){if(!CFM||CFM.mode!="host"||!alock("cfn",2500))return;if(!DB||!UID){say("Needs the live connection. Try reloading.");return}const g=Math.floor(CFS?CFS.g:0)||0,pp=cfPick(),b=g+cfPV(pp);if(!(b>0)){say("Enter gems or add a pet.");return}const p={},em={};Object.entries(pp).forEach(([n,x])=>{p[n]=x.q;em[n]=x.e});
const r=await call("cf",{a:"host",g,p,em,s:CF,ha:avU(),lk:lkOut(CFS.lk).lk||null});if(!r.ok){say(r.error||"Could not create the flip.");return}apply(r);CFP={};CFS.p={};CFS.g=0;CFS.gt="";try{cfPDraw()}catch(e){}cfHostX()};
window.cfCancel=async function(id){const d=FL.find(x=>x.id==id);if(!d||d.st!="open"||d.u!=UID||!alock("fc"+id,4000))return;const r=await call("cf",{a:"cancel",id});if(r.ok){apply(r);say("Flip cancelled. Bet returned.")}else if(r.error&&!/gone/.test(r.error))say(r.error)};
window.cfJoin=async function(id,jg0,jp0){const d=FL.find(x=>x.id==id);if(!d||d.st!="open"||d.u==UID||!DB||FBUSY["j"+id])return;{const lm=lkCheck(d.lk,jg0==null?d.b:jg0,jp0||{});if(lm){say(lm);lkWarn(lm);return}}FBUSY["j"+id]=1;setTimeout(()=>{delete FBUSY["j"+id]},4000);
const p={},em={};Object.entries(jp0||{}).forEach(([n,x])=>{p[n]=x.q;em[n]=x.e});const r=await call("cf",{a:"join",id,g:jg0==null?undefined:jg0,p,em,ha:avU()});if(!r.ok){say(r.error||"Could not join.");return}hold(9500);setTimeout(()=>{apply(r)},9500)};
window.cfBot=async function(id,auto){return;const d=FL.find(x=>x.id==id);if(!d||d.st!="open"||(d.u!=UID&&!(auto&&OWN))||FBUSY[id])return;FBUSY[id]=1;setTimeout(()=>{delete FBUSY[id]},4000);if(!auto)botMsg("Adding bot…");const r=await call("cf",{a:"bot",id});if(!r.ok){if(!auto)botMsg(r.error||"Could not add the bot.");return}hold(9500);setTimeout(()=>{apply(r)},9500)};
window.cfApply=function(){};
/* ---- Color Dice ---- */
window.cdPost=async function(){if(!DB||!UID){say("Needs the live connection. Try reloading.");return}if(!alock("cdp",2500))return;if(!CDS.c.length){say("Pick 1 or 2 colors.");return}const g=CDS.g||0,hv=cdTotal();if(!(hv>0)){say("Add pets or gems to your wager.");return}const em={};Object.keys(CDS.p).forEach(n=>{em[n]=find(n).e||"🐾"});
const r=await call("cd",{a:"host",c:CDS.c,g,p:CDS.p,em,m:CDS.m,ft:CDS.ft||1,rv:S.drev=="slow"?"slow":"fast",ha:avU(),lk:lkOut(CDS.lk).lk||null});if(!r.ok){say(r.error||"Could not post the game.");return}apply(r);cdClose();say("Game posted.")};
window.cdCancel=async function(id){const d=CDL.find(x=>x.id==id);if(!d||d.st!="open"||d.u!=UID||!alock("cc"+id,4000))return;const r=await call("cd",{a:"cancel",id});if(r.ok){if(CDM&&CDM.id==id)cdClose();say("Game cancelled. Your wager is back.")}else if(r.error&&!/gone/.test(r.error))say(r.error)};
window.cdDoJoin=async function(){const d=CDL.find(x=>x.id==CDM.id);if(!d||d.st!="open"||!DB){say("That game is no longer open.");return}if(CDBUSY["j"+d.id])return;CDBUSY["j"+d.id]=1;setTimeout(()=>{delete CDBUSY["j"+d.id]},4000);const S3=cdSeats(d);if(S3.some(s=>s.u==UID)){say("You're already in this game.");return}if(S3.length>=cdNeed(d)){say("That game is full.");return}const jt=cdTotal(),g=CDS.g||0;if(CDS.c.length!=d.hc.length){say("Pick "+d.hc.length+" color"+(d.hc.length>1?"s":"")+".");return}if(!cdIn(d,jt)){say("Your wager must be within 5% of the host's.");return}{const lm=lkCheck(d.lk,g,CDS.p);if(lm){say(lm);lkWarn(lm);return}}if(!hasAll(CDS.p,g)){say("You no longer have enough of those gems or pets.");return}
const em={};Object.keys(CDS.p).forEach(n=>{em[n]=find(n).e||"🐾"});const r=await call("cd",{a:"join",id:d.id,c:CDS.c,g,p:CDS.p,em,ha:avU()});if(!r.ok){say(r.error||"Could not join.");return}cdClose();hold(16000);setTimeout(()=>{apply(r)},16000)};
window.cdBot=async function(id,auto){return;const d=CDL.find(x=>x.id==id);if(!d||d.st!="open"||(d.u!=UID&&!(auto&&OWN))||!DB||CDBUSY[id])return;CDBUSY[id]=1;setTimeout(()=>{delete CDBUSY[id]},4000);const r=await call("cd",{a:"bot",id});if(!r.ok&&!auto)say(r.error||"Could not add the bot.")};
window.cdApply=function(){};window.botSettle=async function(){};
/* ---- Giveaways ---- */
window.gwHost=async function(){if(!DB||!UID){say("Log in with Roblox first.");return}const g=Math.floor(pv($("gwg").value)||0),pets=Object.entries(GWS).filter(([n,q])=>q>0);if(!(g>0)&&!pets.length){say("Put some gems or pets in first.");return}if(g>S.gems){say("You don't have that many gems.");return}for(const [n,q] of pets)if((S.inv[n]||0)<q){say("You don't have "+q+"x "+n+".");return}
const num=id=>Math.max(0,Math.floor(pv($(id).value)||0)),mins=Math.max(1,Math.round((parseFloat($("gwdd").value)||0)*1440+(parseFloat($("gwdhr").value)||0)*60+(parseFloat($("gwdmn").value)||0)))||60,em={};pets.forEach(([n])=>{em[n]=(find(n)||{}).e||""});
const r=await call("gw",{a:"start",g,pets:Object.fromEntries(pets),em,mins,req:{lv:num("gwlv"),wa:num("gwwa"),wh:$("gwwh").value,da:num("gwda"),dh:$("gwdh").value}});if(!r.ok){say(r.error||"Could not start it.");return}apply(r);GWS={};$("gwg").value="";gwPetOpts();GWF=false;gwView(false);say("Giveaway started. Your items are in the prize.")};
window.gwEnter=async function(g){if(!DB||!UID){say("Log in first.");return}const d=GW.find(x=>x.id==g);if(!d||d.done||d.end<=Date.now()){say("That giveaway is over.");return}if(d.by==UID){say("You can't join your own giveaway.");return}const r=await call("gw",{a:"enter",id:g});if(!r.ok){say(r.error||"Could not enter, try again.");try{gwDraw()}catch(e){}return}say("You're in! Good luck.")};
window.gwCancel=async function(g){const d=GW.find(x=>x.id==g);if(!OWN||!DB||!d||d.done)return;const r=await call("gw",{a:"cancel",id:g});say(r.ok?"Giveaway cancelled. The host gets their items back.":(r.error||"Could not cancel it."))};
window.gwRes=function(){};
setInterval(()=>{try{if(GW.some(d=>!d.done&&d.end<Date.now()-2000))call("gw",{a:"tick"})}catch(e){}},15000);
window.gwSync=function(){const n=Date.now();window.GWN=GW.filter(d=>gwOk(d)&&!d.done&&d.end>n&&d.by!=UID&&!gwEn(d.id).some(e=>e.u==UID)).length;try{navDraw()}catch(e){}if(UID){S.applied=S.applied||{};GW.forEach(d=>{if(!gwOk(d)||!d.done)return;const fresh=Date.now()-(d.t2||d.end||0)<6e5;if(d.win==UID&&!d.canc&&!S.applied["gw:"+d.id]){S.applied["gw:"+d.id]=1;if(fresh)say("You won a giveaway by "+(d.hn||"a player")+"! You got "+gwPrize(d)+".")}else if(d.none&&d.by==UID&&!S.applied["gwr:"+d.id]){S.applied["gwr:"+d.id]=1;if(fresh)say((d.canc?"Your giveaway was cancelled, so you got ":"Nobody joined your giveaway, so you got ")+gwPrize(d)+" back.")}})}if(tb=="gw")gwDraw()};
/* ---- Tips ---- */
window.tipSync=function(){};
window.tipSend=async function(uid,nm){if(STRM()){say("Tipping is turned off for streamer accounts.");return}if(!DB||!UID){say("Needs the live connection.");return}if(uid==UID){say("You can't tip yourself.");return}const g=Math.floor(pv($("tpg").value)||0),pn=$("tpp").value,q=Math.max(1,parseInt($("tpq").value)||1);if(!(g>0)&&!pn){say("Enter gems or pick a pet to tip.");return}const r=await call("tip",{to:uid,g,pn,q});if(!r.ok){say(r.error||"Tip failed.");return}apply(r);say("Tipped "+nm+(g>0?" "+fmt(g)+" gems":"")+(pn?" "+q+"x "+pn:"")+".");pcClose()};
window.doTip=async function(t){const m=t.split(/\s+/),amt=pv(m[m.length-1]),nm=m.slice(1,-1).join(" ").toLowerCase(),n=$("cn");if(STRM()){n.textContent="Tipping is turned off for streamer accounts.";return}const to=PL.find(p=>(p.name||"").toLowerCase()==nm&&p.id!=UID);if(!nm||!(amt>0)){n.textContent="Use /tip name amount, like /tip Cool_Player 5m";return}if(!to){n.textContent="Couldn't find a player called that.";return}
const r=await call("tip",{to:to.id,g:Math.floor(amt)});if(!r.ok){n.textContent=r.error||"Tip failed.";return}apply(r);try{await DB.collection("chat").doc(Date.now()+"s"+Math.random().toString(36).slice(2,5)).set({t:Date.now(),sys:1,txt:(S.name||"Player")+" tipped "+(to.rbx||to.name)+" "+fmt(amt)+" gems"})}catch(e){}n.textContent="Tipped "+(to.rbx||to.name)+" "+fmt(amt)+" gems."};
/* ---- Daily packs, links, gifts, owner give ---- */
window.drOpen=async function(i){var t=DRT[i];if(!t)return;if(DRDEMO){var da=drRoll(i);drShow(da,i,true);return}if(!((typeof RBX!=="undefined"&&RBX&&RBX.id)||(S.signed&&S.rbx))){say("Log in with Roblox to open daily packs.");return}if(lvl()<t[0]){say("You need level "+t[0]+" for this pack.");return}S.applied=S.applied||{};if(drRem(i)>0){say("Already opened. Come back in "+drFmt(drRem(i))+".");return}if(!alock("dr"+i,2500))return;
const r=await call("daily",{i});if(!r.ok){say(r.error||"Could not open it.");if(r.left)S.applied["dr"+i]=drNow()-864e5+r.left;drDraw();return}S.applied["dr"+i]=drNow();hold(9000);drDraw();drShow(r.amt,i);setTimeout(()=>{apply(r)},9000)};
async function drSync(){if(!UID||!window.__SB)return;const r=await call("dailyinfo",{});if(r&&r.ok&&r.t){S.applied=S.applied||{};Object.keys(r.t).forEach(k=>{S.applied["dr"+k]=drNow()-(r.now-r.t[k])});try{drDraw()}catch(e){}}}
setInterval(()=>{try{drSync()}catch(e){}},300000);setTimeout(()=>{try{drSync()}catch(e){}},8000);
window.claimLink=async function(){const h=/^#gift-([a-z0-9]+)$/.exec(location.hash);if(!h||!DB)return;const id=h[1],k="l:"+id;if(S.applied[k])return;S.applied[k]=1;const clr=()=>{try{location.hash=""}catch(e){}};const r=await call("link",{id});if(!r.ok){say(r.error||"That gift link doesn't work.");clr();return}apply(r);const g=r.got||{};say("You received "+[g.gems?fmt(g.gems)+" gems":"",g.qty?g.qty+"x "+g.pet:""].filter(Boolean).join(" and ")+"!");clr()};
window.giftSync=function(docs){docs.forEach(d=>{const k="g:"+d.id;if(d.to!=UID||S.applied[k])return;S.applied[k]=1;if(Date.now()-(d.t||0)>6e5)return;const m=[];if(d.gems)m.push(fmt(d.gems)+" gems");const pn=d.pet?d.pet.n:d.pn;if(pn&&d.qty)m.push(d.qty+"x "+pn);say(String(d.id||"").startsWith("bot-")?"Deposit credited: "+m.join(" and ")+".":"You received "+m.join(" and ")+" from the owner.")})};
window.giveG=async function(){const a=pv($("ag").value);if(a>0){const r=await call("admin",{gems:a});if(!r.ok){say(r.error||"Not allowed.");return}apply(r);$("ag").value="";try{drawPl()}catch(e){}say("Gave yourself "+fmt(a)+" gems.")}};
window.giveP=async function(){const n=$("ap").value;if(!n){say("Add a pet in Pet values first.");return}const r=await call("admin",{pet:n,qty:1});if(!r.ok){say(r.error||"Not allowed.");return}apply(r);try{drawPl()}catch(e){}say("Gave yourself "+n+".")};
})();
;(function(){var t=window.tab;if(typeof t==="function")window.tab=function(k){if(k==="mines")k="home";var a=[].slice.call(arguments);a[0]=k;return t.apply(this,a)}})();
;(function(){
var ROWS=[],ONLY=false;
function esc2(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function nm(u){try{var p=PL.find(function(x){return x.id==u});return p?(p.rbx||p.name||String(u).slice(0,8)):String(u).slice(0,8)}catch(e){return String(u).slice(0,8)}}
function pj(s){try{return JSON.parse(s||"{}")||{}}catch(e){return{}}}
function diff(r){var a=pj(r.oi),b=pj(r.ni),o=[],ks=Object.keys(a).concat(Object.keys(b));ks.filter(function(k,i){return ks.indexOf(k)===i}).forEach(function(k){var d=(b[k]||0)-(a[k]||0);if(d)o.push([k,d])});return o}
var SRC={up:"Upgrader",cd:"Color Dice",cf:"Coin Flip",tip:"Tip",daily:"Daily pack",link:"Gift link",admin:"Owner",gw:"Giveaway",egg:"Egg hatch",tower:"Towers",mines:"Mines",wheel:"Wheel",flag:"Flag"};function srcn(r){return r&&r.src?(SRC[r.src]||String(r.src)):""}var TIPS=[];function note(r){var t=+r.t,x=TIPS.find(function(k){var ts=parseInt(String(k.id).split("-")[0],10);return Math.abs(ts-t)<4000&&(k.from===r.uid||k.to===r.uid)});if(!x)return srcn(r);var what=(x.g?fmt(x.g)+" gems":"")+(x.pn?(x.g?" + ":"")+(x.q||1)+" "+x.pn:"");return x.from===r.uid?"Tipped "+nm(x.to)+" "+what:"Tip from "+(x.fn||nm(x.from))+" "+what}function list(){var res=document.getElementById("plres");if(!res)return;var rows=ROWS.map(function(r){return{r:r,d:diff(r)}}).filter(function(x){return !ONLY||x.d.some(function(y){return y[1]>0})});
if(!rows.length){res.innerHTML='<div class="note">Nothing to show. The ledger records changes from when it was turned on.</div>';return}
res.innerHTML='<div style="overflow-x:auto"><table class="tbl" style="width:100%;font-size:12px"><thead><tr><th>Time</th><th>Player</th><th>Gems</th><th>Pets</th><th>Note</th></tr></thead><tbody>'+rows.map(function(x){var r=x.r,g=(+r.ng||0)-(+r.og||0),gs=g?'<span style="color:'+(g>0?"#8bd48b":"#ff8a7a")+'">'+(g>0?"+":"-")+fmt(Math.abs(g))+'</span>':"";
var ps=x.d.map(function(y){return '<span style="color:'+(y[1]>0?"#8bd48b":"#ff8a7a")+'">'+(y[1]>0?"+":"")+y[1]+" "+esc2(y[0])+'</span>'}).join(", ");
return '<tr><td>'+new Date(+r.t).toLocaleString()+'</td><td>'+esc2(nm(r.uid))+'</td><td>'+gs+'</td><td>'+ps+'</td><td>'+esc2(note(r))+'</td></tr>'}).join("")+'</tbody></table></div>'}
function load(uid){var res=document.getElementById("plres");if(res)res.innerHTML='<div class="note">Loading...</div>';
fetch(window.__SB.url+"/pledger"+(uid?"?u="+encodeURIComponent(uid):""),{headers:{Authorization:"Bearer "+localStorage.getItem("bu_tok")}}).then(function(r){return r.json()}).then(function(j){if(j.error){if(res)res.innerHTML='<div class="note">'+esc2(j.error)+'</div>';return}ROWS=j.rows||[];list();try{DB.collection("tips").get().then(function(s){TIPS=s.docs.map(function(x){return Object.assign({id:x.id},x.data())});list()})}catch(e){}}).catch(function(){if(res)res.innerHTML='<div class="note">Could not load.</div>'})}
function search(){var q=(document.getElementById("plq").value||"").trim().toLowerCase();if(!q){load("");return}
if(/^[0-9a-f-]{20,}$/.test(q)){load(q);return}
var p=null;try{p=PL.find(function(x){return String(x.rbx||x.name||"").toLowerCase()===q})||PL.find(function(x){return String(x.rbx||x.name||"").toLowerCase().indexOf(q)>=0})}catch(e){}
if(!p){document.getElementById("plres").innerHTML='<div class="note">No player found with that name.</div>';return}load(p.id)}
window.__plOpen=function(){var e=document.getElementById("lgui");if(!e)return;
e.innerHTML='<h3>Pet ledger</h3><div class="note">Every change to a player\'s gems and pets, newest first. Search a name, or leave it blank for everyone. Red means removed, green means added.</div><div class="row" style="gap:8px;flex-wrap:wrap;margin:8px 0;align-items:center"><input id="plq" placeholder="Player name" style="flex:1;min-width:160px"><button class="btn pri" id="plgo">Search</button><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="plon">Only pet gains</label></div><div id="plres"></div>';
document.getElementById("plgo").onclick=search;document.getElementById("plq").onkeydown=function(ev){if(ev.key==="Enter")search()};
document.getElementById("plon").onchange=function(){ONLY=this.checked;list()};ONLY=false;load("")};
})();
;(function(){function f(){window.lgOpen=window.__plOpen}f();window.addEventListener('load',function(){f();setTimeout(f,500);setTimeout(f,3000)})})();
;(function(){var s=document.createElement("style");s.textContent="";document.head.appendChild(s)})();
;(function(){
var css=".drw{display:flex;flex-direction:column;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--panel)}"
+".drh{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line);background:var(--deep)}"
+".drh b{font-size:15px}.drh span{color:var(--mut);font-size:13px}"
+".drr{display:grid;grid-template-columns:52px 1fr minmax(120px,auto) 170px;gap:14px;align-items:center;padding:10px 16px;border-bottom:1px solid var(--line);cursor:pointer}"
+".drr:last-child{border-bottom:0}.drr:hover{background:rgba(255,255,255,.03)}"
+".drr.lk{opacity:.5}"
+".drp{width:44px;height:44px;border-radius:8px;background:var(--deep);display:flex;align-items:center;justify-content:center;overflow:hidden}"
+".drp img{width:40px;height:40px;object-fit:contain}"
+".drn{font-weight:700;font-size:14px}.drs{color:var(--mut);font-size:12px;margin-top:2px}"
+".drg{font-weight:700;font-size:14px;text-align:right;font-variant-numeric:tabular-nums}.drg small{display:block;color:var(--mut);font-weight:400;font-size:11px}"
+".drb{width:100%;padding:9px 0;border-radius:6px;border:1px solid var(--line);background:transparent;color:var(--mut);font:600 13px inherit;font-family:inherit;cursor:default}"
+".drb.go{background:var(--acc);border-color:var(--acc);color:#fff;cursor:pointer}.drb.go:hover{filter:brightness(1.1)}"
+".drbar{height:3px;background:var(--line);border-radius:2px;margin-top:6px;overflow:hidden}.drbar i{display:block;height:100%;background:var(--acc)}"
+"@media(max-width:700px){.drr{grid-template-columns:44px 1fr 110px;gap:10px}.drg{display:none}}";
function mk(){
window.drDraw=function(){var e=$("drl");if(!e)return;var L=lvl(),n=0;
var rows=DRT.map(function(t,i){var rm=DRDEMO?0:drRem(i),done=rm>0,ok=DRDEMO||L>=t[0],b,sub;
if(done){b='<button class="drb" disabled>Back in '+drFmt(rm)+'</button><div class="drbar"><i style="width:'+Math.round((1-rm/864e5)*100)+'%"></i></div>';sub="Opened"}
else if(!ok){b='<button class="drb" disabled>Reach level '+t[0]+'</button>';sub="Locked"}
else{n++;b='<button class="drb go" onclick="event.stopPropagation();drOpen('+i+')">'+(DRDEMO?"Try (demo)":"Open")+'</button>';sub="Ready"}
return '<div class="drr'+(ok?"":" lk")+'" onclick="drInfo('+i+')"><div class="drp">'+drPet(i,"")+'</div><div><div class="drn">Level '+t[0]+' - '+t[1]+'</div><div class="drs">'+sub+' · tap for odds</div></div><div class="drg">'+fmt(t[2])+' - '+fmt(t[3])+'<small>gems</small></div><div>'+b+'</div></div>'}).join("");
e.style.cssText="";e.className="";
e.innerHTML='<div class="drw"><div class="drh"><b>Packs</b><span>'+n+' of '+DRT.length+' ready · Your level '+L+'</span></div>'+rows+'</div>';
var p=$("p-dr");if(p){var h=p.querySelector("h2");if(h&&h.textContent.indexOf("🎁")>=0)h.textContent="Daily Rewards";var nt=p.querySelector(".note");if(nt&&nt.id!=="drlv"&&nt.textContent.indexOf("Open a free pack")==0)nt.textContent="One free pack per level range every 24 hours. Each pack has its own timer, and higher levels pay more.";var lv=$("drlv");if(lv)lv.style.display="none"}
}}
var s=document.createElement("style");s.textContent=css;document.head.appendChild(s);
function f(){mk();try{if(typeof drDraw==="function"&&document.getElementById("drl"))window.drDraw()}catch(e){}}
f();window.addEventListener("load",function(){f();setTimeout(f,600);setTimeout(f,3000)});
})();
;(function(){
var css=".hban{background:var(--deep)!important;border:1px solid var(--line)!important;border-radius:12px!important;box-shadow:none!important;padding:20px 24px!important}.hban .hbf{display:none!important}.hban h1{font-size:28px!important;font-weight:800!important;-webkit-text-stroke:0!important;text-shadow:none!important;color:var(--text)!important}.hban p{color:var(--mut)!important;font-weight:500!important}.hbk{background:transparent!important;color:var(--acc)!important;box-shadow:none!important;border:1px solid var(--line)!important;border-radius:4px!important;letter-spacing:.1em!important;font-weight:700!important}.hbs>div{background:var(--panel)!important;border:1px solid var(--line)!important;border-radius:8px!important;box-shadow:none!important}.hbs b{color:var(--text)!important;text-shadow:none!important}.hbs small{color:var(--mut)!important}"
+"#p-home button.gc{background:var(--panel)!important;border:1px solid var(--line)!important;border-top:3px solid var(--g1)!important;border-radius:12px!important;box-shadow:none!important;height:190px!important}#p-home button.gc:hover{border-color:var(--acc)!important;border-top-color:var(--g1)!important;transform:translateY(-2px)}#p-home button.gc b{color:var(--text)!important;text-shadow:none!important;-webkit-text-stroke:0!important;font-size:22px!important}#p-home button.gc small{color:var(--mut)!important;opacity:1!important}"
+"#rcnt{margin-top:14px;padding:0!important;overflow:hidden}.rch{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line);background:var(--deep)}.rch b{font-size:15px}.rch span{color:var(--mut);font-size:12px}.rcr{display:grid;grid-template-columns:90px 1fr 90px 70px;gap:10px;padding:9px 16px;border-bottom:1px solid var(--line);font-size:13px;align-items:center}.rcr:last-child{border-bottom:0}.rcg{color:var(--mut)}.rcw{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rcv{text-align:right;font-weight:700;font-variant-numeric:tabular-nums}.rct{text-align:right;color:var(--mut);font-size:12px}@media(max-width:700px){.rcr{grid-template-columns:70px 1fr 70px}.rct{display:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function ago(t){var s=Math.max(0,(Date.now()-t)/1e3);if(s<60)return"just now";if(s<3600)return Math.floor(s/60)+"m ago";if(s<86400)return Math.floor(s/3600)+"h ago";return Math.floor(s/86400)+"d ago"}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
async function draw(){var h=document.getElementById("p-home");if(!h||h.classList.contains("hide")||!h.offsetParent||typeof DB==="undefined"||!DB)return;var g=h.querySelector(".gcs");if(!g)return;
var f=await DB.collection("flips").get(),c=await DB.collection("cdice").get(),rows=[];
f.docs.forEach(function(x){var d=x.data();if(d.st!=="done"||d.bot||!d.j||d.j==="bot"||!d.t)return;var wn=d.w===d.u?d.n:d.jn,ln=d.w===d.u?d.jn:d.n;rows.push({t:d.t,g:"Coin Flip",w:wn,l:ln,v:d.b})});
c.docs.forEach(function(x){var d=x.data();if(d.st!=="done"||d.bot||!d.t||!d.w)return;var wn=d.w===d.u?d.n:d.jn,ln=d.w===d.u?d.jn:d.n;rows.push({t:d.t,g:"Color Dice",w:wn,l:ln,v:(d.hv||0)})});
rows.sort(function(a,b){return b.t-a.t});rows=rows.slice(0,8);
var el=document.getElementById("rcnt");if(!el){el=document.createElement("div");el.id="rcnt";el.className="panel";g.parentNode.insertBefore(el,g.nextSibling)}
el.innerHTML='<div class="rch"><b>Recent games</b><span>Latest finished coin flips and color dice</span></div>'+(rows.length?rows.map(function(r){return '<div class="rcr"><span class="rcg">'+r.g+'</span><span class="rcw"><b>'+esc(r.w)+'</b> beat '+esc(r.l)+'</span><span class="rcv">'+fmt(r.v)+'</span><span class="rct">'+ago(r.t)+'</span></div>'}).join(""):'<div class="note" style="padding:12px 16px">No finished games yet.</div>')}
setTimeout(function(){draw().catch(function(){})},4000);setInterval(function(){draw().catch(function(){})},10000);
})();
;(function(){var s=document.createElement("style");s.textContent=`
.lc{background:var(--panel)!important;border-left:1px solid var(--line)!important;border-radius:0!important;box-shadow:none!important}
.lch{padding:12px 14px!important;border-bottom:1px solid var(--line)!important;background:var(--deep)!important}
.lch>span:not(.lco):not([style]){display:none!important}
.lch b{font-size:14px!important;font-weight:700!important}
.lca{background:transparent!important;border:0!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;box-shadow:none!important;padding:9px 14px!important}
.lca>span{display:none!important}
.lca small{color:var(--mut)!important;text-transform:uppercase;letter-spacing:.08em;font-size:10px!important}
.lca b{font-weight:500!important;font-size:13px!important}
.lcm1{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:5px 14px!important;margin:0!important}
.lcm1:hover{background:rgba(255,255,255,.03)!important}
.lcbd{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}
.lcl{border-radius:3px!important;font-size:10px!important;padding:0 5px!important;min-width:0!important;height:15px!important;line-height:15px!important}
.pcl{font-weight:600!important;font-size:13px!important}
.lct{color:var(--mut)!important;font-size:11px!important;margin-left:auto}
.lctx{color:var(--text)!important;font-size:13px!important;line-height:1.35!important;margin-top:1px}
.lcq{background:transparent!important;border:0!important;border-left:2px solid var(--line)!important;border-radius:0!important;padding:1px 8px!important;margin:3px 0!important}
.lcq b{color:var(--mut)!important;font-weight:600!important;font-size:11px!important}
.lcq span{color:var(--mut)!important;font-size:11px!important}
.lcin,.lcf input{background:var(--deep)!important;border:1px solid var(--line)!important;border-radius:6px!important;box-shadow:none!important}
.lcs{background:var(--acc)!important;border-radius:6px!important;box-shadow:none!important}
header{background:var(--deep)!important;border-bottom:1px solid var(--line)!important;box-shadow:none!important}
header .logo{filter:none!important}
header .hsea,header #stm .btn,header #rbxl,header #ring,header #sig,header .wbx{background:var(--panel)!important;border:1px solid var(--line)!important;border-radius:8px!important;box-shadow:none!important;text-shadow:none!important}
header #stm .btn,header .hsea{font-weight:600!important;font-size:13px!important;color:var(--text)!important}
header .hsea:hover,header #stm .btn:hover{border-color:var(--acc)!important}
header .btn.pri,header #sig .btn,header button.pri{background:var(--acc)!important;border-color:var(--acc)!important;box-shadow:none!important;border-radius:8px!important}
#nav{background:var(--deep)!important;border-right:1px solid var(--line)!important;box-shadow:none!important}
#nav .nvh{color:var(--mut)!important;letter-spacing:.12em!important;font-size:10px!important;font-weight:700!important}
#nav .nvb{background:transparent!important;border:0!important;border-radius:6px!important;box-shadow:none!important;color:var(--mut)!important;font-weight:600!important}
#nav .nvb:hover{background:rgba(255,255,255,.05)!important;color:var(--text)!important}
#nav .nvb.on{background:var(--panel)!important;color:var(--text)!important;box-shadow:inset 3px 0 0 var(--acc)!important}
#nav .nvb svg{opacity:.85}
`;document.head.appendChild(s)})();

;(function(){
var s=document.createElement("style");s.id="rb-plain4";
s.textContent=[
"#p-lb .panel,#p-wr .panel,#p-ref .panel,#p-gw .panel{background:#27170f!important;border:1px solid #4d2d1c!important;border-radius:10px!important;padding:0!important;overflow:hidden;box-shadow:none!important}",
"#p-lb .panel>h2,#p-wr .panel>h2,#p-ref .panel>h2,#p-gw .panel>h2{margin:0!important;padding:11px 14px!important;font-size:14px!important;font-weight:500!important;background:#1d110b!important;border-bottom:1px solid #4d2d1c!important;color:#fcefe0!important;text-shadow:none!important;-webkit-text-stroke:0!important}",
"#p-lb .panel>*:not(h2),#p-wr .panel>*:not(h2),#p-ref .panel>*:not(h2),#p-gw .panel>*:not(h2){margin-left:14px!important;margin-right:14px!important}",
"#p-lb .panel>.note,#p-wr .note,#p-ref .panel>.note,#p-gw .panel>.note{background:none!important;border:0!important;padding:0!important;color:#c9a98b!important;font-size:13px!important;margin-top:10px!important}",
"#p-lb .panel>*:last-child,#p-wr .panel>*:last-child,#p-ref .panel>*:last-child,#p-gw .panel>*:last-child{margin-bottom:14px!important}",
"#lbl{margin-top:10px!important;border:1px solid #4d2d1c;border-radius:8px;overflow:hidden}",
"#lbl>.cfrow{border:0!important;border-bottom:1px solid #4d2d1c!important;border-radius:0!important;background:transparent!important;margin:0!important;padding:9px 12px!important;box-shadow:none!important}",
"#lbl>.cfrow:last-child{border-bottom:0!important}",
"#lbl>.cfrow:hover{background:#1d110b!important}",
"#lbl>.cfrow>b:first-child{font-size:13px!important;color:#c9a98b!important;font-weight:500!important;width:28px!important}",
"#wrcd{font-size:15px!important;font-weight:500!important;margin:10px 0!important}",
"#wrbody>div[style*=grid]>div{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:8px!important;padding:10px 12px!important;text-align:left!important}",
"#wrbody>div[style*=grid]>div>div:first-child{font-size:13px!important;color:#e8751a!important;font-weight:500!important}",
"#wrbody>div[style*=grid]>div>div:nth-child(2){font-size:12px!important;color:#c9a98b!important;opacity:1!important}",
"#wrbody>div[style*=grid]>div>div:nth-child(3){font-size:14px!important;font-weight:500!important}",
"#wrbody>h3{font-size:12px!important;font-weight:500!important;color:#c9a98b!important;margin:14px 0 6px!important;letter-spacing:.06em}",
"#wrbody>h3~div{border:0!important;border-bottom:1px solid #4d2d1c!important;border-radius:0!important;background:transparent!important;padding:8px 2px!important;margin:0!important;box-shadow:none!important}",
"#wrbody>h3~div>b:first-child{color:#c9a98b!important;font-weight:500!important;font-size:13px!important}",
"#refbody>div:nth-child(2)>div{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:8px!important;box-shadow:none!important}",
"#p-ref #refl{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:6px!important;color:#fcefe0!important}",
"#p-gw .row{margin-top:10px!important}",
"#p-gw .btn,#p-ref .btn{border-radius:6px!important;box-shadow:none!important;background:transparent!important;border:1px solid #4d2d1c!important;color:#c9a98b!important;font-weight:500!important;background-image:none!important}",
"#p-gw .btn.pri,#p-ref .btn.pri{background:#e8751a!important;border-color:#e8751a!important;color:#fff!important}",
"#p-gw .cfrow{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:8px!important;box-shadow:none!important}"
].join("\n");
document.head.appendChild(s);
var MED={"\u{1F947}":"1","\u{1F948}":"2","\u{1F949}":"3"};
var EMO=/[\u{1F000}-\u{1FAFF}☀-➿⏰-⏳⭐️‍]/gu;
var busy=false;
function clean(root){
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(OPTION|SELECT|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(p.nodeName))continue;list.push(n)}
 list.forEach(function(t){var v=t.nodeValue,tr=v.trim(),nv;
  if(MED[tr])nv=MED[tr];else{nv=v.replace(EMO,"");if(nv!==v)nv=nv.replace(/^(\s)\s+/,"$1").replace(/^\s(?=\S)/,function(m){return v.length&&/^\s/.test(v)&&!/^[\u{1F000}-\u{1FAFF}☀-➿]/u.test(v)?m:""})}
  if(nv!==v)t.nodeValue=nv})
}
function run(){if(busy)return;busy=true;try{["p-lb","p-wr","p-ref","p-gw"].forEach(function(id){var e=document.getElementById(id);if(e)clean(e)})}catch(e){}busy=false}
var pend=0;
function sched(){if(pend)return;pend=requestAnimationFrame(function(){pend=0;run()})}
["p-lb","p-wr","p-ref","p-gw"].forEach(function(id){var e=document.getElementById(id);if(e)new MutationObserver(sched).observe(e,{childList:true,subtree:true,characterData:true})});
run();
})();

;(function(){var s=document.createElement('style');s.id='rb-plain5';s.textContent="#p-coin>.panel,#p-cd>.panel{background:#27170f!important;border:1px solid #4d2d1c!important;border-radius:10px!important;box-shadow:none!important;padding:0!important;overflow:hidden}\n#p-coin>.panel>h2{margin:0!important;padding:11px 14px!important;font-size:14px!important;font-weight:500!important;background:#1d110b!important;border-bottom:1px solid #4d2d1c!important;display:flex;align-items:center;gap:8px;color:#fcefe0!important;text-shadow:none!important}\n#p-coin>.panel>*:not(h2),#p-cd>.panel>*{margin-left:14px!important;margin-right:14px!important}\n#p-coin>.panel>.row,#p-cd>.panel>.row{margin-top:12px!important}\n#p-coin>.panel>*:last-child,#p-cd>.panel>*:last-child{margin-bottom:14px!important}\n#p-coin .note,#p-cd .note{background:none!important;border:0!important;box-shadow:none!important;color:#c9a98b!important;font-size:13px!important}\n#p-coin h3{font-size:11px!important;font-weight:500!important;color:#c9a98b!important;letter-spacing:.06em;text-transform:uppercase;margin-top:14px!important;margin-bottom:6px!important}\n#cfl{border:1px solid #4d2d1c;border-radius:8px;overflow:hidden}\n#cfl:empty{display:none}\n#cfl>.cfrow{display:grid!important;grid-template-columns:38px minmax(90px,170px) 1fr auto auto;align-items:center;gap:6px 12px;border:0!important;border-bottom:1px solid #4d2d1c!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;margin:0!important;padding:10px 12px!important}\n#cfl>.cfrow:last-child{border-bottom:0!important}\n#cfl>.cfrow:hover{background:#1d110b!important}\n#cfl .cfrh{display:contents!important}\n#cfl .cdav{justify-self:start;order:1}\n#cfl .cfrn{order:2;text-align:left!important;align-items:flex-start!important}\n#cfl .cfits{order:3;display:flex!important;flex-wrap:wrap;gap:6px;justify-content:flex-start!important}\n#cfl .cfrv{order:4;text-align:right!important;font-size:14px!important;font-weight:500!important;color:#fcefe0!important}\n#cfl .cfrv small{display:block;font-size:11px!important;font-weight:400;color:#c9a98b!important;opacity:1!important}\n#cfl .cfrb{order:5;display:flex!important;gap:6px;flex-wrap:wrap;justify-content:flex-end}\n#cfl .cfit{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:6px!important;box-shadow:none!important;padding:2px 8px 2px 4px!important}\n#cfl .cdchip{border-radius:4px!important;font-size:11px!important;padding:1px 6px!important;color:#1a0f0a!important}\n#p-coin .btn,#p-cd .btn{border-radius:6px!important;background:transparent!important;background-image:none!important;border:1px solid #4d2d1c!important;color:#c9a98b!important;box-shadow:none!important;font-weight:500!important}\n#p-coin .btn.pri,#p-cd .btn.pri{background:#e8751a!important;border-color:#e8751a!important;color:#fff!important}\n@media(max-width:760px){#cfl>.cfrow{grid-template-columns:38px 1fr auto}#cfl .cfits{grid-column:1/-1;order:5}#cfl .cfrb{grid-column:1/-1;order:6;justify-content:flex-start}#cfl .cfrv{order:3}}";document.head.appendChild(s);var EMO=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu,pend=0;function clean(){var r=document.getElementById('p-coin');if(!r)return;var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(OPTION|SELECT|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(p.nodeName))continue;L.push(n)}L.forEach(function(t){var v=t.nodeValue;if(EMO.test(v)){EMO.lastIndex=0;var nv=v.replace(EMO,'').replace(/^\s+(?=\S)/,'');if(nv!==v)t.nodeValue=nv}EMO.lastIndex=0})}function sched(){if(pend)return;pend=requestAnimationFrame(function(){pend=0;clean()})}var e=document.getElementById('p-coin');if(e)new MutationObserver(sched).observe(e,{childList:true,subtree:true,characterData:true});clean()})();

;(function(){var s=document.createElement('style');s.id='rb-plain6';s.textContent="#p-cd>.panel{display:flex!important;flex-direction:column}\n#p-cd>.panel>#cdst{order:-1;display:flex!important;flex-wrap:wrap;gap:4px 14px;align-items:baseline;margin:0!important;padding:11px 14px!important;background:#1d110b!important;border-bottom:1px solid #4d2d1c!important;border-radius:0!important;color:#c9a98b!important;font-size:12px!important}\n#p-cd>.panel>#cdst::before{content:'Color dice';margin-right:auto;color:#fcefe0;font-size:14px;font-weight:500}\n#p-cd>.panel>#cdst b{color:#fcefe0!important;font-weight:500}\n#p-cd>.panel>.row{order:0}\n#p-cd>.panel>#cdl{order:1;margin-top:12px!important;border:1px solid #4d2d1c;border-radius:8px;overflow:hidden}\n#cdl>.note{padding:14px!important;text-align:center}\n#cdl>.cdr{border:0!important;border-bottom:1px solid #4d2d1c!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;margin:0!important;padding:10px 12px!important}\n#cdl>.cdr:last-child{border-bottom:0!important}\n#cdl>.cdr:hover{background:#1d110b!important}\n#cdl>.cdr .tag{color:#c9a98b!important;background:none!important}\n#cdl>.cdr div[style*='font-size:20px']{font-size:14px!important;font-weight:500!important}\n#p-cd #cdso{background:#1d110b!important;border:1px solid #4d2d1c!important;color:#c9a98b!important;border-radius:6px!important;box-shadow:none!important}";document.head.appendChild(s);var EMO=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D]/gu,pend=0;function clean(){var r=document.getElementById('cdl');if(!r)return;var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode()){var p=n.parentNode;if(!p||/^(OPTION|SELECT|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(p.nodeName))continue;L.push(n)}L.forEach(function(t){var v=t.nodeValue;var rest=v.replace(EMO,'');EMO.lastIndex=0;if(rest.trim()===''||rest===v)return;t.nodeValue=rest.replace(/^\s+(?=\S)/,'')})}function sched(){if(pend)return;pend=requestAnimationFrame(function(){pend=0;clean()})}var e=document.getElementById('cdl');if(e)new MutationObserver(sched).observe(e,{childList:true,subtree:true,characterData:true});clean()})();

(function(){var s=document.createElement('style');s.id='rb-plain7';s.textContent="/*rb-plain7*/\n#p-up>.grid>.panel,#p-up>.panel{background:#27170f!important;background-image:none!important;border:1px solid #4d2d1c!important;border-radius:10px!important;box-shadow:none!important;padding:0!important;overflow:hidden;display:flex;flex-direction:column;gap:10px}\n#p-up .panel>h2{margin:0!important;padding:9px 12px!important;background:#1d110b;border-bottom:1px solid #4d2d1c;font-size:13px!important;font-weight:600;display:flex;justify-content:space-between;align-items:center;gap:8px}\n#p-up .panel>*:not(h2){margin-left:12px!important;margin-right:12px!important}\n#p-up .panel>*:last-child{margin-bottom:12px!important}\n#p-up .grid>.panel:nth-child(3)>div:first-child{margin:0!important;padding:9px 12px;background:#1d110b;border-bottom:1px solid #4d2d1c}\n#p-up .grid>.panel.wheelbox{padding-top:12px!important}\n#p-up .btn{background:transparent!important;background-image:none!important;border:1px solid #4d2d1c!important;color:#c9a98b!important;box-shadow:none!important;border-radius:6px!important}\n#p-up .btn.pri{background:#e8751a!important;border-color:#e8751a!important;color:#fff!important}\n#p-up #go:disabled,#p-up .btn:disabled{opacity:.5}\n#p-up input{background:#1d110b!important;border:1px solid #4d2d1c!important;border-radius:6px!important;box-shadow:none!important;color:#fcefe0}\n#p-up .it{background:#1d110b!important;background-image:none!important;border:1px solid #4d2d1c!important;border-radius:8px!important;box-shadow:none!important}\n#p-up .it.on,#p-up .it.sel,#p-up .it.act{border-color:#e8751a!important}\n";document.head.appendChild(s)})();

(function(){var s=document.createElement('style');s.id='rb-plain8';s.textContent="/*rb-plain8*/\n#p-up .grid>.panel:not(.wheelbox)>*:not(h2){box-sizing:border-box;max-width:calc(100% - 24px)}\n#p-up>.panel>*:not(h2){box-sizing:border-box;max-width:calc(100% - 24px)}\n#p-up .grid>.panel.wheelbox{padding:12px!important;align-items:stretch}\n#p-up .grid>.panel.wheelbox>*{margin-left:0!important;margin-right:0!important;box-sizing:border-box}\n#p-up .grid>.panel.wheelbox>.wheel{align-self:center}\n#p-up .grid>.panel.wheelbox>.row{margin-top:0}\n#p-up .grid>.panel:nth-child(3)>div:first-child{max-width:none!important;display:flex;justify-content:space-between;align-items:center}\n";document.head.appendChild(s)})();
