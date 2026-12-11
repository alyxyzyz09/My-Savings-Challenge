/* Settings page: the single place that controls theme, currency/plan, goal, backup, privacy */
var LAB={bg:"Background",card:"Cards",line:"Borders",accent:"Accent",text:"Text"};
function render(){
 $("presets").innerHTML=THEME_LIST.map(function(t){return'<button type="button" class="btn'+(state.themeName===t[0]?" pri":"")+'" data-p="'+t[0]+'" aria-pressed="'+(state.themeName===t[0])+'">'+t[1]+"</button>"}).join("");
 var cols=$("cols");if(!cols.children.length)cols.innerHTML=Object.keys(LAB).map(function(k){return'<label class="f">'+LAB[k]+'<input type="color" data-k="'+k+'"></label>'}).join("");
 var cc=state.themeName==="custom"?state.theme:currentColors();[].forEach.call(cols.querySelectorAll("[data-k]"),function(i){i.value=cc[i.dataset.k]});
 $("curinfo").textContent="Current: "+state.cur.code+" ("+state.cur.sym+") · denominations "+state.cur.ladder.join(", ")+" · "+state.plan.length+" in your plan.";
 var gi=$("goal");if(document.activeElement!==gi)gi.value=state.goal;
 $("plantot").textContent="Plan total with all circles: "+fmt(state.plan.reduce(function(a,p){return a+p.v*p.n},0))+".";
 $("lbk").textContent=(stErr?"⚠ Changes aren’t being saved. ":"")+"Last backup: "+lastTxt()+(state.since?" · "+state.since+" change"+(state.since>1?"s":"")+" since":"")+".";
 badge()}
hooks.rebuild=render;hooks.paint=render;
$("presets").addEventListener("click",function(e){var b=e.target.closest("[data-p]");if(!b)return;var h=document.documentElement;h.classList.add("theme-anim");setTimeout(function(){h.classList.remove("theme-anim")},300);state.themeName=b.dataset.p;applyTheme();save();render()});
$("cols").addEventListener("input",function(e){var k=e.target.dataset.k;if(k){if(state.themeName!=="custom"){state.theme=currentColors();state.themeName="custom"}state.theme[k]=e.target.value;applyTheme();save()}});
$("bPlan").onclick=openSetup;$("bImp").onclick=openBackup;$("bNews").onclick=openNews;
var gi=$("goal");gi.addEventListener("input",function(){var g=parseFloat(gi.value);if(g>0){state.goal=g;save()}});gi.addEventListener("blur",function(){gi.value=state.goal});
$("goalReset").onclick=function(){state.goal=state.plan.reduce(function(a,p){return a+p.v*p.n},0);gi.value=state.goal;save();toast("Goal set to the plan total.")};
$("expAll").onclick=function(){state.plan.forEach(function(p){state.coll[p.v]=false});save();toast("Circle sections will open by default.")};
$("colAll").onclick=function(){state.plan.forEach(function(p){state.coll[p.v]=true});save();toast("Circle sections will start collapsed.")};
$("dl").onclick=function(){try{var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([exportJSON()],{type:"application/json"}));a.download="my-savings-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();stamp();toast("Backup download started.")}catch(e){toast("Download isn’t available here. Use the import and copy tools instead.",1)}};
fetch("announcements.json",{cache:"no-store"}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(a){if(Array.isArray(a)&&a.length){ANN=a;badge()}}).catch(function(){});
function sync(){load();applyTheme();render()}
window.addEventListener("storage",function(e){if(e.key===KEY)sync()});window.addEventListener("pageshow",function(e){if(e.persisted)sync()});
render();
