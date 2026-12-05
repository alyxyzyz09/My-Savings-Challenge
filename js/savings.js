/* Savings page */
/* grid */
var grid=$("grid"),els={};
function buildGrid(){
 grid.innerHTML="";els={};
 state.plan.forEach(function(p,idx){
  var coin=isCoin(state.cur.code,p.v),sec=document.createElement("section");sec.className="card";sec.style.setProperty("--c",colorFor(state.cur.code,p.v,idx));
  sec.innerHTML='<div class="sh"><h2><button type="button" class="tg" aria-expanded="true"><span class="hn"><i class="fa-solid '+(coin?"fa-coins":"fa-money-bill")+'" title="'+(coin?"Coin":"Banknote")+'"></i>'+fmt(p.v)+'<i class="fa-solid fa-chevron-down chev"></i></span><span class="meta"></span></button></h2><button class="btn clr" type="button" aria-label="Clear '+fmt(p.v)+' circles"><i class="fa-solid fa-eraser"></i> Clear</button></div><div class="sp"><span class="cnt"></span><span class="amt"></span></div><div class="mini"><i></i></div><div class="circles"></div>';
  var box=sec.querySelector(".circles"),dots=[];
  for(var i=0;i<p.n;i++){var b=document.createElement("button");b.type="button";b.className="dot";b.dataset.d=p.v;b.dataset.i=i;
   b.setAttribute("aria-label",fmt(p.v)+" circle "+(i+1));b.setAttribute("aria-pressed","false");box.appendChild(b);dots.push(b)}
  var ctl=document.createElement("span");ctl.className="ctl";ctl.innerHTML='<button type="button" class="cb add" aria-label="Add a '+fmt(p.v)+' circle" title="Add a circle">+</button><button type="button" class="cb sub" aria-label="Remove last added '+fmt(p.v)+' circle" title="Remove last added circle">−</button>';box.appendChild(ctl);
  ctl.querySelector(".add").onclick=function(){addCmd(p.v)};ctl.querySelector(".sub").onclick=function(){removeCmd(p.v)};
  sec.querySelector(".clr").onclick=function(){var ch=[];state.marks[p.v].forEach(function(x,i){if(x)ch.push([p.v,i,true,false])});
   if(!ch.length){toast("No marked "+fmt(p.v)+" circles to clear.");return}
   ask("Clear "+fmt(p.v)+" circles?","This unmarks "+ch.length+" circles ("+fmt(ch.length*p.v)+"). You can undo it right after.","Clear",function(){commit(ch,p.v);toast("Cleared "+ch.length+" × "+fmt(p.v),0,1)})};
  sec.id="d-"+p.v;sec.querySelector(".tg").onclick=function(){toggleSec(p.v)};
  grid.appendChild(sec);els[p.v]={coin:coin,box:box,ctl:ctl,sub:ctl.querySelector(".sub"),meta:sec.querySelector(".meta"),tg:sec.querySelector(".tg"),sec:sec,dots:dots,cnt:sec.querySelector(".cnt"),amt:sec.querySelector(".amt"),mini:sec.querySelector(".mini i")}});
}
grid.addEventListener("click",function(e){var t=e.target.closest(".dot");if(!t)return;var v=+t.dataset.d,i=+t.dataset.i,prev=state.marks[v][i]===true;commit([[v,i,prev,!prev]],v);toast((prev?"Unmarked ":"Marked ")+fmt(v),0,1)});
function paint(){
 var total=0,max=0,cnum=0,mk=0;
 state.plan.forEach(function(p){
  var m=state.marks[p.v],c=0,e=els[p.v];
  for(var i=0;i<p.n;i++){var on=m[i];if(on)c++;if(e.dots[i].classList.contains("on")!==on){e.dots[i].classList.toggle("on",on);e.dots[i].setAttribute("aria-pressed",on)}}
  total+=c*p.v;max+=p.n*p.v;cnum+=p.n;mk+=c;
  e.cnt.textContent=c+" / "+p.n+" circles";e.meta.textContent=p.n+(p.n===1?" circle":" circles")+" · "+c+" marked · "+(e.coin?"coin":"banknote");e.amt.textContent=fmt(c*p.v)+" of "+fmt(p.n*p.v);e.mini.style.width=(c/p.n*100)+"%";e.sec.classList.toggle("done",c===p.n)});
 total=Math.round(total*100)/100;
 var goal=state.goal,rem=Math.max(goal-total,0),pct=Math.min(total/goal*100,100);
 $("saved").textContent=fmt(total);$("remain").textContent=rem===0?"Goal reached!":fmt(rem);$("pct").textContent=pct.toFixed(1)+"% complete";$("marked").textContent=mk+" / "+cnum;
 $("barfill").style.width=pct+"%";extras(total,pct,mk,cnum);$("bar").setAttribute("aria-valuenow",pct.toFixed(1));$("barlbl").textContent=fmt(total)+" of "+fmt(goal);
 $("maxnote").textContent="All "+cnum+" circles add up to "+fmt(max)+(Math.abs(max-goal)>1e-9?" (your goal is set to "+fmt(goal)+")":"")+"."}
