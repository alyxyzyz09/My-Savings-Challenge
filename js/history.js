/* History page: filters, summaries, transactions from the shared log */
var F={range:"all",type:"all",den:"all",by:"day"},showAll=false;
function monday(t){var d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7).getTime()}
function filtered(){var n=new Date(),from={all:0,day:sod(n),week:monday(n),month:new Date(n.getFullYear(),n.getMonth(),1).getTime()}[F.range];
 return state.log.filter(function(e){return e.t>=from&&(F.type==="all"||(F.type==="add"?e.a>0:e.a<0))&&(F.den==="all"||e.d===+F.den)})}
function rowEl(e){var r=document.createElement("div");r.className="arow";r.id="e-"+e.id;
 function sp(t,cl,x){var o=document.createElement(t);if(cl)o.className=cl;o.textContent=x;r.appendChild(o)}
 sp("span","",new Date(e.t).toLocaleString("en-US",{month:"short",day:"numeric",year:"numeric",hour:"numeric",minute:"2-digit"}));
 sp("span","r "+(e.a>0?"pos":"neg"),sg(e.a));
 sp("small","",e.d?(e.a>0?"Marked ":"Unmarked ")+fmt(e.d)+(e.c>1?" × "+e.c:""):"Reset all ("+e.c+" circles)");sp("small","r","Total "+fmt(e.tot));return r}
function groupLabel(t){var d=new Date(t);return F.by==="day"?d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric",year:"numeric"}):F.by==="week"?"Week of "+new Date(monday(t)).toLocaleDateString("en-US",{month:"short",day:"numeric"}):d.toLocaleDateString("en-US",{month:"long",year:"numeric"})}
function render(){
 var L=state.log,n=new Date(),d0=sod(n),wk=monday(n),mo=new Date(n.getFullYear(),n.getMonth(),1).getTime();
 var net=L.reduce(function(a,e){return a+e.a},0),pos=L.filter(function(e){return e.a>0}),days=L.length?Math.max(1,Math.round((d0-sod(new Date(L[0].t)))/864e5)+1):1;
 $("a1").textContent=money(sumFrom(d0));$("a2").textContent=money(sumFrom(wk));$("a3").textContent=money(sumFrom(mo));
 $("a4").textContent=money(pos.reduce(function(a,e){return a+e.a},0))+" · "+pos.length+"×";$("a5").textContent=money(L.length?net/days:0);
 $("legnote").textContent=state.legacy>0?"Earlier progress of "+fmt(state.legacy)+" was saved before activity tracking, so it has no dates. Activity is recorded from the upgrade onward.":"";
 var fd=$("fd"),cur=F.den;fd.textContent="";var o=document.createElement("option");o.value="all";o.textContent="All denominations";fd.appendChild(o);
 state.plan.forEach(function(p){var x=document.createElement("option");x.value=p.v;x.textContent=fmt(p.v);fd.appendChild(x)});fd.value=cur;if(fd.value!==cur){F.den="all";fd.value="all"}
 var f=filtered().slice().reverse();
 var groups={},order=[];f.forEach(function(e){var k=groupLabel(e.t);if(!groups[k]){groups[k]={net:0,c:0};order.push(k)}groups[k].net+=e.a;groups[k].c++});
 var sum=$("sum");sum.textContent="";
 if(!order.length){var m=document.createElement("div");m.className="note";m.textContent=L.length?"No activity matches these filters.":"No activity yet. Mark a circle on the Savings page and it will show up here.";sum.appendChild(m)}
 order.slice(0,F.by==="day"?14:F.by==="week"?12:12).forEach(function(k){var r=document.createElement("div");r.className="srow";var a=document.createElement("span");a.textContent=k;var s=document.createElement("small");s.textContent=groups[k].c+" entr"+(groups[k].c>1?"ies":"y");a.appendChild(document.createElement("br"));a.appendChild(s);var b=document.createElement("b");b.className=groups[k].net>=0?"pos":"neg";b.textContent=(groups[k].net>=0?"+":"−")+fmt(Math.abs(groups[k].net));r.appendChild(a);r.appendChild(b);sum.appendChild(r)});
 var box=$("alist");box.textContent="";var lim=showAll?f.length:50;f.slice(0,lim).forEach(function(e){box.appendChild(rowEl(e))});
 $("cnt").textContent=f.length+" of "+L.length+" entries";
 $("more").style.display=f.length>50?"inline-block":"none";$("more").textContent=showAll?"Show recent only":"Show all "+f.length;
 var h=/^#e-(.+)$/.exec(location.hash);if(h&&!document.getElementById("e-"+h[1])&&!showAll&&state.log.some(function(e){return e.id===h[1]})){F={range:"all",type:"all",den:"all",by:F.by};showAll=true;return render()}}
$("fr").onchange=function(){F.range=this.value;render()};$("ft").onchange=function(){F.type=this.value;render()};$("fd").onchange=function(){F.den=this.value;render()};
$("more").onclick=function(){showAll=!showAll;render()};
[].forEach.call(document.querySelectorAll("[data-by]"),function(b){b.onclick=function(){F.by=b.dataset.by;[].forEach.call(document.querySelectorAll("[data-by]"),function(x){x.classList.toggle("on",x===b)});render()}});
function sync(){load();applyTheme();render()}
window.addEventListener("storage",function(e){if(e.key===KEY)sync()});window.addEventListener("pageshow",function(e){if(e.persisted)sync()});
render();var hh=/^#e-(.+)$/.exec(location.hash);if(hh){var t=document.getElementById("e-"+hh[1]);if(t)t.scrollIntoView({block:"center"})}
