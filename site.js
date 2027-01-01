const $=(s,r=document)=>r.querySelector(s),by=id=>MEN.find(m=>m.id===id);
const I={
sword:'<path d="M32 6l6 8v28H26V14zM18 42h28M32 42v14M27 58h10"/>',
apple:'<path d="M32 20c-6-6-20-4-20 12s10 26 20 22c10 4 20-6 20-22s-14-18-20-12zM32 20c0-6 2-10 8-13"/>',
laurel:'<path d="M32 56C14 52 8 34 14 12M32 56c18-4 24-22 18-44M14 24l-7-6M15 36l-9-1M22 47l-9 4M50 24l7-6M49 36l9-1M42 47l9 4M16 18l8-4M16 31l9-3M22 42l8-6M48 18l-8-4M48 31l-9-3M42 42l-8-6"/>',
bee:'<path d="M32 22c9 0 12 8 12 16s-6 18-12 18-12-10-12-18 3-16 12-16zM21 34h22M20 43h24M32 22v-6M28 16l-5-8M36 16l5-8M22 28C6 14 0 30 18 36M42 28c16-14 22 2 4 8"/>',
trident:'<path d="M32 60V8M16 10v12c0 9 8 12 16 12s16-3 16-12V10M27 14l5-8 5 8M12 15l4-7 4 7M44 15l4-7 4 7"/>',
loaf:'<circle cx="32" cy="32" r="23"/><path d="M32 9v46M9 32h46M16 16l32 32M48 16L16 48"/><circle cx="32" cy="32" r="5"/>',
torc:'<path d="M24 54C6 46 4 18 24 10c16-6 34 6 34 24 0 10-6 17-14 20M27 52a4 4 0 1 1-7 4M41 52a4 4 0 1 0 7 4M12 22l8 5M20 12l5 8M34 8l-1 9M48 14l-6 8M57 28l-10 3M9 36l10-1"/>',
mask:'<path d="M12 12c12-6 28-6 40 0 2 22-4 38-20 46C16 50 10 34 12 12zM19 27c4-4 8-4 11 0-3 3-8 3-11 0zM34 27c4-4 8-4 11 0-3 3-8 3-11 0zM32 28v11M25 46h14"/>',
column:'<path d="M10 12h44M14 18h36M18 18v32M27 18v32M37 18v32M46 18v32M14 50h36M10 56h44"/>',
scales:'<path d="M32 8v46M20 56h24M12 18h40M12 18L4 38h16zM52 18l-8 20h16zM4 38c2 7 14 7 16 0M44 38c2 7 14 7 16 0"/>',
dice:'<path d="M8 24l20-8 14 14-20 9zM8 24l2 20 13 13-1-18M42 30l-2 19-17 8"/><circle cx="25" cy="27" r="2"/><circle cx="15" cy="42" r="2"/><circle cx="32" cy="43" r="2"/><path d="M44 12l12 4-2 13-11-5z"/>',
thumb:'<path d="M6 26h22c-5-6-6-14 0-16 6 6 10 12 18 16v24H24c-7 0-7-8 0-8h-4c-7 0-7-8 0-8M46 24h12v28H46z" transform="translate(64 0) scale(-1 1)"/>',
grapes:'<circle cx="22" cy="26" r="6"/><circle cx="34" cy="26" r="6"/><circle cx="46" cy="26" r="6"/><circle cx="28" cy="37" r="6"/><circle cx="40" cy="37" r="6"/><circle cx="34" cy="48" r="6"/><path d="M34 20V8M34 12c-8-6-16-4-20 2 8 4 14 4 20-2z"/>',
ship:'<path d="M6 42h52c-2 10-10 14-18 14H22C14 56 8 50 6 42zM32 42V8M32 10c14 4 18 14 16 26H16c4-6 6-16 2-24 5-2 10-2 14-2zM6 42c-3-6-2-10 2-12"/>',
brush:'<path d="M54 6L30 34M30 34c-6-4-14 0-14 8 0 6-4 8-8 10 14 6 28 0 27-12-1-3-3-5-5-6zM38 58h18"/>',
lamp:'<path d="M8 36c4 14 38 16 44-2 4 0 6-3 6-6H46c-10-6-28-6-38 8zM24 28c0-4 8-4 8 0M8 38c-6-2-6-10 2-8M52 24c-5-5 1-9 1-15 6 6 6 12 1 15z"/>'};
const icon=(k,x="")=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${I[k]}</svg>`;
// Pictures: any of .jpg .png .webp .jpeg works. The drawn emblem stays until a picture is found.
const found={};
function pic(path,cb){if(path in found){found[path]&&cb(found[path]);return}
 const ext=["jpg","png","webp","jpeg"];let i=0;const t=new Image;t.onload=()=>{found[path]=t.src;cb(t.src)};t.onerror=()=>++i<ext.length?t.src=`img/${path}.${ext[i]}`:found[path]="";t.src=`img/${path}.${ext[0]}`}
function put(el,path,alt){pic(path,src=>{const im=new Image;im.src=src;im.alt=alt;el.querySelector("svg")?.remove();el.querySelector(".soon")?.remove();el.prepend(im);el.classList.add("has")})}

const wide=matchMedia("(min-width:760px)");
function combs(){document.querySelectorAll(".comb").forEach(c=>{c.replaceChildren();const l=MEN.filter(m=>m.side===c.dataset.side);let i=0;
 for(const n of wide.matches?[3,2,3]:[2,1,2,1,2]){const r=document.createElement("div");r.className="row";
  for(const m of l.slice(i,i+=n)){const a=document.createElement("a");a.href="#"+m.id;a.className="cell";a.innerHTML=`<span class="in">${icon(m.icon)}<span class="tag"><b>${m.name}</b><span>${m.title}</span></span></span>`;put(a.firstChild,"hex/"+m.id,"");r.append(a)}c.append(r)}})}
combs();wide.addEventListener("change",combs);

const open=id=>location.hash=id;
document.addEventListener("click",e=>{const b=e.target.closest("[data-man]");if(b)open(b.dataset.man)});

const dlg=$("#prof");let home=0;
function show(){const m=by(location.hash.slice(1));if(!m){dlg.open&&dlg.close();return}
 const link=(window.BOT_LINKS||{})[m.id];
 dlg.className=m.side==="marble"?"marbled":"";
 dlg.innerHTML=`<div class="bar"><button class="close">Close</button></div><div class="prof"><div class="pic" data-p="men/${m.id}">${icon(m.icon)}<p class="soon">Portrait coming soon</p></div><div class="info frame"><i></i><i></i><i></i><i></i>
 <h2 id="pname" tabindex="-1" autofocus>${m.name}</h2><p>${m.title}${m.age?`, ${m.age}`:""}</p><p class="hook">${m.hook}</p><p class="about">${m.about}</p>
 ${m.id==="patron"?'<p class="warn">Play him last. His story gives away everybody\'s secrets.</p>':m.spoil?'<p class="warn">His story gives away one of the big twists. Play Raskos first.</p>':""}
 ${link?`<a class="go" href="${encodeURI(link)}" target="_blank" rel="noopener">Play ${m.name}</a>`:""}
 ${matchMedia("(prefers-reduced-motion:reduce)").matches?"":`<img class="ban" src="img/banners/${m.id}.webp?v=2" width="1000" height="333" alt="${m.name}, ${m.title}: ${m.quote}" onerror="this.remove()">`}<p class="scratch">${m.quote}</p>

 <h3>Tangled up with</h3>${ties(m)}
 <button class="copy">Copy the link to this page</button></div></div>`;
 dlg.querySelectorAll("[data-p]").forEach(p=>put(p,p.dataset.p,p.dataset.p.startsWith("men")?m.name:m.girl.name));
 if(!dlg.open){home=scrollY;dlg.showModal()}dlg.scrollTop=0;document.title=m.name+" | Blood and Honey"}
const ties=m=>`<ul class="ties">${Object.entries(m.ties).map(([k,v])=>`<li><img src="img/thumbs/${k}.jpg" width="240" height="240" alt="" loading="lazy"><span><button data-man="${k}">${by(k).name}</button><br>${v}</span></li>`).join("")}</ul>`;
dlg.addEventListener("click",e=>{if(e.target===dlg||e.target.closest(".close"))dlg.close();
 const c=e.target.closest(".copy");if(c){const u=location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>c.textContent="Link copied",()=>prompt("Copy this link:",u))}});
dlg.addEventListener("close",()=>{document.title="Blood and Honey";if(by(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search);scrollTo({top:home,behavior:"instant"})});
addEventListener("hashchange",show);show();

const mb=$(".mood");
function mood(k){mb.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 $(".picks").innerHTML=`<p>${MOODS[k][1]}</p><ul>${MEN.filter(m=>m.moods.includes(k)&&m.id!=="patron").map(m=>`<li><button data-man="${m.id}"><img src="img/thumbs/${m.id}.jpg" width="240" height="240" alt="" loading="lazy"><span><b>${m.name}</b>${m.hook}</span></button></li>`).join("")}</ul>`}
for(const k in MOODS){const b=document.createElement("button");b.dataset.k=k;b.textContent=MOODS[k][0];b.onclick=()=>mood(k);mb.append(b)}mood("funny");

const NS="http://www.w3.org/2000/svg",ms=$("#mapsvg");
const press=(g,f)=>{g.setAttribute("role","button");g.setAttribute("tabindex","0");g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})};
function place(p){ms.querySelectorAll(".pin").forEach(g=>g.setAttribute("aria-pressed",g.dataset.id===p.id));
 const box=$(".place");box.innerHTML=`<h3>${p.name}</h3><p>${p.text}</p><div class="names">${p.who.map(w=>`<button data-man="${w}">${by(w).name}</button>`).join("")}</div>`;
 pic("scenes/"+p.id,src=>{if(ms.querySelector(`[data-id=${p.id}]`).getAttribute("aria-pressed")==="true"&&!box.querySelector("img")){const im=new Image;im.src=src;im.alt=p.name;box.prepend(im)}})}
for(const p of PLACES){const g=document.createElementNS(NS,"g");g.setAttribute("class","pin");g.dataset.id=p.id;g.setAttribute("aria-label",p.name);g.setAttribute("transform",`translate(${p.x} ${p.y})`);g.innerHTML='<circle r="22" fill="transparent"/><path d="M0-15l13 7.500v15L0 15-13 7.500v-15z"/>';press(g,()=>place(p));ms.append(g)}
place(PLACES[0]);

const ws=$("#websvg"),pos={};
MEN.forEach((m,i)=>{const a=(i/16)*Math.PI*2-Math.PI/2+Math.PI/16;pos[m.id]=[320+Math.cos(a)*252,312+Math.sin(a)*252]});
const seen=new Set;
for(const m of MEN)for(const k in m.ties){const key=[m.id,k].sort().join();if(seen.has(key))continue;seen.add(key);const l=document.createElementNS(NS,"path"),[x,y]=pos[m.id],[u,v]=pos[k];l.setAttribute("d",`M${x} ${y}Q320 312 ${u} ${v}`);l.setAttribute("class","tie");l.dataset.k=key;ws.append(l)}
const linked=(a,b)=>seen.has([a,b].sort().join());
for(const m of MEN){const g=document.createElementNS(NS,"g"),[x,y]=pos[m.id];g.setAttribute("class","node"+(m.side==="marble"?" m":""));g.dataset.id=m.id;g.setAttribute("aria-label",m.name);g.setAttribute("transform",`translate(${x} ${y})`);
 g.innerHTML=`<circle r="33"/><image href="img/thumbs/${m.id}.jpg" x="-29" y="-29" width="58" height="58" clip-path="circle(29px at 29px 29px)"/><circle class="rim" r="29"/><text y="55">${m.name.replace("The Bronze ","The ")}</text>`;press(g,()=>web(m));ws.append(g)}
function web(m){ws.querySelectorAll(".tie").forEach(l=>l.classList.toggle("on",l.dataset.k.split(",").includes(m.id)));
 ws.querySelectorAll(".node").forEach(g=>{g.classList.toggle("on",g.dataset.id===m.id);g.classList.toggle("dim",g.dataset.id!==m.id&&!linked(m.id,g.dataset.id))});
 const back=MEN.filter(o=>o.ties[m.id]&&!m.ties[o.id]);
 $(".webtext").innerHTML=`<h3>${m.name}</h3>${ties(m)}${back.length?`<p>Also mixed up with ${back.map(o=>`<button data-man="${o.id}" style="color:var(--honey);font-weight:700">${o.name}</button>`).join(", ")}.</p>`:""}`}
web(MEN[0]);

const sc=$(".secrets");SECRETS.forEach(s=>{const b=document.createElement("button");b.className="secret";b.setAttribute("aria-expanded","false");b.innerHTML=`<i class="seal" aria-hidden="true">${icon("bee")}</i><h3>${s.q}</h3><p class="cover">${s.w}. Tap to uncover it.</p><p class="truth">${s.a}</p>`;b.onclick=()=>b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");sc.append(b)});


// Ash starts to fall once you're past the map, and gets heavier towards the bottom.
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const c=$("#ash"),x=c.getContext("2d"),from=$("#map"),F=[];let W,H,k=0,on=0,last=0;
 const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();addEventListener("resize",size);
 for(let i=0;i<90;i++)F.push({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.4,v:.025+Math.random()*.05,p:Math.random()*6.3,e:i%9===0});
 const want=()=>{const a=from.offsetTop,b=document.documentElement.scrollHeight-H;k=Math.max(0,Math.min(1,(scrollY-a)/(b-a)));if(k>0&&!on){on=1;last=0;requestAnimationFrame(draw)}};
 function draw(t){const d=Math.min(.05,last?(t-last)/1000:0);last=t;x.clearRect(0,0,W,H);
  if(k<=0||dlg.open||document.hidden){on=0;return}
  F.slice(0,Math.ceil(k*F.length)).forEach(f=>{f.y+=(f.e?-1.3:1)*f.v*d;f.x+=Math.sin(t/1900+f.p)*.014*d;if(f.y>1.02)f.y=-.02;if(f.y<-.03)f.y=1.02;
   x.fillStyle=f.e?`rgba(255,${130+40*Math.sin(t/160+f.p)|0},50,.85)`:"rgba(214,204,196,.5)";x.beginPath();x.ellipse(f.x*W,f.y*H,f.r*(f.e?.6:1),f.r*(f.e?.6:.65),f.p+t/2600,0,7);x.fill()});
  requestAnimationFrame(draw)}
 addEventListener("scroll",want,{passive:true});dlg.addEventListener("close",want);document.addEventListener("visibilitychange",want);want()})();
