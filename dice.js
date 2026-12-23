(function(){
if(window.__BZD)return;window.__BZD=1;
var K={Red:['#ff7482','#ee3b50','#a81c30'],Orange:['#ffae5c','#f57c1f','#ae4d08'],Yellow:['#ffe065','#f2bb16','#a87c04'],Green:['#5be39a','#1fb964','#0f7a3f'],Blue:['#74aeff','#2f7df6','#1a4fae'],Purple:['#bd8dff','#8b46f2','#5a22ad']};
var F="'Lilita One',Fredoka,sans-serif";
function gem(z){return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 100 90" style="vertical-align:-.12em;flex:none"><path d="M24 5H76L97 32L50 87L3 32Z" fill="#2a9df4"/><path d="M24 5H76L68 32H32Z" fill="#d6f6ff"/><path d="M3 32H32L50 87Z" fill="#7bd2ff"/><path d="M68 32H97L50 87Z" fill="#1670cf"/></svg>'}
function die(c,z){var k=K[c];return k?'<span class="bzf" style="width:'+z+'px;height:'+z+'px;border-radius:'+Math.round(z*.27)+'px;background:linear-gradient('+k[0]+','+k[1]+');border:'+Math.max(1,z*.05)+'px solid '+k[0]+';border-bottom:'+Math.max(2,z*.13)+'px solid '+k[2]+'"></span>':''}
var CSS=
'.bzf{display:inline-block;box-sizing:border-box;vertical-align:middle;flex:none}'+
'body #p-cd>.panel>#cdst{display:grid!important;grid-template-columns:repeat(3,1fr);gap:0!important;padding:14px 0!important;text-align:center;font-size:12px!important}'+
'body #p-cd>.panel>#cdst::before{content:none!important}'+
'body #p-cd>.panel>#cdst>span+span{border-left:1px solid #28386b}'+
'body #p-cd>.panel>#cdst b{display:block;font:400 24px/1.2 '+F+'!important}'+
'body #p-cd .btn,body #p-cd #cdso{border-radius:10px!important;padding:9px 16px!important}'+
'body #p-cd>.panel>#cdl{border:0!important;overflow:visible!important;border-radius:0!important}'+
'.bzr{display:grid;grid-template-columns:minmax(118px,max-content) minmax(0,1fr) 130px 176px 172px;gap:14px;align-items:center;background:#131d3d;border:1px solid #28386b;border-radius:14px;padding:12px 16px;margin-bottom:9px;color:#eaf1ff}'+
'.bzr:hover{border-color:#3d549c}.bzr.op{border-color:#2fce79}'+
'.bzr .vs{display:flex;align-items:center;gap:9px;color:#6d82b5;font-size:12px}'+
'.bzr .a{position:relative;width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 2.5px #3a4c86;flex:none}'+
'.bzr .a.w{box-shadow:0 0 0 3px #ffd257}.bzr .a.l{opacity:.35}'+
'.bzr .a.e{box-shadow:none;border:2px dashed #3a4c86;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:18px}'+
'.bzr .a em{position:absolute;left:0;right:0;bottom:-7px;display:flex;justify-content:center;gap:2px}'+
'.bzr .bzi{display:flex;gap:6px;align-items:center;min-width:0;overflow:hidden}'+
'.bzr .bzi u{position:relative;width:44px;height:44px;flex:none;border-radius:10px;overflow:hidden;text-decoration:none;background:#0b1226;display:flex;align-items:center;justify-content:center}'+
'.bzr .bzi u>div{zoom:.69}.bzr .bzi u>img{width:44px!important;height:44px!important;object-fit:contain!important;border-radius:0!important}.bzr .bzi u i{position:absolute;inset:0;background:rgba(5,9,20,.62);display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:700;font-size:14px}'+
'.bzr .v{text-align:right}.bzr .v b{font:400 21px/1.2 '+F+'}.bzr small{display:block;color:#8fa5d6;font-size:11.5px;margin-top:3px}'+
'.bzr .m{text-align:center}.bzr .m .q{display:flex;justify-content:center;gap:5px}'+
'.bzr .b{display:flex;gap:8px;justify-content:flex-end}'+
'.bzb2{font:400 15px/1 '+F+';border:0;border-radius:10px;padding:12px 18px;cursor:pointer;background:#22315f;color:#eaf1ff;flex:0 1 82px;text-align:center}'+
'.bzb2:hover{filter:brightness(1.15)}.bzb2.j{background:#2fce79;color:#04301a}'+
'.bzm{padding:16px!important;background:#0b1226!important;border:1px solid #28386b!important;border-radius:18px!important;color:#eaf1ff}'+
'.bzm .tp{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}'+
'.bzm .tp>div{text-align:center;color:#8fa5d6;font-size:13px}.bzm .tp>div b{display:block;font:400 28px/1.15 '+F+';color:#ffd257}'+
'.bzm .st{display:grid;grid-template-columns:180px minmax(0,1fr) 180px;gap:14px}'+
'.bzm .s3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:14px}'+
'.bzm .pc{border-radius:18px;border:2px solid #28386b;background:#131d3d;padding:18px 10px;text-align:center;transition:opacity .3s}'+
'.bzm .pc.w{border-color:#ffd257}.bzm .pc.l{opacity:.5}'+
'.bzm .pc .cdav{width:84px!important;height:84px!important;box-shadow:none!important}'+
'.bzm .pc .nm{font:400 17px/1.2 '+F+';overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.bzm .pc .pk{display:flex;justify-content:center;gap:8px;margin:12px 0}'+
'.bzm .pc .sc{font:400 44px/1 '+F+'}'+
'.bzm .em{width:84px;height:84px;margin:0 auto 8px;border:3px dashed #3a4c86;border-radius:50%;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:32px;color:#6d82b5}'+
'.bzm .ar{border-radius:18px;border:1px solid #28386b;background:#0f1833;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px 10px;text-align:center;min-height:250px;box-sizing:border-box}'+
'.bzm .hl{font:400 25px/1.15 '+F+';text-transform:uppercase;overflow-wrap:anywhere}.bzm .hl.w{color:#ffd257}'+
'.bzm .bd{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}'+
'.bzm .c{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:13px;color:#8fa5d6;min-width:66px}'+
'.bzm .c.h{color:#ffd257}.bzm .c.h .bzf{box-shadow:0 0 0 3px #0f1833,0 0 0 6px #ffd257}.bzm .c.n .bzf{opacity:.45}'+
'.bzm .c .e{width:70px;height:70px;border-radius:19px;border:2px dashed #33467f;box-sizing:border-box}'+
'.bzm .c .e.go{border-style:solid;animation:bzcy .6s steps(1) infinite}'+
'@keyframes bzcy{0%{background:#ee3b50}17%{background:#f57c1f}34%{background:#f2bb16}50%{background:#1fb964}67%{background:#2f7df6}84%{background:#8b46f2}}'+
'@media(prefers-reduced-motion:reduce){.bzm .c .e.go{animation:none}}'+
'.bzm .hs{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin-top:14px}'+
'.bzm .hs div{background:#131d3d;border:1px solid #28386b;border-radius:12px;padding:9px 12px;display:flex;align-items:center;gap:5px;color:#8fa5d6;font-size:13px}.bzm .hs b{margin-left:auto;color:#eaf1ff}'+
'.bzm .wg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:14px 0}'+
'.bzm .wg>div{background:#131d3d;border:1px solid #28386b;border-radius:14px;padding:13px}'+
'.bzm .wg .t{display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;font-weight:600}'+
'.bzm .wg .wp{display:flex;align-items:center;gap:9px;margin:6px 0;font-size:14px}.bzm .wg .wp span{flex:1;min-width:0}.bzm .wg .wp>div{zoom:.55;flex:none}'+
'@media(max-width:1250px){.bzr{grid-template-columns:minmax(118px,max-content) minmax(0,1fr) 110px 150px 160px;gap:10px;padding:12px}}'+
'@media(max-width:900px){.bzr{grid-template-columns:minmax(0,1fr) auto}.bzr .v{text-align:right}.bzr .bzi{order:3}.bzr .m{order:4}.bzr .b{order:5;grid-column:1/3}.bzr .v{order:2}.bzb2{flex:1}}'+
'@media(max-width:720px){.bzm{padding:11px!important}.bzm .st{grid-template-columns:1fr 1fr}.bzm .ar{grid-column:1/3;grid-row:1;min-height:210px}.bzm .bd{gap:9px}.bzm .c{min-width:56px}.bzm .c .bzf,.bzm .c .e{width:58px!important;height:58px!important}.bzm .hl{font-size:20px}.bzm .pc .sc{font-size:34px}}';
var rp=null,tm={};
function ready(){
  if(typeof window.cdRow!=='function'||typeof window.cdRender!=='function'||typeof cdSeats==='undefined'||typeof CDL==='undefined')return setTimeout(ready,500);
  var st=document.createElement('style');st.id='bzdst';st.textContent=CSS;document.head.appendChild(st);
  var oRow=window.cdRow,oRen=window.cdRender,oClose=window.cdClose;
  function pic(x){return (PIC[x.n]?ic(Object.assign({},find(x.n),{img:PIC[x.n]}),64):tile(x.n)).replace('object-fit:cover','object-fit:contain')}
  function row(d){
    var S3=cdSeats(d),N=cdNeed(d),open=d.st==='open',done=d.st==='done',mine=S3.some(function(s){return s.u===UID}),id=esc(String(d.id));
    var left=done?cdDur(d)+3500-(Date.now()-d.t):0,roll=done&&(left>0||(CDST&&CDST.id===d.id&&rp!==d.id));
    if(roll&&!tm[d.id]){tm[d.id]=1;setTimeout(function(){delete tm[d.id];try{cdDraw()}catch(e){}},Math.max(1500,left)+100)}
    var av=function(s){if(!s)return '<span class="a e">?</span>';
      var a=String(s.a||''),bot=String(s.u||'').indexOf('bot')===0,k=done&&!roll?(s.u===d.w?' w':' l'):'';
      return '<span class="a'+k+'">'+(bot?'<span class="pav" style="width:46px;height:46px">B</span>':'<span style="cursor:pointer" title="View profile" data-pu="'+esc(String(s.u||''))+'" onpointerdown="event.stopPropagation();event.preventDefault();pcOpen(this.dataset.pu,-1)">'+pavH(a.indexOf('rbx:')===0?a.slice(4):'',s.n,46)+'</span>')+'<em>'+s.c.map(function(c){return die(c,15)}).join('')+'</em></span>'};
    var ps=[],i;for(i=0;i<N;i++)ps.push(av(S3[i]));
    var all=[];S3.forEach(function(s){all=all.concat(s.p||[])});all.sort(function(a,b){return b.v-a.v});
    var g=S3.reduce(function(a,s){return a+(s.g||0)},0),cnt=all.reduce(function(a,x){return a+x.q},0),sh=all.slice(0,5),sc=sh.reduce(function(a,x){return a+x.q},0);
    var it=(g>0?'<u>'+gem(26)+'</u>':'')+sh.map(function(x,i){var more=i===sh.length-1&&cnt>sc,q=x.q>1;return '<u title="'+esc(x.n)+'">'+pic(x)+(more?'<i>+'+(cnt-sc+x.q)+'</i>':q?'<i style="inset:auto 0 0 auto;padding:1px 5px;font-size:11px;border-radius:6px 0 0 0">x'+x.q+'</i>':'')+'</u>'}).join('');
    var mid,b='<button class="bzb2" onclick="cdView(\''+id+'\')">View</button>',sub;
    if(open){mid='<div class="q">'+(d.hc||[]).map(function(c){return die(c,28)}).join('')+'</div><small style="color:#46d58f">'+(mine?'Your game, waiting':'Waiting for player')+' '+S3.length+'/'+N+'</small>';
      if(!mine)b='<button class="bzb2 j" onclick="cdJoin(\''+id+'\')">Join</button>'+b;sub='Bet '+fmt(d.hv*.95)+' - '+fmt(d.hv*1.05)}
    else if(roll){mid='<b style="color:#ffd257;font:400 16px '+F+'">Rolling...</b><small>'+cdML(d)+'</small>'}
    else if(done){var L=d.rounds[d.rounds.length-1],w=cdScore(d.rounds,S3.map(function(s){return s.c}),cdFT(d)).w.join(' - ');mid='<div class="q">'+L.map(function(c){return die(c,28)}).join('')+'</div><small>'+w+' &middot; '+cdML(d)+'</small>';sub='<span style="color:#46d58f">'+esc(cdWin(d))+' won</span>'}
    else{mid='<small>Cancelled</small>';b=''}
    return '<div data-k="'+id+'" class="bzr'+(open?' op':'')+'"><div class="vs">'+ps.join('VS')+'</div><div class="bzi">'+it+'</div><div class="v"><b>'+fmt(cdPot(d))+'</b><small>'+(sub||'')+'</small></div><div class="m">'+mid+'</div><div class="b">'+b+'</div></div>';
  }
  function render(d){
    var e=document.getElementById('cdv'),S3=cdSeats(d),N=cdNeed(d),T=S3.map(function(s){return s.c}),id=esc(String(d.id));
    var an=CDST&&CDST.id===d.id,done=d.st==='done',fin=done&&(!an||!CDA),open=d.st==='open',FT=cdFT(d);
    var cur=an&&!fin?CDST.dice:done?d.rounds[d.rounds.length-1]:[],shown=an&&!fin?(CDST.h||0):done?d.rounds.length:0,rn=an&&!fin?(CDST.r||1):shown;
    var rs=done||an?(d.rounds||[]).slice(0,shown):[],sc=cdScore(rs,T,FT),rd=1;
    var info=rs.map(function(x){var c=T.map(function(t){return cdCnt(x,t)}),mx=Math.max.apply(null,c),w=[];c.forEach(function(v,j){if(v===mx)w.push(j)});var o={c:c,w:w.length>1?-1:w[0],r:rd};if(o.w>=0)rd++;return o});
    var set=shown>0&&shown===rn,last=set?info[info.length-1]:null,hl,sub='',cl='';
    if(open){hl='Waiting for player';sub=S3.length+' of '+N+' joined'}
    else if(d.st==='cancel')hl='Cancelled';
    else if(fin){hl=esc(cdWin(d))+' wins the game';cl=' w'}
    else if(last){hl=last.w<0?'Tie, rolling again':esc(S3[last.w].n||'?')+' wins round '+last.r;cl=last.w<0?'':' w'}
    else hl='Round '+rd;
    if(last&&!open)sub=last.c.join(' - ')+' matching dice';else if(!open&&done)sub='Rolling...';
    var nx=cur.indexOf?[0,1,2,3].filter(function(i){return !cur[i]})[0]:-1;
    var board=open||d.st==='cancel'?'':'<div class="bd">'+[0,1,2,3].map(function(i){var c=cur[i];if(!c)return '<div class="c"><span class="e'+(i===nx?' go':'')+'"></span>&nbsp;</div>';
      var k=last?(last.w>=0&&T[last.w].indexOf(c)>=0?' h':' n'):'';return '<div class="c'+k+'">'+die(c,70)+c+'</div>'}).join('')+'</div>';
    var bt='';
    if(open&&d.u===UID)bt='<button class="bzb2" style="flex:none" onpointerdown="event.stopPropagation();cdCancel(\''+id+'\')">Cancel game</button>';
    else if(open&&!S3.some(function(s){return s.u===UID}))bt='<button class="bzb2 j" style="flex:none;padding:14px 34px;font-size:18px" onclick="cdJoin(\''+id+'\')">Join game</button>';
    else if(fin)bt='<button class="bzb2" style="flex:none" onclick="cdView(\''+id+'\')">Watch again</button>';
    else if(an&&rp===d.id)bt='<button class="bzb2" style="flex:none" onclick="__bzSkip()">Skip to result</button>';
    var card=function(s,i){if(!s)return '<div class="pc"><div class="em">?</div><div class="nm" style="color:#6d82b5">Open seat</div></div>';
      return '<div class="pc'+(fin?(s.u===d.w?' w':' l'):last&&last.w===i?' w':'')+'">'+avc(s.n,false,String(s.u||'').indexOf('bot')===0,s.a,s.u)+'<div class="nm">'+esc(s.n||'?')+'</div><div class="pk">'+s.c.map(function(c){return die(c,34)}).join('')+'</div>'+(open?'':'<div class="sc">'+sc.w[i]+'</div>')+'</div>'};
    var ar='<div class="ar"><div><div class="hl'+cl+'">'+hl+'</div><div style="color:#b9c8ee;margin-top:5px">'+sub+'</div></div>'+board+bt+'</div>';
    var hs=info.length?'<div data-k="hs" class="hs">'+info.map(function(o,i){return '<div>R'+o.r+' '+rs[i].map(function(c){return die(c,22)}).join('')+'<b'+(o.w<0?'':' style="color:#ffd257"')+'>'+(o.w<0?'Tie ':'')+o.c.join(' - ')+'</b></div>'}).join('')+'</div>':'';
    var wg='<div data-k="wg" class="wg">'+S3.map(function(s){return '<div><div class="t"><span>'+esc(s.n||'?')+'</span><span>'+gem(14)+' '+fmt(s.v)+'</span></div>'+(s.g>0?'<div class="wp">'+gem(28)+'<span>Gems</span>'+fmt(s.g)+'</div>':'')+(s.p||[]).map(function(x){return '<div class="wp">'+pic(x).replace(/width:64px;height:64px/,'width:36px;height:36px')+'<span>'+(x.q>1?x.q+'x ':'')+esc(x.n)+'</span>'+fmt(x.v*x.q)+'</div>'}).join('')+'</div>'}).join('')+'</div>';
    e.className='panel bzm';e.style.width='min(940px,100%)';
    var y=e.scrollTop;
    var H='<div class="tp"><button class="bzb2" style="flex:none" onclick="cdClose()">Back</button><div><b>'+fmt(cdPot(d))+'</b>'+(N===3?'1v1v1':'1v1')+', first to '+FT+'</div><span style="width:74px"></span></div>'+(N===2?'<div class="st">'+card(S3[0],0)+ar+card(S3[1],1)+'</div>':'<div class="s3">'+[0,1,2].map(function(i){return card(S3[i],i)}).join('')+'</div>'+ar)+hs+wg+(fin?gfoot(d,'cd'):'');
    var vk=e.firstElementChild&&e.firstElementChild.className==='tp'&&e.getAttribute('data-g')===String(d.id);if(vk){try{bzPut(e,H)}catch(x){e.innerHTML=H}}else e.innerHTML=H;e.setAttribute('data-g',String(d.id));
    e.scrollTop=y;
  }
  window.cdRow=function(d){try{return row(d)}catch(x){return oRow(d)}};
  window.cdRender=function(){
    try{if(CDM&&CDM.mode==='view'){var d=CDL.find(function(x){return x.id===CDM.id});if(d&&document.getElementById('cdv')){render(d);return}}}catch(x){}
    return oRen.apply(this,arguments)};
  window.cdView=function(id){
    var d=CDL.find(function(x){return x.id===id}),live=d&&d.st==='done'&&Date.now()-d.t<cdDur(d)+3500;
    rp=d&&d.st==='done'&&!live?id:null;CDST=null;CDA=false;cdOpen('view',id);
    if(d&&d.st==='done'&&(d.rounds||[]).length)cdAnim(d)};
  window.cdClose=function(){rp=null;return oClose.apply(this,arguments)};
  window.__bzSkip=function(){CDST=null;CDA=false;window.cdRender()};
  bzOwn('cdl');bzOwn('cdst');
  var oDraw=window.cdDraw;
  window.cdDraw=function(){var r=oDraw.apply(this,arguments);var s=document.getElementById('cdst');if(s)[].forEach.call(s.children,function(p){var f=p.firstChild;if(f&&f.nodeType===3)f.nodeValue=''});return r};
  try{cdDraw()}catch(e){}
}
ready();

try{var lk=document.createElement('style');lk.id='bzlk';lk.textContent='#gfc{display:none!important}#gfh{user-select:none!important;-webkit-user-select:none!important;pointer-events:none!important}';document.head.appendChild(lk);window.gfCopy=function(){};}catch(e){}
function bzSync(o,n){var a=o.attributes,b=n.attributes,i,x;for(i=a.length-1;i>=0;i--)if(!n.hasAttribute(a[i].name))o.removeAttribute(a[i].name);for(i=0;i<b.length;i++){x=b[i];if(o.getAttribute(x.name)!==x.value)o.setAttribute(x.name,x.value)}bzKids(o,n)}
function bzKids(o,n){var L=[].slice.call(n.childNodes),i,c,q,k,j;for(i=0;i<L.length;i++){c=L[i];q=o.childNodes[i]||null;k=c.nodeType===1&&c.getAttribute('data-k');if(k&&!(q&&q.nodeType===1&&q.getAttribute('data-k')===k)){var f=null;for(j=i+1;j<o.childNodes.length;j++){var z=o.childNodes[j];if(z.nodeType===1&&z.getAttribute('data-k')===k){f=z;break}}o.insertBefore(f||document.importNode(c,true),q);if(f)bzSync(f,c);continue}
if(!q){o.appendChild(document.importNode(c,true));continue}
if(q.nodeType!==c.nodeType||q.nodeName!==c.nodeName){o.replaceChild(document.importNode(c,true),q);continue}
if(c.nodeType===1)bzSync(q,c);else if(q.nodeValue!==c.nodeValue)q.nodeValue=c.nodeValue}
while(o.childNodes.length>L.length)o.removeChild(o.lastChild)}
function bzPut(e,h){var t=document.createElement('template');t.innerHTML=h;bzTag(t.content);bzKids(e,t.content)}
function bzOwn(id){var e=document.getElementById(id);if(!e||e.__bzo)return;e.__bzo=1;var d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(e,'innerHTML',{configurable:true,get:function(){return d.get.call(this)},set:function(h){try{bzPut(this,h)}catch(x){d.set.call(this,h)}}})}
function bzTag(root){try{var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,L=[];while(n=w.nextNode())L.push(n);L.forEach(function(t){var v=t.nodeValue;if(v&&v.indexOf('#')>-1&&/\S#[0-9A-Za-z]{1,6}\b/.test(v)){var r=v.replace(/(\S)#[0-9A-Za-z]{1,6}\b/g,'$1');if(r!==v)t.nodeValue=r}})}catch(e){}}
setInterval(function(){['cdm','cdv','cdl','cdst','cfl','cfv','cfr'].forEach(function(i){var e=document.getElementById(i);if(e)bzTag(e)});window.gfCopy=function(){}},300);
})();
;(function(){
if(window.__BZC)return;window.__BZC=1;
var t0=setInterval(function(){if(typeof cfDraw==='function'&&typeof cfShow==='function'&&typeof ic==='function'&&typeof chip==='function'&&typeof pavH==='function'){clearInterval(t0);go()}},300);
function go(){
var st=document.createElement('style');st.id='bzcfs';
st.textContent='.bzcr{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#131d3d;border:1px solid #28386b;border-radius:14px;padding:12px 14px;margin:0 0 8px}.bzch{display:flex;align-items:center;gap:10px;min-width:150px}.bzch b{display:block;font-size:14px;color:#eaf1ff}.bzch small{display:block;color:#8fa3d6;font-size:11px}.bzci{flex:1;min-width:140px;display:flex;flex-wrap:wrap;gap:6px}.bzf{position:relative;display:inline-flex;align-items:center;background:#0b1226;border:1px solid #28386b;border-radius:10px;padding:2px;font-size:12px;color:#eaf1ff}.bzf i{position:absolute;right:-3px;bottom:-3px;font-style:normal;font-size:10px;background:#2f7df6;color:#fff;border-radius:6px;padding:0 4px}.bzf b{padding:0 8px;font-weight:700}.bzcp{text-align:right;min-width:90px}.bzcp b{font-family:"Lilita One",sans-serif;font-size:20px;font-weight:400;color:#eaf1ff}.bzcp small{display:block;color:#8fa3d6;font-size:11px}.bzcb{display:flex;gap:6px;flex-wrap:wrap}.bzcb button{border:0;border-radius:10px;padding:8px 14px;font-weight:700;font-size:13px;cursor:pointer;background:#22315f;color:#eaf1ff}.bzcb button.p{background:#2f7df6;color:#fff}#cfv .cdwr .cdwi{width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center}';
document.head.appendChild(st);
function nohe(s){return String(s==null?'':s)}
function row(d){
 var mine=d.u==UID,g=d.g==null?d.b:d.g,pe=Object.entries(d.p||{}),oth=d.s=='H'?'Tails':'Heads';
 var a=nohe(d.ha),items=(g>0?'<span class="bzf" title="Gems"><b>\uD83D\uDC8E '+fmt(g)+'</b></span>':'')+pe.map(function(z){var n=z[0],x=z[1];return '<span class="bzf" title="'+esc(n)+'">'+ic(find(n),34)+(x.q>1?'<i>x'+x.q+'</i>':'')+'</span>'}).join('');
 var btn='<button onclick="cfView(\''+d.id+'\')">View</button>';
 if(!mine){btn+=d.p?'<button class="p" onclick="cfJoinUi(\''+d.id+'\',1)">\u26A1 Auto join ('+oth+')</button><button onclick="cfJoinUi(\''+d.id+'\')">Pick items</button>':'<button class="p" onclick="cfJoin(\''+d.id+'\')">Join ('+oth+')</button><button onclick="cfJoinUi(\''+d.id+'\',1)">\u26A1 Auto</button><button onclick="cfJoinUi(\''+d.id+'\')">With pets</button>'}
 return '<div class="bzcr"><div class="bzch">'+pavH(a.indexOf('rbx:')===0?a.slice(4):'',d.n,46)+'<div><b>'+esc(d.n)+'</b><small>vs open seat</small></div>'+chip(d.s,30)+'</div><div class="bzci">'+items+'</div><div class="bzcp"><b>\uD83D\uDC8E '+fmt(d.b)+'</b><small>join with '+fmt(d.b)+' - '+fmt(Math.floor(d.b*1.1))+(d.lk&&d.lk.length?' \u00B7 \uD83D\uDD12 '+esc(lkTxt(d.lk)):'')+'</small></div><div class="bzcb">'+btn+'</div></div>'}
function list(){var el=document.getElementById('cfl');if(!el)return;var now=Date.now(),op=FL.filter(function(d){return d.st=='open'&&now-d.t<12e4}).sort(function(a,b){return b.t-a.t});if(!op.length)return;el.innerHTML=op.map(row).join('')}
var oD=window.cfDraw;window.cfDraw=function(){var r=oD.apply(this,arguments);try{list()}catch(e){}return r};
function view(){var e=document.getElementById('cfv');if(!e)return;e.querySelectorAll('.cdwr').forEach(function(r){var i=r.querySelector('.cdwi'),n=r.querySelector('.cdwn');if(!i||!n||i.getAttribute('data-bz'))return;var m=/^(.*) x(\d+)$/.exec(n.textContent);if(m){i.setAttribute('data-bz','1');i.innerHTML=ic(find(m[1]),30)}})}
var oS=window.cfShow;window.cfShow=function(){var r=oS.apply(this,arguments);try{view()}catch(e){}return r};
try{cfDraw();cfShow()}catch(e){}
}
})();

;(function(){
if(window.__BZV)return;window.__BZV=1;
var tries=0,M=null,PR=null;
var tm=setInterval(function(){var ok=false;try{ok=typeof LIB!=='undefined'&&typeof RAPV!=='undefined'&&typeof P!=='undefined'&&typeof find==='function'}catch(e){}if(ok){clearInterval(tm);go()}else if(++tries>240)clearInterval(tm)},300);
function go(){fetch('/rap.json?v=1').then(function(r){return r.json()}).then(function(m){M=m;try{Object.keys(M).forEach(function(k){var v=M[k];if(!(v>0))return;var x=/^(Golden|Rainbow) Shiny (.+)$/.exec(k);if(x)M['Shiny '+x[1]+' '+x[2]]=v});PR={};Object.keys(M).forEach(function(k){if(M[k]>0)Object.defineProperty(PR,k,{value:{n:k,e:'\uD83D\uDC3E',v:M[k],img:''},writable:true,configurable:true,enumerable:false})})}catch(e){}try{for(var k in M){if(M[k]>0)RAPV[k]=M[k]}}catch(e){}sweep(true);setInterval(function(){sweep(false)},4000)}).catch(function(){})}
function fix(a){var c=0;try{a.forEach(function(p){if(p&&p.n){var v=M[p.n];if(v>0&&p.v!==v){p.v=v;c++}}})}catch(e){}return c}
function cu(){try{if(PR&&typeof S!=='undefined'&&S){if(!S.cu)S.cu={};if(Object.getPrototypeOf(S.cu)!==PR)Object.setPrototypeOf(S.cu,PR)}}catch(e){}try{if(M&&typeof LD!=='undefined'&&LD&&LD!==LDf){LDf=LD;fix(Object.values(LD))}}catch(e){}}var LDf=null;window.__bzcu=cu;
function sweep(first){if(!M)return;var c=0;cu();try{c+=fix(LIB);c+=fix(P);c+=fix(Object.values(S.cu||{}))}catch(e){}if(c>0)window.__bzvv=(window.__bzvv||0)+1;if(c>0||first){try{if(typeof redraw==='function')redraw()}catch(e){}try{var pl=document.getElementById('p-lib');if(pl&&!pl.classList.contains('hide')&&typeof drawLib==='function')drawLib()}catch(e){}}}
})();

;(function(){
if(window.__BZP)return;window.__BZP=1;
var tries=0;
var tm=setInterval(function(){var ok=false;try{ok=typeof redraw==='function'&&typeof drawPool==='function'&&typeof drawInv==='function'&&typeof drawVals==='function'&&typeof drawAdm==='function'&&typeof tab==='function'&&typeof pool==='function'}catch(e){}if(ok){clearInterval(tm);go()}else if(++tries>240)clearInterval(tm)},300);
function vis(id){var e=document.getElementById(id);return !!(e&&!e.classList.contains('hide'))}
function go(){
 var pend={};window.__bzvv=window.__bzvv||0;window.__bzo={};
 function pHash(){var h=0;P.forEach(function(p){h+=p.v||0});return P.length+':'+h}
 function invBase(){var a=[];try{for(var n in S.inv){var c=S.inv[n];if(c>0)a.push(n+':'+c)}return a.join('|')+'#'+window.__bzvv+'#'+LIB.length+'#'+pHash()}catch(e){return 'x'+Math.random()}}
 function poolBase(){try{var q=($('q')||{}).value||'';var p=P.map(function(x){return x.id+':'+x.v+':'+x.stock}).join(',');var lc=0;for(var k in LOST)lc+=LOST[k]||0;return q+'#'+HG+'#'+JSON.stringify(TK)+'#'+lc+'#'+Object.keys(LOST).length+'#'+window.__bzvv+'#'+p}catch(e){return 'x'+Math.random()}}
 var oI=window.drawInv;window.__bzo.drawInv=oI;var iB=null,iE=null,iS=new Map();
 window.drawInv=function(){if(window.__bzcu)window.__bzcu();var b=invBase(),e=document.getElementById('inv');
  if(b===iB&&e&&e===iE&&e.childNodes.length){
   var names=new Set(),k;iS.forEach(function(v,k){names.add(k)});selPets.forEach(function(v,k){names.add(k)});
   var tiles=null;
   names.forEach(function(n){if((iS.get(n)||0)===(selPets.get(n)||0))return;if(!tiles)tiles=[].slice.call(e.querySelectorAll('.it[data-n]'));var t=null;for(var i=0;i<tiles.length;i++){if(tiles[i].dataset.n===n){t=tiles[i];break}}if(!t)return;var p=find(n),c=S.inv[n]||0;t.classList.toggle('sel',selPets.has(n));var sm=t.querySelector('small');if(sm)sm.textContent=(selPets.get(n)?'in '+selPets.get(n)+'/':'x')+c+' \u00B7 '+fmt(p.v)});
   iS=new Map(selPets);return}
  var r=oI.apply(this,arguments);iB=invBase();iE=document.getElementById('inv');iS=new Map(selPets);return r};
 var oP=window.drawPool;window.__bzo.drawPool=oP;var pB=null,pE=null,pT=new Map();
 window.drawPool=function(){if(!vis('p-up')){pend.drawPool=1;return}delete pend.drawPool;if(window.__bzcu)window.__bzcu();var b=poolBase(),e=document.getElementById('pool');
  if(b===pB&&e&&e===pE&&e.childNodes.length){
   tgts.forEach(function(q,i){var p=pool().find(function(x){return x.id==i});if(!p&&!pool().length)return;if(!p||rem(p)<=0)tgts.delete(i);else if(q>rem(p))tgts.set(i,rem(p))});
   var ids=new Set();pT.forEach(function(v,k){ids.add(k)});tgts.forEach(function(v,k){ids.add(k)});
   var tiles=null;
   ids.forEach(function(id){if((pT.get(id)||0)===(tgts.get(id)||0))return;if(!tiles)tiles=[].slice.call(e.children);var t=null;for(var i=0;i<tiles.length;i++){if(tiles[i].dataset&&tiles[i].dataset.i===id){t=tiles[i];break}}if(!t)return;var p=pool().find(function(x){return x.id==id});if(!p)return;var on=tgts.has(id);t.classList.toggle('sel',on);var ck=t.querySelector('.ck');if(on&&!ck)t.insertAdjacentHTML('afterbegin','<span class="ck">\u2713</span>');else if(!on&&ck)ck.remove();var sm=t.querySelector('small');if(sm)sm.textContent=fmt(p.v)+(rem(p)>1?' \u00B7 x'+rem(p):'')+(tgts.get(id)?' \u00B7 picked '+tgts.get(id):'')});
   var g=e.firstElementChild;if(g)g.classList.toggle('sel',gt()>0);
   var pc=document.getElementById('pc');if(pc)pc.textContent=live().length+' AVAILABLE \u00B7 '+tgts.size+' AIMED FOR';
   pT=new Map(tgts);return}
  var r=oP.apply(this,arguments);pB=poolBase();pE=document.getElementById('pool');pT=new Map(tgts);return r};
 function hid(name,sec){var o=window[name];window.__bzo[name]=o;window[name]=function(){if(!vis(sec)){pend[name]=1;return}delete pend[name];return o.apply(this,arguments)}}
 hid('drawVals','p-val');hid('drawAdm','p-adm');hid('drawPl','p-adm');(function(){var o=window.drawPl,t=null,last=0;window.drawPl=function(){if(!vis('p-adm')){pend.drawPl=1;return}var n=Date.now();if(n-last>2500){last=n;delete pend.drawPl;return o.apply(this,arguments)}pend.drawPl=1;if(!t)t=setTimeout(function(){t=null;if(vis('p-adm')){last=Date.now();delete pend.drawPl;try{o()}catch(e){}}},2600)}})();
 var oT=window.tab;window.tab=function(){var r=oT.apply(this,arguments);setTimeout(function(){['drawPool','drawVals','drawAdm','drawPl'].forEach(function(n){if(pend[n]){try{window[n]()}catch(e){}}})},60);return r};
 var oR=window.redraw,lastR=0,tmR=null;
 window.redraw=function(){if(window.__bzcu)window.__bzcu();var now=Date.now();if(now-lastR>700){lastR=now;return oR.apply(this,arguments)}if(!tmR){tmR=setTimeout(function(){tmR=null;lastR=Date.now();try{oR()}catch(e){}},700)}};
}
})();
;(function(){
if(window.__BZT)return;window.__BZT=1;
var n=0,tm=setInterval(function(){var ok=false;try{ok=typeof gfoot==='function'&&typeof txSync==='function'&&typeof TXD!=='undefined'&&typeof drawOv==='function'}catch(e){}if(ok){clearInterval(tm);go()}else if(++n>240)clearInterval(tm)},300);
function fold(L){return L.map(function(d){return d.tot>0&&!d.__f?Object.assign({},d,{amt:(d.amt||0)+d.tot,__f:1}):d})}
function show(){TXD=fold(TXD);var t=TXD.reduce(function(a,d){return a+(d.amt||0)},0),a=document.getElementById('atax');if(a)a.textContent=fmt(t)+' gems';try{if(tb==='adm'&&ADT==='ov')drawOv()}catch(e){}}
function go(){
 var oF=window.gfoot;window.gfoot=function(d,t){var h=oF.apply(this,arguments);if(h&&d&&typeof d.fee==='number')h=h.replace(/(#f5b82e">)[^<]*(<\/b>)/,function(m,a,b){return a+fmt(d.fee)+b});return h};
 var oT=window.txSync;window.txSync=function(){var r=oT.apply(this,arguments);try{show()}catch(e){}return r};
 try{show()}catch(e){}
}
})();
;(function(){
if(window.__BZM)return;window.__BZM=1;
function hook(){if(typeof window.sendC!=='function')return setTimeout(hook,500);var o=window.sendC;
window.sendC=function(){var el=document.getElementById('ci'),v=el&&el.value.trim(),m=v&&/^\/(mute|unmute|ban|unban)(?:\s+@?(\S+))?(?:\s+(\d+))?\s*$/i.exec(v);
if(!m||typeof OWN==='undefined'||!OWN)return o.apply(this,arguments);
el.value='';var act=m[1].toLowerCase();if(!m[2]){say('Use /'+act+' name'+(act==='mute'?' minutes':''));return}
fetch(window.__SB.url+'/mod',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+(localStorage.getItem('bu_tok')||'')},body:JSON.stringify({act:act,name:m[2],mins:+m[3]||0})}).then(function(r){return r.json()}).then(function(j){say(j&&j.ok?({mute:'Muted ',unmute:'Unmuted ',ban:'Banned ',unban:'Unbanned '})[act]+j.name+(act==='mute'?' for '+j.mins+' min':''):(j&&j.error)||'Failed')}).catch(function(){say('Could not reach the server')})}}
setTimeout(hook,1500);
})();
