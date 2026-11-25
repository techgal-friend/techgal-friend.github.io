// Shared helpers for every page.
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function loadJSON(u){return fetch(u,{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})}
function getDone(id){try{return JSON.parse(localStorage.getItem('rs-'+id)||'{}')||{}}catch(e){return {}}}
function setDone(id,d){try{localStorage.setItem('rs-'+id,JSON.stringify(d))}catch(e){}}
// Saved completion share (0..1), or null if never started. Total topics is stored alongside.
function progressOf(id){const d=getDone(id),n=Object.keys(d).filter(k=>k!=='_total'&&d[k]).length;if(!n||!d._total)return null;return n/d._total}