/* Every change is a command {k:"m"|"a"|"r"} that can be applied (dir 1) or reverted (dir -1); stacks persist in state.hist */
function r2(x){return Math.round(x*100)/100}
function planOf(v){for(var i=0;i<state.plan.length;i++)if(state.plan[i].v===v)return state.plan[i]}
function planTotal(){return r2(state.plan.reduce(function(a,p){return a+p.v*p.n},0))}
function tracking(){return Math.abs(state.goal-planTotal())<1e-9}
function setMark(v,i,val){var m=state.marks[v];if(m&&i<m.length)m[i]=val}
function setGoal(g){state.goal=g;var gi=$("goal");if(document.activeElement!==gi)gi.value=g}
function logAdd(e){if(!state.log.some(function(x){return x.id===e.id})){state.log.push(e);state.since++}}
function logDel(id){var k=-1;state.log.forEach(function(x,i){if(x.id===id)k=i});if(k>=0){state.log.splice(k,1);state.since=Math.max(0,state.since-1)}}
function mkDot(e,v,i){var b=document.createElement("button");b.type="button";b.className="dot new";b.dataset.d=v;b.dataset.i=i;b.setAttribute("aria-label",fmt(v)+" circle "+(i+1));b.setAttribute("aria-pressed","false");e.box.insertBefore(b,e.ctl);e.dots.push(b);setTimeout(function(){b.classList.remove("new")},300)}
function addCircle(v){var p=planOf(v);if(!p)return;state.marks[v].push(false);p.n++;mkDot(els[v],v,p.n-1)}
function removeCircle(v){var p=planOf(v);if(!p||p.n<=1)return;var d=els[v].dots.pop();state.marks[v].pop();p.n--;d.classList.add("out");setTimeout(function(){d.remove()},200)}
function applyCmd(c,dir){var ap=dir>0;
 if(c.k==="m"){c.ch.forEach(function(x){setMark(x[0],x[1],ap?x[3]:x[2])});if(ap)logAdd(c.e);else logDel(c.e.id)}
 else if(c.k==="a"){if(ap)addCircle(c.v);else removeCircle(c.v);setGoal(ap?c.g1:c.g0)}
 else if(c.k==="r"){var p=planOf(c.v);
  if(ap){if(c.was){setMark(c.v,p.n-1,false);logAdd(c.e)}removeCircle(c.v)}
  else{addCircle(c.v);if(c.was){setMark(c.v,planOf(c.v).n-1,true);logDel(c.e.id)}}
  setGoal(ap?c.g1:c.g0)}}
function exec(c){applyCmd(c,1);var h=state.hist;h.u.push(c);if(h.u.length>50)h.u.shift();h.r=[];paint();save()}
function doUndo(){var c=state.hist.u.pop();if(!c)return;applyCmd(c,-1);state.hist.r.push(c);paint();save();toast("Undone.")}
function doRedo(){var c=state.hist.r.pop();if(!c)return;applyCmd(c,1);state.hist.u.push(c);paint();save();toast("Redone.")}
function commit(ch,d){if(!ch.length)return;var a=0;ch.forEach(function(c){a+=c[3]?+c[0]:-c[0]});a=r2(a);
 exec({k:"m",ch:ch,e:{id:uid(),t:Date.now(),d:d,a:a,c:ch.length,tot:r2(totalOf(state)+a)}})}
function addCmd(v){var p=planOf(v);if(p.n>=1000){toast("Maximum is 1,000 circles per denomination.");return}
 var g=state.goal;exec({k:"a",v:v,g0:g,g1:tracking()?r2(planTotal()+v):g});toast("Added a "+fmt(v)+" circle",0,1)}
function removeCmd(v){var p=planOf(v);if(!p||p.n<=p.b)return;var was=state.marks[v][p.n-1]===true,g=state.goal;
 var go=function(){var c={k:"r",v:v,was:was,g0:g,g1:tracking()?r2(planTotal()-v):g};if(was)c.e={id:uid(),t:Date.now(),d:v,a:-v,c:1,tot:r2(totalOf(state)-v)};exec(c);toast("Removed a "+fmt(v)+" circle",0,1)};
 if(was)ask("Remove a marked circle?","The last "+fmt(v)+" circle is marked. Removing it also deducts "+fmt(v)+" from your savings. You can undo it right after.","Remove",go);else go()}
