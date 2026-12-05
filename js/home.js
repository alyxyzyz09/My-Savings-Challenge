/* Home page: read-only view of the shared state, plus global search */
var MOTI=["Small, steady taps add up.","Every circle counts.","Progress beats perfection.","One coin at a time.","You’re closer than yesterday."];
function circleStats(){var n=0,mk=0;state.plan.forEach(function(p){n+=p.n;state.marks[p.v].forEach(function(x){if(x)mk++})});return{n:n,mk:mk}}
function render(){
 var c=circleStats(),total=totalOf(state),goal=state.goal>0?state.goal:planTotalOf(),pct=Math.min(total/goal*100,100),now=new Date();
 $("welcome").textContent="Welcome back. "+now.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
 $("saved").textContent=fmt(total);$("goal").textContent=fmt(goal);$("remain").textContent=total>=goal?"Goal reached!":fmt(goal-total);
 $("done").textContent=c.mk+" / "+c.n;$("left").textContent=c.n-c.mk;$("pct").textContent=pct.toFixed(1)+"% complete";$("barlbl").textContent=fmt(total)+" of "+fmt(goal);
 $("barfill").style.width=pct+"%";$("bar").setAttribute("aria-valuenow",pct.toFixed(1));
 var M=[25,50,75,100];[].forEach.call($("ms").children,function(x,i){x.classList.toggle("hit",pct>=M[i]-1e-9)});
 var nx=M.filter(function(m){return pct<m})[0];$("next").textContent=nx?"Next milestone: "+nx+"% ("+fmt(goal*nx/100-total)+" to go)":"All milestones reached. Well done!";
 var fresh=c.mk===0&&!state.log.length;$("getting").hidden=!fresh;
 $("heroT").textContent=fresh?"Start your savings challenge":"Pick up where you left off";
 $("heroP").textContent=fresh?"Nothing is marked yet. Open the challenge and tap your first circle.":c.n-c.mk+" circles left to go. You’ve saved "+fmt(total)+" so far.";
 $("heroBt").textContent=fresh?"Start saving":"Continue savings";
 $("lastbk").textContent=(stErr?"⚠ Changes aren’t being saved. ":"")+"Last backup: "+lastTxt();
 var mo=new Date(now.getFullYear(),now.getMonth(),1).getTime(),mc=state.log.filter(function(e){return e.t>=mo&&e.a>0}).length;
 $("mSaved").textContent=money(sumFrom(mo));$("mCount").textContent=mc;$("chal").textContent=state.cur.code+" · "+state.plan.length+" denominations";
 $("moti").textContent=MOTI[now.getDate()%MOTI.length];
 var L=state.log.slice(-5).reverse(),box=$("recent");box.textContent="";
 if(!L.length){var d=document.createElement("div");d.className="note";d.textContent=c.mk?"Your earlier progress has no dates. New activity will appear here.":"No activity yet.";box.appendChild(d)}
 L.forEach(function(e){box.appendChild(rowEl(e,true))})}
