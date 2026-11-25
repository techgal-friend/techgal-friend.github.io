// Renders any roadmap in data/<id>.json as a metro map. Open as roadmap.html?r=<id>#<station-id>
{
const id=new URLSearchParams(location.search).get('r')||'devops-2027';
const $=s=>document.getElementById(s);
const fig=$('fig'),svg=$('map'),panel=$('panel');
const col=q=>`var(--q${q%6})`;
let R=null,P=[],done=getDone(id),cur=0;
const key=(p,i)=>p.id+'-'+i;
const frac=p=>p.topics.filter((_,i)=>done[key(p,i)]).length/p.topics.length;
const save=()=>{done._total=P.reduce((a,p)=>a+p.topics.length,0);setDone(id,done)};

function pts(W){
 const n=P.length;
 if(W<640){fig.style.height=(40+(n-1)*66+50)+'px';return P.map((_,i)=>({x:40,y:36+i*66,lab:'r'}))}
 const per=n<=6?n:Math.ceil(n/2),two=n>6;fig.style.height=two?'360px':'160px';
 const m=70,r=W-m-(two?36:70),xs=[...Array(per)].map((_,i)=>per<2?W/2:m+i*(r-m)/(per-1));
 return P.map((_,i)=>i<per?{x:xs[i],y:96,lab:'t'}:{x:xs[per-1-(i-per)],y:270,lab:'b'});
}
function draw(){
 const W=svg.clientWidth;if(!W||!P.length)return;const S=pts(W);let h='';
 for(let i=0;i<P.length-1;i++){const a=S[i],b=S[i+1],c=col(P[i+1].phase);
  if(a.y!==b.y&&a.x===b.x&&a.lab!=='r'){const Rr=87,xr=a.x+36;h+=`<path d="M${a.x} ${a.y}H${xr-Rr/2}A${Rr/2} ${Rr/2} 0 0 1 ${xr} ${a.y+Rr/2}V${b.y-Rr/2}A${Rr/2} ${Rr/2} 0 0 1 ${xr-Rr/2} ${b.y}H${b.x}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`}
  else h+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`}
 S.forEach((s,i)=>{const p=P[i],f=frac(p),sel=i===cur,Rd=sel?19:15,C=2*Math.PI*(Rd-4),c=col(p.phase);
  const lx=s.lab==='r'?s.x+32:s.x,anc=s.lab==='r'?'start':'middle',ly=s.lab==='t'?s.y-50:s.lab==='b'?s.y+38:s.y-4;
  const sub=W<640?p.label:(p.tag||String(p.label).slice(0,3));
  h+=`<g class="st" tabindex="0" role="button" aria-label="${esc(p.label)}: ${esc(p.title)}, ${Math.round(f*100)}% done" data-i="${i}">
  <circle cx="${s.x}" cy="${s.y}" r="${Rd+8}" fill="transparent"/>
  <circle class="halo" cx="${s.x}" cy="${s.y}" r="${Rd}" fill="var(--bg)" stroke="${sel?c:'var(--ink)'}" stroke-width="${sel?6:4}"/>
  ${f>=1?`<circle cx="${s.x}" cy="${s.y}" r="${Rd-6}" fill="${c}"/>`:`<circle class="ring" cx="${s.x}" cy="${s.y}" r="${Rd-4}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-f)}" transform="rotate(-90 ${s.x} ${s.y})"/>`}
  <text x="${lx}" y="${ly}" text-anchor="${anc}" font-weight="800" font-size="${sel?16:15}" fill="var(--ink)">${esc(p.short)}</text>
  <text x="${lx}" y="${ly+18}" text-anchor="${anc}" font-size="13" fill="var(--mut)">${esc(sub)} · ${Math.round(f*100)}%</text></g>`});
 svg.innerHTML=h;
}
function stats(){
 const tot=P.reduce((a,p)=>a+p.topics.length,0),n=P.reduce((a,p)=>a+p.topics.filter((_,i)=>done[key(p,i)]).length,0);
 $('pct').textContent=Math.round(n/tot*100)+'%';$('cnt').textContent=`${n} of ${tot} topics done`;
 $('bar').innerHTML=R.phases.map((_,q)=>{const c=P.filter(p=>p.phase===q).reduce((a,p)=>a+p.topics.filter((_,i)=>done[key(p,i)]).length,0);return `<i style="width:${c/tot*100}%;background:${col(q)}"></i>`}).join('');
}
function show(){
 const p=P[cur],last=P.length-1;panel.style.setProperty('--c',col(p.phase));
 panel.innerHTML=`<div class="meta"><span class="chip c">${esc(p.label)}</span><span class="chip">${esc(R.phases[p.phase])}</span>${p.duration?`<span class="chip">${esc(p.duration)}</span>`:''}${p.cert?`<span class="chip">Cert: ${esc(p.cert)}</span>`:''}</div>
 <h2>${esc(p.title)}</h2><p class="why">${esc(p.why)}</p>
 <div class="cols"><div><h3>Topics to master</h3><ul class="todo">${p.topics.map((t,i)=>`<li><label><input type="checkbox" data-k="${esc(key(p,i))}" ${done[key(p,i)]?'checked':''}><span>${esc(t)}</span></label>${(p.learn||[])[i]?`<a class="learn" href="${esc(p.learn[i])}"${/^https?:/.test(p.learn[i])?' target="_blank" rel="noopener"':''} aria-label="Learn: ${esc(t)}">Learn</a>`:''}</li>`).join('')}</ul></div>
 <div>${p.project?`<div class="box"><h3>Build this</h3><p>${esc(p.project)}</p></div>`:''}${(p.resources||[]).length?`<div class="box"><h3>Best free resources</h3><ul class="res">${p.resources.map(r=>`<li><a href="${esc(r.url)}"${/^https?:/.test(r.url)?' target="_blank" rel="noopener"':''}>${esc(r.name)}</a>${r.note?`<small>${esc(r.note)}</small>`:''}</li>`).join('')}</ul></div>`:''}</div></div>
 <div class="nav"><button type="button" data-go="-1" ${cur?'':'disabled'}>Previous${cur?': '+esc(P[cur-1].short):''}</button><button type="button" class="solid" data-go="1" ${cur<last?'':'disabled'}>${cur<last?'Next station: '+esc(P[cur+1].short):'Final station'}</button></div>`;
}
function go(i,scroll){cur=Math.max(0,Math.min(P.length-1,i));try{history.replaceState(null,'','#'+P[cur].id)}catch(e){}draw();show();if(scroll)panel.scrollIntoView({behavior:'smooth',block:'start'})}

svg.addEventListener('click',e=>{const g=e.target.closest('.st');if(g)go(+g.dataset.i,true)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.st');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go(+g.dataset.i,true)}});
panel.addEventListener('change',e=>{const c=e.target;if(c.dataset.k){if(c.checked)done[c.dataset.k]=true;else delete done[c.dataset.k];save();stats();draw()}});
panel.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(cur+ +b.dataset.go,false)});
const rb=$('reset');let arm=false;
rb.addEventListener('click',()=>{if(!arm){arm=true;rb.textContent='Tap again to erase all ticks';setTimeout(()=>{arm=false;rb.textContent='Reset my progress'},4000);return}done={};setDone(id,done);stats();show();draw();arm=false;rb.textContent='Progress reset'});
const sb=$('share');
sb.addEventListener('click',()=>{navigator.clipboard.writeText(location.href.split('#')[0]).then(()=>{sb.textContent='Link copied'},()=>{sb.textContent='Copy from address bar'});setTimeout(()=>sb.textContent='Copy link',2500)});
// Progress codes: "<roadmap-id>:" + one base-36 bitmask per station, joined by dots.
const msg=t=>{$('codemsg').textContent=t};
const makeCode=()=>id+':'+P.map(p=>p.topics.reduce((m,_,i)=>done[key(p,i)]?m+2**i:m,0).toString(36)).join('.');
$('copycode').addEventListener('click',()=>{
 const c=makeCode(),o=$('codeout');o.value=c;o.hidden=false;
 navigator.clipboard.writeText(c).then(()=>msg('Code copied. Paste it on your other device or browser.'),()=>{o.select();msg('Copy the code shown above.')});
});
$('loadcode').addEventListener('click',()=>{
 const raw=$('codein').value.trim(),i=raw.lastIndexOf(':');
 if(i<0||raw.slice(0,i)!==id){msg(raw?'That code is for a different roadmap, or it is incomplete.':'Paste a code first.');return}
 const parts=raw.slice(i+1).split('.');
 if(parts.length!==P.length||parts.some(x=>!/^[0-9a-z]+$/.test(x))){msg('That code does not look right. Copy it again and retry.');return}
 done={};P.forEach((p,j)=>{const m=parseInt(parts[j],36);p.topics.forEach((_,t)=>{if(Math.floor(m/2**t)%2)done[key(p,t)]=true})});
 save();stats();show();draw();$('codein').value='';msg('Progress loaded.');
});
if(/Instagram|FBAN|FBAV/.test(navigator.userAgent))$('igtip').hidden=false;
const fromHash=()=>{const i=P.findIndex(p=>p.id===location.hash.slice(1));if(i>=0)go(i,false)};
window.addEventListener('hashchange',fromHash);
const ro=new ResizeObserver(draw);ro.observe(svg);

Promise.all([loadJSON('data/roadmaps.json').catch(()=>null),loadJSON('data/'+encodeURIComponent(id)+'.json')]).then(([site,r])=>{
 R=r;P=r.stations;
 if(site){document.querySelectorAll('.sn').forEach(e=>e.textContent=site.siteName)}
 document.title=r.title+(site?' | '+site.siteName:'');
 $('title').textContent=r.title;$('intro').textContent=r.intro||'';if(r.checked)$('checked').textContent='Facts and certifications checked '+r.checked+'. Exams and laws change; confirm on official pages before booking.';
 $('legend').innerHTML=r.phases.map((n,i)=>`<span style="--c:${col(i)}">${esc(n)}</span>`).join('');
 $('sections').innerHTML=(r.sections||[]).map((s,j)=>`<section class="band${j%2?' alt':''}"><div class="wrap"><h2>${esc(s.title)}</h2>${s.intro?`<p class="lede">${esc(s.intro)}</p>`:''}<div class="grid3">${s.tiles.map((t,i)=>`<div class="tile" style="--c:${col(i)}"><h3>${esc(t.h)}</h3><p>${esc(t.p)}</p></div>`).join('')}</div></div></section>`).join('');
 save();stats();show();draw();fromHash();
}).catch(()=>{$('title').textContent='Roadmap not found';$('intro').textContent='This roadmap does not exist yet, or the page was opened straight from your computer instead of a web host.';fig.hidden=true;panel.hidden=true});
}
