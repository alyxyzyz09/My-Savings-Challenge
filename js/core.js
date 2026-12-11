/* My Savings Challenge: shared data, storage, theme, modals, backup. Loaded by every page. */
var KEY="savingsChallenge.v2",$=function(i){return document.getElementById(i)};
var PRE={PHP:{s:"₱",l:[1,5,10,20,50,100,500,1000]},USD:{s:"$",l:[1,5,10,20,50,100]},EUR:{s:"€",l:[1,2,5,10,20,50,100]},GBP:{s:"£",l:[1,2,5,10,20,50]},JPY:{s:"¥",l:[10,50,100,500,1000,5000,10000]},Custom:{s:"¤",l:[1,5,10,20,50,100]}};
var SIL="#c4c7cc",GLD="#d4b45c",RED="#d9776f",ORG="#e0a070",BLU="#7fa8de",VIO="#a998d9",GRN="#8fc29a",YEL="#e8cf6e";
var COL={PHP:{1:SIL,5:GLD,10:"#b9bcc2",20:ORG,50:RED,100:VIO,200:GRN,500:YEL,1000:BLU},
 USD:{.01:"#c98f6b",.05:"#b9bcc2",.1:SIL,.25:"#b0b4ba",.5:"#c9cdd2",1:"#5f8f6c",5:"#6e9b78",10:"#7fa985",20:"#92b794",50:"#a6c6a2",100:"#bcd5b4"},
 EUR:{1:SIL,2:GLD,5:"#aab0b7",10:RED,20:BLU,50:ORG,100:GRN,200:YEL,500:VIO},
 GBP:{1:GLD,2:SIL,5:"#7fc4c4",10:ORG,20:VIO,50:RED},
 JPY:{10:"#c98f6b",50:SIL,100:"#b5b9bf",500:"#cdb97a",1000:BLU,5000:VIO,10000:"#c9a27a"}};