function planTotalOf(){return state.plan.reduce(function(a,p){return a+p.v*p.n},0)}
function rowEl(e,link){var r=document.createElement(link?"a":"div");r.className="arow";if(link){r.href="history.html#e-"+e.id;r.style.textDecoration="none";r.style.color="inherit"}else r.id="e-"+e.id;
 function sp(t,cl,x){var o=document.createElement(t);if(cl)o.className=cl;o.textContent=x;r.appendChild(o)}
 sp("span","",new Date(e.t).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"}));
 sp("span","r "+(e.a>0?"pos":"neg"),sg(e.a));
 sp("small","",e.d?(e.a>0?"Marked ":"Unmarked ")+fmt(e.d)+(e.c>1?" × "+e.c:""):"Reset all ("+e.c+" circles)");sp("small","r","Total "+fmt(e.tot));return r}
/* ---- search ---- */
function index(){var a=[["Home","Overview and shortcuts","index.html","home dashboard overview welcome"],["Savings challenge","Mark circles, add or remove circles","savings.html","circles savings challenge plan mark"],["Savings history","All activity and summaries","history.html","history activity transactions daily weekly monthly summary filter"],["Settings","Theme, currency, backup and privacy","settings.html","settings preferences options"],
 ["Appearance & colors","Settings · themes and colors","settings.html#appearance","theme themes color colors dark smoky olive plant green charcoal appearance"],
 ["Currency & plan","Settings · currency, denominations, survey","settings.html#currency","currency peso php usd eur gbp jpy denominations custom plan survey 200 optional"],
 ["Savings goal & preferences","Settings · goal and section defaults","settings.html#preferences","goal target preferences expand collapse"],
 ["Backup & restore","Settings · export and import","settings.html#backup","backup restore import export download file"],
 ["Privacy","Settings · how your data is stored","settings.html#privacy","privacy local storage data encrypted cloud"],
 ["Updates","Settings · what’s new","settings.html#updates","updates news announcements changelog"]].map(function(x){return{t:x[0],d:x[1],u:x[2],k:x[3]}});
 state.plan.forEach(function(p){var m=state.marks[p.v].filter(Boolean).length,coin=isCoin(state.cur.code,p.v);a.push({t:fmt(p.v)+" circles",d:"Savings · "+p.n+" circles · "+m+" marked · "+(coin?"coin":"banknote"),u:"savings.html#d-"+p.v,k:"denomination "+p.v+" "+(coin?"coin":"banknote bill")})});
 state.log.slice(-300).reverse().forEach(function(e){var t=(e.d?(e.a>0?"Marked ":"Unmarked ")+fmt(e.d):"Reset all")+" ("+sg(e.a)+")";a.push({t:t,d:"Activity · "+new Date(e.t).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"}),u:"history.html#e-"+e.id,k:"activity transaction history "+(e.a>0?"added":"removed")})});return a}
function search(q){var T=q.toLowerCase().split(/\s+/).filter(Boolean);if(!T.length)return[];
 var r=[];index().forEach(function(x){var h=(x.t+" "+x.d+" "+x.k).toLowerCase(),ti=x.t.toLowerCase();if(T.every(function(t){return h.indexOf(t)>-1}))r.push({x:x,s:T.reduce(function(a,t){return a+(ti.indexOf(t)>-1?2:0)},0)})});
 r.sort(function(a,b){return b.s-a.s});return r.slice(0,8).map(function(o){return o.x})}
var qi=$("q"),res=$("res");
function show(){var q=qi.value.trim();if(!q){res.hidden=true;qi.setAttribute("aria-expanded","false");return}
 var r=search(q);res.textContent="";
 if(!r.length){var n=document.createElement("div");n.className="none";n.textContent="No matches for “"+q+"”.";res.appendChild(n)}
 r.forEach(function(x){var a=document.createElement("a");a.href=x.u;a.setAttribute("role","option");var b=document.createElement("b");b.textContent=x.t;var s=document.createElement("small");s.textContent=x.d;a.appendChild(b);a.appendChild(s);res.appendChild(a)});
 res.hidden=false;qi.setAttribute("aria-expanded","true")}
qi.addEventListener("input",show);
qi.addEventListener("keydown",function(e){if(e.key==="Enter"){var a=res.querySelector("a");if(a){e.preventDefault();location.href=a.getAttribute("href")}}else if(e.key==="Escape"){qi.value="";show()}else if(e.key==="ArrowDown"){var f=res.querySelector("a");if(f){e.preventDefault();f.focus()}}});
res.addEventListener("keydown",function(e){var a=document.activeElement;if(e.key==="ArrowDown"&&a.nextElementSibling){e.preventDefault();a.nextElementSibling.focus()}else if(e.key==="ArrowUp"){e.preventDefault();(a.previousElementSibling||qi).focus()}else if(e.key==="Escape"){qi.focus();qi.value="";show()}});
document.addEventListener("click",function(e){if(!e.target.closest(".search")){res.hidden=true;qi.setAttribute("aria-expanded","false")}});
function sync(){load();applyTheme();render();if(qi.value)show()}
window.addEventListener("storage",function(e){if(e.key===KEY)sync()});window.addEventListener("pageshow",function(e){if(e.persisted)sync()});
render();