function isCol(v){var c=state.coll[v];return c===undefined?window.innerWidth<700:c}

/* Section open/close is independent of paint(): it can never be blocked by another control. */
function applySec(v){var e=els[v];if(!e)return;var c=isCol(v);e.sec.classList.toggle("collapsed",c);e.tg.setAttribute("aria-expanded",String(!c))}
function colLabel(){$("colAll").textContent=state.plan.every(function(p){return isCol(p.v)})?"Expand all":"Collapse all"}
function applyAllSec(){state.plan.forEach(function(p){applySec(p.v)});colLabel()}
function toggleSec(v){state.coll[v]=!isCol(v);applySec(v);colLabel();save()}
/* Undo/redo toolbar state. Both buttons are required on this page, so a missing one is reported, not hidden. */
function syncHistoryUI(){
 var u=$("undo"),r=$("redo");
 /* The history toolbar belongs only to the Savings page. Never let an absent
    control interrupt rendering, accordion expansion, or circle interactions. */
 if(u){u.disabled=!state.hist.u.length;u.setAttribute("aria-disabled",String(u.disabled))}
 if(r){r.disabled=!state.hist.r.length;r.setAttribute("aria-disabled",String(r.disabled))}
}
function extras(total,pct,mk,cnum){
 [].forEach.call($("ms").children,function(x,i){x.classList.toggle("hit",pct>=[25,50,75,100][i]-1e-9)});
 $("left").textContent=cnum-mk;
 state.plan.forEach(function(p){var e=els[p.v];if(e)e.sub.hidden=p.n<=p.b});
 var L=state.log,now=new Date();
 $("today").textContent=money(sumFrom(sod(now)));
 $("lastbk").textContent=(stErr?"⚠ Changes aren’t being saved. ":"")+"Last backup: "+lastTxt()+(state.since?" · "+state.since+" change"+(state.since>1?"s":"")+" since":"");
 $("nmsg").innerHTML="<b>Backup reminder:</b> "+(state.lastExport?"your last backup was "+esc(lastTxt()):"you haven’t exported a backup yet")+(state.since?", with "+state.since+" change"+(state.since>1?"s":"")+" since":"")+". Progress is saved only in this browser, so export a file for a safe copy.";
 $("notice").classList.toggle("show",!dis&&Date.now()-state.lastExport>7*864e5&&(state.since>0||mk>0));
 syncHistoryUI()}
hooks.rebuild=function(){$("goal").value=state.goal;buildGrid();applyAllSec();paint()};hooks.paint=paint;
function init(){
 $("date").textContent=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
 var gi=$("goal");gi.value=state.goal;
 gi.addEventListener("input",function(){var g=parseFloat(gi.value);if(g>0){state.goal=g;paint();save()}});
 gi.addEventListener("blur",function(){gi.value=state.goal});
 $("goalReset").onclick=function(){state.goal=planTotal();gi.value=state.goal;paint();save()};
 $("reset").onclick=function(){var ch=[];state.plan.forEach(function(p){state.marks[p.v].forEach(function(x,i){if(x)ch.push([p.v,i,true,false])})});if(!ch.length){toast("Nothing to reset yet.");return}ask("Reset everything?","All "+ch.length+" marked circles will be cleared and your total goes back to zero. Your plan stays. You can undo it right after.","Yes, reset",function(){commit(ch,0);toast("All progress reset",0,1)})};
 $("bSetup").onclick=openSetup;$("nBackup").onclick=function(){location.href="settings.html#backup"};$("nX").onclick=function(){dis=true;$("notice").classList.remove("show")};
 var undoBtn=$("undo"),redoBtn=$("redo");
 if(undoBtn)undoBtn.onclick=doUndo;
 if(redoBtn)redoBtn.onclick=doRedo;
 var colAllBtn=$("colAll");
 if(colAllBtn)colAllBtn.onclick=function(){var all=state.plan.every(function(p){return isCol(p.v)});state.plan.forEach(function(p){state.coll[p.v]=!all});applyAllSec();save()};
 document.addEventListener("keydown",function(e){var open=ov.classList.contains("show"),k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")&&!open&&!/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||"")){e.preventDefault();(k==="y"||e.shiftKey)?doRedo():doUndo()}});
 hooks.rebuild();
 var m=/^#d-(.+)$/.exec(location.hash);if(m&&els[m[1]]){state.coll[+m[1]]=false;applySec(+m[1]);els[m[1]].sec.scrollIntoView({block:"start"})}
 /* another tab or page changed the shared data */
 function sync(){load();applyTheme();hooks.rebuild()}
 window.addEventListener("storage",function(e){if(e.key===KEY)sync()});
 window.addEventListener("pageshow",function(e){if(e.persisted)sync()})}
init();