var FB=["#f2b8c6","#f5cfa0","#f3e4a1","#bfe3b4","#a8dcd1","#a9cbee","#c9b8ee","#eab4e0"];
function colorFor(code,v,i){return(COL[code]&&COL[code][v])||FB[i%8]}
function isCoin(code,v){return({PHP:v<=20,USD:v<1,EUR:v<=2,GBP:v<=2,JPY:v<=500})[code]===true}
var THEMES={"Smoky Olive":{bg:"#11120D",card:"#1b1c15",line:"#565449",accent:"#D8CFBC",text:"#FFFBF4"},"Plant Green":{bg:"#2b312b",card:"#232620",line:"#5e6b5c",accent:"#b5d9a8",text:"#eef1e8"},"Sunny Charcoal":{bg:"#121212",card:"#1e1e1e",line:"#4a4a4a",accent:"#EDB91E",text:"#f3f1ec"}};
var THEME_LIST=[["smoky-olive","Smoky Olive"],["plant-green","Plant Green"],["sunny-charcoal","Sunny Charcoal"],["miku","Hatsune Miku"],["miku-dark","Miku Dark"],["teto","Kasane Teto"],["teto-dark","Teto Dark"],["forest","Forest"],["spider","Spider-Man"],["loki","Loki"],["tva","TVA"],["tva-dark","TVA Dark"],["win95","Windows 95"],["mono","Black & White"],["mono-dark","B&W Dark"],["x-dim","X Dim"]];
var SLUG={"Smoky Olive":"smoky-olive","Plant Green":"plant-green","Sunny Charcoal":"sunny-charcoal"};
function validTheme(n){return n==="custom"||THEME_LIST.some(function(t){return t[0]===n})}
var CLASSIC=[[1,100],[5,100],[10,50],[20,50],[50,30],[100,20],[500,10],[1000,5]].map(function(a){return{v:a[0],n:a[1]}});
var Q=[["I spend most of my money before I think about saving.",-1],["Most of my expenses are small and frequent (fares, snacks, load).",-1],["My change usually comes back as coins.",-1],["I mostly handle bills rather than coins.",1],["I often go whole days without spending anything.",1],["When I try, I can set aside a big amount at once.",1],["I spend more than I plan to.",-1],["I’d rather save a little every day than a lot once in a while.",-1]];
var ANN=[{id:5,d:"Dec 5, 2026",t:"v1.2: Flexible circles, redo and a new Home",b:"Tap + at the end of any denomination to add a circle, − to remove one you added. Undo and Redo now cover everything, and there is a Home page and a floating menu."},{id:4,d:"Dec 5, 2026",t:"v1.1: Undo, activity and safer backups",b:"Undo your last tap, see a Savings activity history, collapse denominations, and check your last backup date. Backups now include activity."},{id:3,d:"Dec 2, 2026",t:"A fresh look",b:"Pick your own colors in Colors. Each denomination now uses its real coin or bill color."},{id:2,d:"Dec 2, 2026",t:"Personalized plans",b:"Open Setup, answer 8 quick questions, and your circles get divided to match how you spend, in any currency."},{id:1,d:"Dec 2, 2026",t:"Back up your progress",b:"Export a backup from time to time. It includes your survey settings, colors and every marked circle."}];
var stErr=false,locked=false,dis=false,lastF=null;
var hooks={rebuild:function(){},paint:function(){}};
var state=fresh();
function fresh(){return{goal:15600,cur:{code:"PHP",sym:"₱",ladder:PRE.PHP.l.slice()},plan:CLASSIC.map(function(p){return{v:p.v,n:p.n,b:p.n}}),marks:null,survey:{ans:[],s:null},theme:Object.assign({},THEMES["Smoky Olive"]),themeName:"smoky-olive",lastExport:0,seen:0,log:[],legacy:0,coll:{},since:0,hist:{u:[],r:[]},v:4}}
function blankMarks(plan){var m={};plan.forEach(function(p){m[p.v]=new Array(p.n).fill(false)});return m}
state.marks=blankMarks(state.plan);
function fmt(x){return state.cur.sym+(Math.round(x*100)/100).toLocaleString("en-US")}
function clean(o){
 if(!o||!Array.isArray(o.plan)||!o.plan.length)return null;
 var plan=[];o.plan.forEach(function(p){var v=+p.v,n=Math.floor(+p.n);if(v>0&&n>=1&&n<=1000&&!plan.some(function(q){return q.v===v}))plan.push({v:v,n:n,b:Math.min(n,Math.max(1,Math.floor(+p.b)||n))})});
 if(!plan.length)return null;plan.sort(function(a,b){return a.v-b.v});
 var s=fresh();s.plan=plan;s.marks=blankMarks(plan);
 plan.forEach(function(p){var a=o.marks&&o.marks[p.v];if(Array.isArray(a))for(var i=0;i<p.n;i++)s.marks[p.v][i]=a[i]===true});
 if(+o.goal>0)s.goal=+o.goal;
 var c=o.cur||{};s.cur={code:String(c.code||"Custom").slice(0,8),sym:String(c.sym||"¤").replace(/[<>"'&]/g,"").slice(0,4)||"¤",ladder:Array.isArray(c.ladder)&&c.ladder.length?c.ladder.map(Number).filter(function(x){return x>0}):PRE.PHP.l.slice()};
 if(o.survey&&Array.isArray(o.survey.ans))s.survey={ans:o.survey.ans.slice(0,Q.length).map(function(x){return x>=1&&x<=5?x:0}),s:typeof o.survey.s==="number"?o.survey.s:null};
 if(o.theme)Object.keys(s.theme).forEach(function(k){if(/^#[0-9a-f]{6}$/i.test(o.theme[k]))s.theme[k]=o.theme[k]});
 /* themeName: new saves have it; older saves keep their look (matching preset, else custom) */
 if(validTheme(o.themeName))s.themeName=o.themeName;
 else{var m="custom";Object.keys(THEMES).forEach(function(n){var t=THEMES[n];if(Object.keys(t).every(function(k){return String(s.theme[k]).toLowerCase()===t[k].toLowerCase()}))m=SLUG[n]});s.themeName=m}
 s.lastExport=+o.lastExport||0;s.seen=+o.seen||0;s.since=Math.max(0,Math.floor(+o.since)||0);s.v=4;
 if(o.coll&&typeof o.coll==="object")Object.keys(o.coll).forEach(function(k){if(s.marks[k]&&typeof o.coll[k]==="boolean")s.coll[k]=o.coll[k]});
 /* activity log: old saves have none, so existing progress is kept as undated "legacy" progress, never invented dates */
 if(Array.isArray(o.log)){var ids={};o.log.slice(-5000).forEach(function(e){if(!e||typeof e!=="object")return;var t=+e.t,d=+e.d,a=+e.a,tt=+e.tot,id=String(e.id||"").slice(0,24);
  if(t>0&&d>=0&&isFinite(a)&&a!==0&&isFinite(tt)&&(d===0||s.marks[d])&&id&&!ids[id]){ids[id]=1;s.log.push({id:id,t:t,d:d,a:a,c:Math.max(1,Math.floor(+e.c)||1),tot:tt})}});
  s.log.sort(function(a,b){return a.t-b.t});s.legacy=Math.max(0,+o.legacy||0)}else s.legacy=totalOf(s);
 return s}
function save(){if(locked){stErr=true;return false}
 try{localStorage.setItem(KEY,JSON.stringify(state));stErr=false;return true}
 catch(e){var q=e&&(e.name==="QuotaExceededError"||e.name==="NS_ERROR_DOM_QUOTA_REACHED"||e.code===22||e.code===1014);stErr=true;
  toast(q?"Browser storage is full, so your latest change wasn’t saved. Export a backup now.":"Couldn’t save to browser storage. Export a backup to keep your progress.",1);return false}}
function load(){var r=null;
 try{r=localStorage.getItem(KEY)}catch(e){stErr=true;toast("Browser storage is unavailable (blocked or private mode). You can keep using the app, but progress won’t be saved. Export backups often.",1);return}
 if(!r)return;var j,s=null;try{j=JSON.parse(r);s=clean(j)}catch(e){}
 if(s){if(!j.v)try{localStorage.setItem(KEY+".bak",r)}catch(e){}s.hist=cleanHist(j.hist,s);state=s;return}
 locked=true;stErr=true;try{localStorage.setItem(KEY+".corrupt",r)}catch(e){}
 toast("Your saved data couldn’t be read. It was left untouched and nothing will be overwritten until you import a backup or set up a new plan.",1)}


/* Shared page chrome: floating nav, toast and modal host are injected so every page is identical */
function chrome(page){
 var n=document.createElement("nav");n.className="dock";n.setAttribute("aria-label","Main");
 n.innerHTML=[["index","Home","house"],["savings","Savings","piggy-bank"],["history","History","clock-rotate-left"],["settings","Settings","gear"]].map(function(a){return'<a href="'+a[0]+'.html" data-n="'+a[0]+'"'+(a[0]===page?' class="on" aria-current="page"':"")+'><i class="fa-solid fa-'+a[2]+'"></i><span>'+a[1]+"</span></a>"}).join("");
 var t=document.createElement("div");t.className="toast";t.id="toast";t.setAttribute("role","status");
 var o=document.createElement("div");o.className="overlay";o.id="ov";o.innerHTML='<div class="modal" id="mb" role="dialog" aria-modal="true"></div>';
 document.body.appendChild(n);document.body.appendChild(t);document.body.appendChild(o)}
chrome(document.body.dataset.page);
/* theme */
function lum(h){var n=parseInt(h.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;return(.299*r+.587*g+.114*b)/255}
var THEME_VARS=["--bg","--card","--line","--accent","--text","--on"];
function applyTheme(){var d=document.documentElement,r=d.style,n=state.themeName||"custom";
 if(n==="custom"||!validTheme(n)){var t=state.theme;d.removeAttribute("data-theme");
  r.setProperty("--bg",t.bg);r.setProperty("--card",t.card);r.setProperty("--line",t.line);r.setProperty("--accent",t.accent);r.setProperty("--text",t.text);
  r.setProperty("--on",lum(t.accent)>.55?"#11120D":"#FFFBF4");r.colorScheme=lum(t.bg)>.5?"light":"dark"}
 else{THEME_VARS.forEach(function(p){r.removeProperty(p)});r.removeProperty("color-scheme");d.setAttribute("data-theme",n)}
 var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",getComputedStyle(d).getPropertyValue("--bg").trim()||state.theme.bg)}
function currentColors(){var cs=getComputedStyle(document.documentElement),o={};Object.keys(state.theme).forEach(function(k){var v=cs.getPropertyValue("--"+k).trim();o[k]=/^#[0-9a-f]{6}$/i.test(v)?v:state.theme[k]});return o}
/* plan generator */
function calcS(ans){var t=0,n=0;ans.forEach(function(a,i){if(a>=1){var x=(a-1)/4;t+=Q[i][1]>0?x:1-x;n++}});return n?t/n:0.5}
function makePlan(T,ladder,s){
 ladder=ladder.filter(function(d,i,a){return d>0&&a.indexOf(d)===i}).sort(function(a,b){return a-b});
 if(!ladder.length||!(T>0))return null;
 var u=ladder.filter(function(d){return d<=T/2});if(!u.length)u=[ladder[0]];
 var c=s*(u.length-1),w=u.map(function(d,i){return Math.exp(-Math.pow(i-c,2)/2.88)}),W=w.reduce(function(a,b){return a+b},0);
 var cnt={};u.forEach(function(d,i){cnt[d]=Math.min(100,Math.floor(T*w[i]/W/d))});
 var R=T;u.forEach(function(d){R-=cnt[d]*d});R=Math.round(R*100)/100;
 var order=u.map(function(d,i){return[d,w[i]]}).sort(function(a,b){return b[1]-a[1]}).map(function(x){return x[0]});
 order.forEach(function(d){var k=Math.min(Math.floor(R/d+1e-9),100-cnt[d]);if(k>0){cnt[d]+=k;R=Math.round((R-k*d)*100)/100}});
 ladder.slice().reverse().forEach(function(d){var k=Math.floor(R/d+1e-9);if(k>0){cnt[d]=(cnt[d]||0)+k;R=Math.round((R-k*d)*100)/100}});
 var plan=Object.keys(cnt).map(Number).filter(function(d){return cnt[d]>0}).sort(function(a,b){return a-b}).map(function(d){return{v:d,n:Math.min(cnt[d],1000)}});
 return{plan:plan,total:plan.reduce(function(a,p){return a+p.v*p.n},0),left:R}}
function label(s){return s<.34?"Small-change saver":s<.67?"Balanced saver":"Big-bill saver"}

function cleanHist(h,s){var out={u:[],r:[]};if(!h||typeof h!=="object"||!Array.isArray(h.u)||!Array.isArray(h.r))return out;
 var num=function(x){return typeof x==="number"&&isFinite(x)};
 function ok(c){if(!c||typeof c!=="object")return false;var e=c.e;
  if(e&&!(typeof e.id==="string"&&num(e.t)&&num(e.d)&&num(e.a)&&num(e.tot)&&num(e.c)))return false;
  if(c.k==="m")return !!e&&Array.isArray(c.ch)&&c.ch.length>0&&c.ch.length<=1000&&c.ch.every(function(x){return Array.isArray(x)&&!!s.marks[x[0]]&&Number.isInteger(x[1])&&x[1]>=0&&x[1]<1000&&typeof x[2]==="boolean"&&typeof x[3]==="boolean"});
  if(c.k==="a")return !!s.marks[c.v]&&num(c.g0)&&num(c.g1);
  if(c.k==="r")return !!s.marks[c.v]&&typeof c.was==="boolean"&&num(c.g0)&&num(c.g1)&&(!c.was||!!e);
  return false}
 var u=h.u.slice(-50),r=h.r.slice(-50);return u.every(ok)&&r.every(ok)?{u:u,r:r}:out}
function totalOf(s){var t=0;s.plan.forEach(function(p){s.marks[p.v].forEach(function(x){if(x)t+=p.v})});return Math.round(t*100)/100}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function sod(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()}
function sumFrom(t){return state.log.reduce(function(a,e){return e.t>=t?a+e.a:a},0)}
function money(x){x=Math.round(x*100)/100;return(x<0?"−":"")+fmt(Math.abs(x))}
function sg(x){return(x<0?"−":"+")+fmt(Math.abs(x))}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function lastTxt(){return state.lastExport?new Date(state.lastExport).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}):"none yet"}
function applyPlan(plan,goal){plan.forEach(function(p){if(!p.b)p.b=p.n});state.plan=plan;state.marks=blankMarks(plan);state.goal=goal;state.log=[];state.legacy=0;state.coll={};state.hist={u:[],r:[]};locked=false;save();hooks.rebuild()}

/* toast */
var tt;function toast(m,err,u){
 var t=$("toast");if(!t){console[(err?"error":"warn")](m);return}
 if(!err&&t.classList.contains("err")&&t.classList.contains("show"))return;
 t.className="toast show"+(err?" err":"");t.setAttribute("role",err?"alert":"status");
 t.innerHTML="<span></span>"+(u?'<button class="btn" type="button" id="tu">Undo</button>':"");
 t.firstChild.textContent=m;
 var ub=$("tu");if(ub)ub.onclick=doUndo;
 clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},err?10000:u?5000:2500)
}
/* modal helpers */
var ov=$("ov"),mb=$("mb");
function modal(h,w){
 if(!ov||!mb){console.error("Shared modal host is missing from this page.");toast("This dialog is unavailable on this page.",1);return}
 if(!ov.classList.contains("show"))lastF=document.activeElement;
 mb.innerHTML=h;ov.classList.add("show");if(w)w(mb);mb.setAttribute("tabindex","-1");mb.focus()
}
function closeM(){if(ov)ov.classList.remove("show");if(lastF&&lastF.focus)try{lastF.focus()}catch(e){}}
if(ov)ov.addEventListener("click",function(e){if(e.target===ov)closeM()});
function ask(t,m,ok,cb){modal("<h3>"+t+"</h3><p>"+m+'</p><div class="row"><button class="btn" id="x">Cancel</button><button class="btn danger" id="ok">'+ok+"</button></div>",function(){$("x").onclick=closeM;$("ok").onclick=function(){closeM();cb()}})}
function hasMarks(){return state.plan.some(function(p){return state.marks[p.v].some(Boolean)})}

/* setup + survey */
function openSetup(){
 var ans=state.survey.ans.slice(),cur=state.cur,pend=null;
 var qh=Q.map(function(q,i){return '<div class="q"><div>'+(i+1)+". "+q[0]+'</div><div class="likert"><small>Disagree</small>'+[1,2,3,4,5].map(function(n){return '<button type="button" class="lk'+(ans[i]===n?" on":"")+'" data-q="'+i+'" data-n="'+n+'">'+n+"</button>"}).join("")+"<small>Agree</small></div></div>"}).join("");
 modal('<h3>Setup &amp; survey</h3><p>Choose your currency and how much to save. The survey decides how it is split into coins and bills.</p><h4>Currency</h4><div class="grid2"><label class="f">Currency<select id="sc">'+Object.keys(PRE).map(function(k){return"<option"+(k===cur.code?" selected":"")+">"+k+"</option>"}).join("")+'</select></label><label class="f">Symbol<input id="ss" maxlength="4" value="'+cur.sym+'"></label></div><label class="f" style="margin-bottom:12px">Denominations you have (comma-separated)<input id="sl" value="'+cur.ladder.join(", ")+'"></label><label class="note" id="o2w" style="display:none;align-items:center;gap:8px;margin:-4px 0 6px"><input type="checkbox" id="o2" style="width:auto"> Include optional ₱200 banknote (not part of the classic plan)</label><div class="note" style="margin:-4px 0 12px">Add or remove any you use, or type your own custom denominations.</div><label class="f">Amount to save<input id="sT" type="number" min="1" step="any" value="'+state.goal+'"></label><h4>How do you spend?</h4>'+qh+'<div class="pv" id="pv"></div><div class="row"><button class="btn" id="cl">Classic 365-circle plan</button><button class="btn" id="cx">Cancel</button><button class="btn pri" id="ap">Apply plan</button></div>',function(m){
  function upd(){
   var lad=$("sl").value.split(/[\s,]+/).map(Number).filter(function(x){return x>0}),T=+$("sT").value,s=ans.some(function(a){return a>=1})?calcS(ans):0.5;
   pend=makePlan(T,lad,s);var pv=$("pv");$("o2").checked=lad.indexOf(200)>-1;$("o2w").style.display=$("sc").value==="PHP"?"flex":"none";
   if(!pend){pv.textContent="Enter an amount and at least one denomination.";return}
   var sym=($("ss").value||"").replace(/[<>"'&]/g,"")||"¤",f=function(x){return sym+(Math.round(x*100)/100).toLocaleString("en-US")};
   pend.s=s;pend.sym=sym;pend.lad=lad;
   pv.innerHTML="<b>"+label(s)+"</b><br>"+pend.plan.map(function(p){return p.v+" × "+p.n}).join(" + ")+"<br>= <b>"+f(pend.total)+"</b> across "+pend.plan.reduce(function(a,p){return a+p.n},0)+" circles"+(pend.left>0?'<br><span class="note">Your denominations can’t make exactly '+f(T)+"; the closest is "+f(pend.total)+".</span>":"")+(ans.some(function(a){return a>=1})?"":'<br><span class="note">Answer the survey to personalize this split.</span>')}
  m.addEventListener("click",function(e){var b=e.target.closest(".lk");if(!b)return;var q=+b.dataset.q;ans[q]=+b.dataset.n;[].forEach.call(m.querySelectorAll('.lk[data-q="'+q+'"]'),function(x){x.classList.toggle("on",x===b)});upd()});
  m.addEventListener("input",upd);
  $("o2").onclick=function(){var l=$("sl").value.split(/[\s,]+/).map(Number).filter(function(x){return x>0&&x!==200});if(this.checked)l.push(200);l.sort(function(a,b){return a-b});$("sl").value=l.join(", ");upd()};
  $("sc").onchange=function(){var p=PRE[this.value];$("ss").value=p.s;$("sl").value=p.l.join(", ");upd()};
  $("cx").onclick=closeM;
  $("cl").onclick=function(){var go=function(){closeM();state.cur={code:"PHP",sym:"₱",ladder:PRE.PHP.l.slice()};state.survey={ans:ans,s:ans.some(Boolean)?calcS(ans):null};applyPlan(CLASSIC.map(function(p){return{v:p.v,n:p.n}}),15600)};hasMarks()?ask("Switch plan?","Your marked circles and activity history will be cleared. Export a backup first if you want to keep them.","Switch",go):go()};
  $("ap").onclick=function(){
    if(!pend)return;
    /* Capture values before a confirmation modal replaces the setup modal DOM. */
    var p=pend,selectedCode=$("sc").value,selectedSym=p.sym,selectedLadder=p.lad.slice();
    var go=function(){closeM();state.cur={code:selectedCode,sym:selectedSym,ladder:selectedLadder};state.survey={ans:ans,s:ans.some(Boolean)?calcS(ans):null};applyPlan(p.plan,p.total)};
    hasMarks()?ask("Apply new plan?","Changing the plan clears your marked circles and activity history. Export a backup first if you want to keep them.","Apply plan",go):go()
   };
  upd()})}

/* backup */
function exportJSON(){return JSON.stringify({app:"my-savings-challenge",version:4,exportedAt:new Date().toISOString(),goal:state.goal,cur:state.cur,plan:state.plan,marks:state.marks,survey:state.survey,theme:state.theme,themeName:state.themeName,log:state.log,legacy:state.legacy,coll:state.coll,since:0},null,1)}
function stamp(){state.lastExport=Date.now();state.since=0;save();hooks.paint()}
function openBackup(){
 var j=exportJSON();
 modal('<h3>Backup</h3><p>Last backup: <b id="lb"></b></p><p><b>Privacy:</b> your data is stored only in this browser on this device (localStorage). It is not encrypted, not password-protected and not synced to any cloud, and clearing site data or private browsing can erase it. Save an exported file somewhere safe.</p><h4>Export</h4><textarea id="ex" readonly></textarea><div class="row" style="margin-top:10px"><button class="btn" id="cp">Copy</button><button class="btn pri" id="dl">Download file</button></div><h4>Import</h4><input type="file" id="fi" accept=".json,application/json" style="width:100%;margin-bottom:10px"><textarea id="im" placeholder="…or paste your exported backup here"></textarea><div class="row"><button class="btn" id="cx">Close</button><button class="btn pri" id="go">Import</button></div><p class="note" id="msg" style="margin:10px 0 0"></p>',function(){
  $("ex").value=j;$("lb").textContent=lastTxt();var msg=function(t){$("msg").textContent=t};
  $("cp").onclick=function(){var ok=function(){stamp();$("lb").textContent=lastTxt();msg("Copied. Paste it into a note or file and keep it safe.")};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(j).then(ok,function(){$("ex").select();document.execCommand("copy");ok()});else{$("ex").select();document.execCommand("copy");ok()}};
  $("dl").onclick=function(){try{var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([j],{type:"application/json"}));a.download="my-savings-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();stamp();$("lb").textContent=lastTxt();msg("Download started. If nothing downloads here, use Copy instead.")}catch(e){msg("Download isn’t available here. Use Copy instead.")}};
  function imp(t){var o;
   try{if(!t||!t.trim())throw Error("Choose a file or paste a backup first.");if(t.length>3e6)throw Error("That file is too large to be a backup.");
    var j=JSON.parse(t);if(!j||typeof j!=="object"||Array.isArray(j))throw Error("That isn’t a savings backup.");
    if(j.app&&j.app!=="my-savings-challenge")throw Error("That backup is from a different app.");if(+j.version>4)throw Error("That backup is from a newer version of the app.");
    o=clean(j);if(!o)throw Error("That backup has no valid plan.")}
   catch(e){msg((e instanceof SyntaxError?"That isn’t valid backup data (corrupted or not JSON).":e.message)+" Your current progress was not changed.");toast("Import failed. Your current progress was not changed.",1);return}
   var n=function(x){return x.plan.reduce(function(a,p){return a+x.marks[p.v].filter(Boolean).length},0)};
   ask("Replace current progress?","This backup has "+n(o)+" marked circles ("+o.cur.sym+totalOf(o).toLocaleString("en-US")+"). You currently have "+n(state)+" ("+fmt(totalOf(state))+"). Importing replaces your plan, progress, activity and colors. A safety copy of your current data is kept in this browser.","Replace",function(){
    try{localStorage.setItem(KEY+".before-import",JSON.stringify(state))}catch(e){}
    o.lastExport=state.lastExport;o.seen=state.seen;state=o;locked=false;applyTheme();save();hooks.rebuild();toast("Backup imported.")})}
  $("fi").onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){imp(String(r.result))};r.onerror=function(){msg("Couldn’t read that file. Your current progress was not changed.")};r.readAsText(f)};
  $("go").onclick=function(){imp($("im").value)};$("cx").onclick=closeM})}

/* updates */
function newest(){return Math.max.apply(null,ANN.map(function(a){return+a.id||0}))}
function badge(){var bd=$("badge");if(bd)bd.style.display=newest()>state.seen?"block":"none"}
function openNews(){state.seen=newest();save();badge();modal("<h3>Updates</h3>"+ANN.map(function(a){return'<div class="ann"><b>'+a.t+"</b> <small>"+a.d+"</small><br>"+a.b+"</div>"}).join("")+'<div class="row"><button class="btn" id="cx">Close</button></div>',function(){$("cx").onclick=closeM})}

document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov.classList.contains("show"))closeM()});
/* Settings pages apply the saved theme on every page, before anything else renders */
load();applyTheme();
function dayKey(t){var d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()}
