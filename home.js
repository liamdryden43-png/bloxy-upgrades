(function(){
if(window.__BLUH)return;window.__BLUH=1;
var D=document;
function hue(txt){
  return txt.replace(/#([0-9a-f]{6})\b|rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/gi,function(all,hx,r,g,b,a){
    if(hx){r=parseInt(hx.slice(0,2),16);g=parseInt(hx.slice(2,4),16);b=parseInt(hx.slice(4),16)}
    r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2,s=d?d/(1-Math.abs(2*l-1)):0,h=0;
    if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}
    if(!d||(h>40&&h<325))return all;
    if(l<.3){l=l*1.3;s=Math.min(s,.52)}else{l=Math.max(l,.5);s=Math.max(s,.75)}
    return 'hsla('+(l<.3?224:216)+','+Math.round(s*100)+'%,'+(l*100).toFixed(1)+'%,'+(a===undefined?1:a)+')';
  });
}
var made=false;
function theme(){
  if(!made){
    var rs=D.getElementById('redth');if(!rs)return;
    made=true;
    var css=hue(rs.textContent).replace(/body\.red/g,'body.blu');
    css+='body.blu{--bg:#0b1226;--panel:#131d3d;--line:#28386b;--text:#eaf1ff;--mut:#9fb3dd;--acc:#2f7df6;--win:#46d58f;--lose:#ff6b6b;--deep:#080e1f;--amber:#6db2ff}'+
    'body.blu{background:radial-gradient(1100px 560px at 88% -8%,rgba(59,130,246,.22),transparent 60%),radial-gradient(900px 520px at -8% 108%,rgba(91,71,220,.2),transparent 60%),var(--bg) fixed}'+
    'body.blu .logo span{color:#5aa5ff;text-shadow:none}'+
    '#aut,.snm,#nav .nvsn{display:none!important}';
    var st=D.createElement('style');st.id='bluth';st.textContent=css;D.head.appendChild(st);
  }
  var c=D.body.classList;
  if(c.contains('red'))c.remove('red');
  if(c.contains('ps99'))c.remove('ps99');
  if(!c.contains('blu'))c.add('blu');
}
try{localStorage.setItem('pu_th','x')}catch(e){}
try{if(typeof PT!=='undefined'){PT='x';AUT=true}}catch(e){}
theme();
new MutationObserver(theme).observe(D.body,{attributes:true,attributeFilter:['class']});

var F="'Lilita One',Fredoka,sans-serif";
var lk=D.createElement('link');lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Lilita+One&display=swap';D.head.appendChild(lk);
var CSS=
'#p-home .hban,#p-home .hero.hpick,#p-home .gcs{display:none!important}'+
'#bzh{margin-bottom:16px}'+
'#bzh .bzd{font-family:'+F+';font-weight:400;letter-spacing:.5px}'+
'#bzh .bzb{position:relative;overflow:hidden;border-radius:22px;height:290px;margin-bottom:20px;background:radial-gradient(circle at 78% 55%,#3f7dff 0,#1f3f9c 36%,#142252 74%);box-shadow:0 14px 34px rgba(0,0,0,.35)}'+
'#bzh .bzt{position:absolute;left:40px;top:54px;z-index:2;color:#eaf1ff}'+
'#bzh .bzt small{display:block;font-size:19px;color:#a9c8ff}'+
'#bzh .bzt h1{margin:0;font-size:52px;line-height:1.02;color:#fff}'+
'#bzh .bzt p{margin:8px 0 0;font-size:16px;color:#c3d4f8}'+
'#bzh .bzp{margin-top:18px;border:0;cursor:pointer;font-size:19px;color:#4a2c00;background:linear-gradient(#ffd95e,#f5a915);border-radius:12px;padding:12px 28px;box-shadow:0 5px 0 #b36f00;transition:transform .12s}'+
'#bzh .bzp:hover{transform:translateY(-2px)}#bzh .bzp:active{transform:translateY(3px);box-shadow:0 2px 0 #b36f00}'+
'#bzh .bza{position:absolute;right:4%;bottom:0;height:290px;width:370px;max-width:52%}'+
'#bzh .bzs{position:absolute;top:0;left:0;width:100%;height:18px;z-index:3;pointer-events:none}'+
'#bzh h2{margin:0 0 12px;font-size:25px;color:#fff}'+
'#bzh .bzg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}'+
'#bzh .bzc{position:relative;overflow:hidden;height:270px;padding:0;margin:0;cursor:pointer;border-radius:18px;border:2px solid var(--k);background:radial-gradient(circle at 50% 38%,var(--g) 0,#131d3d 74%);color:#eaf1ff;transition:transform .16s,box-shadow .16s}'+
'#bzh .bzc:hover,#bzh .bzc:focus-visible{transform:translateY(-6px);box-shadow:0 14px 30px rgba(0,0,0,.45),0 0 22px var(--g)}'+
'#bzh .bzc svg.i{position:absolute;left:4%;top:20px;width:92%;height:168px;transition:transform .2s}'+
'#bzh .bzc:hover svg.i{transform:scale(1.06)}'+
'#bzh .bzc b{position:absolute;left:4px;right:4px;bottom:39px;font-size:24px;line-height:1.1;color:#fff}'+
'#bzh .bzc span{position:absolute;left:4px;right:4px;bottom:18px;font-size:13px;color:#b3c5ec}'+
'@media(max-width:1500px){#bzh .bzc b{font-size:20px}}'+
'@media(max-width:1300px){#bzh .bzg{grid-template-columns:repeat(3,minmax(0,1fr))}#bzh .bzc b{font-size:24px}}'+
'@media(max-width:620px){#bzh .bzg{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#bzh .bzc{height:214px}#bzh .bzc svg.i{height:128px;top:16px}#bzh .bzc b{font-size:20px;bottom:33px}#bzh .bzc span{font-size:12px;bottom:14px}#bzh .bzb{height:236px}#bzh .bzt{left:20px;top:40px}#bzh .bzt h1{font-size:36px}#bzh .bzt small{font-size:15px}#bzh .bzt p{font-size:14px;max-width:150px}#bzh .bzp{font-size:16px;padding:10px 20px;margin-top:14px}#bzh .bza{height:206px;right:-8%;max-width:60%}}';
var DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
'<linearGradient id="bzgo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#f09a12"/></linearGradient>'+
'<linearGradient id="bzgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e08a0c"/><stop offset="1" stop-color="#a85a05"/></linearGradient>'+
'<linearGradient id="bzor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc04a"/><stop offset="1" stop-color="#f26a12"/></linearGradient>'+
'<symbol id="bzdie" viewBox="-4 -4 108 112"><path d="M50 5L95 28L95 77L50 100L5 77L5 28Z" stroke="currentColor" stroke-width="7" stroke-linejoin="round" fill="currentColor"/><path d="M50 4L95 28L50 51L5 28Z" fill="#fff" opacity=".34"/><path d="M95 28L50 51L50 101L95 77Z" fill="#000" opacity=".26"/><g fill="#fff"><ellipse cx="50" cy="28" rx="9" ry="5"/><ellipse cx="18" cy="48" rx="4.5" ry="6.5"/><ellipse cx="37" cy="58" rx="4.5" ry="6.5"/><ellipse cx="18" cy="69" rx="4.5" ry="6.5"/><ellipse cx="37" cy="80" rx="4.5" ry="6.5"/><ellipse cx="84" cy="48" rx="4.5" ry="6.5"/><ellipse cx="72" cy="66" rx="4.5" ry="6.5"/><ellipse cx="60" cy="83" rx="4.5" ry="6.5"/></g></symbol>'+
'<symbol id="bzgem" viewBox="0 0 100 90"><path d="M24 5H76L97 32L50 87L3 32Z" fill="#2a9df4"/><path d="M24 5L32 32H3Z" fill="#9be4ff"/><path d="M24 5H76L68 32H32Z" fill="#d6f6ff"/><path d="M76 5L97 32H68Z" fill="#5cc4fb"/><path d="M3 32H32L50 87Z" fill="#54c0fa"/><path d="M68 32H97L50 87Z" fill="#1670cf"/><path d="M34 10H50L46 16H31Z" fill="#fff"/></symbol>'+
'<symbol id="bzsn" viewBox="0 0 200 16" preserveAspectRatio="none"><path d="M0 0H200V7Q194 14 187 7Q180 4 174 9Q168 16 161 7Q152 4 144 8Q137 13 130 7Q121 4 113 10Q106 16 99 7Q90 4 82 8Q75 14 68 7Q59 4 51 9Q44 15 37 7Q28 4 20 8Q12 14 0 7Z" fill="#f4f9ff"/></symbol>'+
'<pattern id="bzsp" width="230" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H230V8Q222 15 214 8Q206 4 199 10Q192 18 184 8Q174 4 165 9Q157 15 149 8Q139 4 130 11Q122 18 114 8Q104 4 95 9Q87 16 79 8Q69 4 60 10Q52 17 44 8Q33 4 24 9Q14 15 0 8Z" fill="#f4f9ff"/></pattern>'+
'</defs></svg>';
function use(id,x,y,w,h,c){return '<use href="#'+id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(c?' color="'+c+'"':'')+'/>'}
var SH='<ellipse cx="80" cy="126" rx="50" ry="6" fill="#0a1026" opacity=".6"/>';
function seg(){var c=['#ff4d5e','#ffb52e','#2fce79','#3b9bff','#9a5cff','#ff5fae'];return c.map(function(x,i){return '<circle cx="80" cy="68" r="22" stroke="'+x+'" stroke-dasharray="23.04 115.2" stroke-dashoffset="'+(-23.04*i)+'"/>'}).join('')}
var ART={
gwl:'<circle cx="80" cy="72" r="52" fill="url(#bzgd)"/><circle cx="80" cy="68" r="52" fill="url(#bzgo)"/><g transform="rotate(-90 80 68)" fill="none" stroke-width="44">'+seg()+'</g><path d="M36 58A46 46 0 0 1 124 58Q80 40 36 58Z" fill="#fff" opacity=".22"/><circle cx="80" cy="68" r="17" fill="#17234a" stroke="url(#bzgo)" stroke-width="4"/>'+use('bzgem',69,58,22,20)+'<path d="M69 8H91L80 30Z" fill="#fff" stroke="#17234a" stroke-width="3" stroke-linejoin="round"/>',
up:'<circle cx="72" cy="70" r="46" fill="none" stroke="#0a1026" stroke-width="17"/><circle cx="72" cy="70" r="46" fill="none" stroke="#2a3b6e" stroke-width="12"/><circle cx="72" cy="70" r="46" fill="none" stroke="#3df09a" stroke-width="12" stroke-linecap="round" stroke-dasharray="110 289" transform="rotate(-90 72 70)"/>'+use('bzgem',44,46,56,50)+'<path d="M122 25L150 57H134V93H110V57H94Z" fill="#8a3303"/><path d="M122 20L150 52H134V88H110V52H94Z" fill="url(#bzor)" stroke="#ffe0a0" stroke-width="2" stroke-linejoin="round"/>',
coin:'<g transform="rotate(10 116 52)"><circle cx="118" cy="56" r="30" fill="#0f3f96"/><circle cx="116" cy="51" r="30" fill="#3b8bff"/><circle cx="116" cy="51" r="24" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="12.5 12.6"/><circle cx="116" cy="51" r="17" fill="#2468e8"/><text x="116" y="59" text-anchor="middle" font-family="Lilita One,Fredoka,sans-serif" font-size="23" fill="#fff">T</text></g><g transform="rotate(-10 64 76)"><circle cx="66" cy="83" r="44" fill="#7a4303"/><circle cx="63" cy="76" r="44" fill="url(#bzgo)"/><circle cx="63" cy="76" r="35" fill="none" stroke="#fff3bd" stroke-width="8" stroke-dasharray="13.7 13.8"/><circle cx="63" cy="76" r="27" fill="#e8920f"/><text x="63" y="90" text-anchor="middle" font-family="Lilita One,Fredoka,sans-serif" font-size="39" fill="#fff">H</text></g>',
cd:'<g transform="rotate(-12 44 48)">'+use('bzdie',20,22,50,52,'#ff4d5e')+'</g><g transform="rotate(14 118 50)">'+use('bzdie',88,16,60,62,'#ffae1f')+'</g>'+use('bzdie',44,46,72,74,'#22b866'),
tow:'<path d="M28 100L80 82L132 100V110L80 128L28 110Z" fill="#26367a"/><path d="M28 100L80 82L132 100L80 118Z" fill="#5570e0"/><path d="M38 80L80 65L122 80V90L80 105L38 90Z" fill="#5b2fae"/><path d="M38 80L80 65L122 80L80 95Z" fill="#a37bff"/><path d="M48 61L80 49L112 61V71L80 83L48 71Z" fill="#a85a05"/><path d="M48 61L80 49L112 61L80 73Z" fill="#ffd257"/>'+use('bzgem',56,12,48,44),
dr:'<path d="M36 58L80 74V124L36 108Z" fill="#ff5964"/><path d="M124 58L80 74V124L124 108Z" fill="#b82638"/><path d="M52 64L64 68V118L52 114Z" fill="#ffe27a"/><path d="M108 64L96 68V118L108 114Z" fill="#f0a81c"/><path d="M30 46L80 30L130 46V58L80 75L30 58Z" fill="#c92f42"/><path d="M30 46L80 30L130 46L80 63Z" fill="#ff828b"/><path d="M80 44Q50 40 52 24Q60 10 80 40Q100 10 108 24Q110 40 80 44Z" fill="url(#bzgo)" stroke="#b36f00" stroke-width="2"/>'};
var G=[['gwl','GEM WHEEL','Spin for up to 100x','#8a5cff','#5a34c4'],['up','UPGRADER','Upgrade your pets','#2fce79','#147a4c'],['coin','COIN FLIP','Heads or tails','#ffb52e','#8f5c0d'],['cd','COLOR DICE','Pick your colours','#ff5fae','#8c2660'],['tow','TOWERS','Climb to the top','#4b9bff','#1f51b5'],['dr','DAILY','Free gems every day','#ff5964','#8e2130']];
var BOX='<svg class="bza" viewBox="0 0 250 196" aria-hidden="true"><ellipse cx="140" cy="178" rx="82" ry="11" fill="#0a1538" opacity=".6"/><path d="M78 104L140 84L202 104L140 126Z" fill="#7a3f02"/>'+use('bzgem',98,34,82,76)+use('bzgem',72,68,48,44)+use('bzgem',160,66,50,46)+use('bzgem',44,28,28,26)+use('bzgem',200,24,32,30)+'<path d="M78 104L140 126V182L78 158Z" fill="url(#bzgo)"/><path d="M202 104L140 126V182L202 158Z" fill="url(#bzgd)"/><path d="M78 104L140 126L122 142L56 118Z" fill="#fff0a8"/><path d="M202 104L140 126L160 142L224 118Z" fill="#ffc53d"/><g fill="#fff"><path d="M88 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M190 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><circle cx="20" cy="70" r="2.5"/><circle cx="238" cy="80" r="2.5"/><circle cx="150" cy="22" r="2.5"/></g></svg>';
function tile(re){return [].filter.call(D.querySelectorAll('#grw button'),function(b){return re.test(b.textContent)})[0]}
function go(k){if(k==='dr'){var t=tile(/^\s*Daily/i)||D.getElementById('n-dr');if(t)t.click();return}window.tab(k)}
var recolor=function(){
var seen=new WeakSet(),RE=/#([0-9a-f]{6})\b|rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)/gi;
function cool(t,green){return t.replace(RE,function(all,hx,r,g,b,a){
  if(hx){r=parseInt(hx.slice(0,2),16);g=parseInt(hx.slice(2,4),16);b=parseInt(hx.slice(4),16)}
  r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2,s=d?d/(1-Math.abs(2*l-1)):0,h=0;
  if(d<.012)return all;
  h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360;
  var warm=h<43||h>325,o;
  if(l<.3&&(warm||(green&&h>85&&h<180)))o=[224,Math.min(Math.max(s,.4),.52),Math.min(l*1.35,.32)];
  else if(!warm)return all;
  else if(s<.5&&l<.8&&h>8&&h<43)o=[220,.4,l];
  else if(l>=.8&&h>12&&h<43)o=[220,.7,Math.max(l,.9)];
  else if(h>=12&&h<=33&&l>=.3&&l<.72)o=[216,.85,Math.max(l,.55)];
  else return all;
  return 'hsla('+o[0]+','+Math.round(o[1]*100)+'%,'+(o[2]*100).toFixed(1)+'%,'+(a===undefined?1:a)+')'})}
function walk(rs,g){for(var i=0;i<rs.length;i++){var r=rs[i];try{
  if(r.style&&r.selectorText){if(/header::after|#bzh|#gw|p-gwl/.test(r.selectorText))continue;var o=r.style.cssText,n=cool(o,g);if(n!==o)r.style.cssText=n}
  if(r.cssRules&&r.cssRules.length)walk(r.cssRules,g)}catch(e){}}}
return function(){[].forEach.call(document.styleSheets,function(s){if(seen.has(s))return;var id=(s.ownerNode||{}).id,rs;try{rs=s.cssRules}catch(e){return}if(!rs)return;seen.add(s);if(id==='redth'||id==='bluth')return;walk(rs,id==='xmas')})};
}();
function build(){
  theme();recolor();
  var h=D.getElementById('p-home');if(!h||D.getElementById('bzh'))return;
  var s=D.createElement('style');s.textContent=CSS;D.head.appendChild(s);
  var w=D.createElement('div');w.id='bzh';
  w.innerHTML=DEFS+'<div class="bzb"><svg class="bzs" aria-hidden="true"><rect width="100%" height="18" fill="url(#bzsp)"/></svg><div class="bzt"><small class="bzd">WELCOME TO</small><h1 class="bzd">BLOXY<br>UPGRADES</h1><p>Win Huge pets and gems</p><button class="bzp bzd" type="button">Play now</button></div>'+BOX+'</div><h2 class="bzd">Top games</h2><div class="bzg">'+G.map(function(g){return '<button type="button" class="bzc" data-k="'+g[0]+'" style="--k:'+g[3]+';--g:'+g[4]+'"><svg class="bzs" aria-hidden="true"><use href="#bzsn"/></svg><svg class="i" viewBox="0 0 160 136" aria-hidden="true">'+SH+ART[g[0]]+'</svg><b class="bzd">'+g[1]+'</b><span>'+g[2]+'</span></button>'}).join('')+'</div>';
  h.insertBefore(w,h.firstChild);
  [].forEach.call(w.querySelectorAll('.bzc'),function(b){b.onclick=function(){go(b.dataset.k)}});
  w.querySelector('.bzp').onclick=function(){go('up')};
}
setInterval(build,800);build();
var dj=D.createElement('script');dj.src='/dice.js?v=1';D.head.appendChild(dj);
})();
