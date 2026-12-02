(() => {
const $ = s => document.querySelector(s);
const KEY = 'rf983-sentinel-v1';
let data = {works:[],cases:[]};
try { const saved = JSON.parse(localStorage.getItem(KEY)); if(saved && Array.isArray(saved.works) && Array.isArray(saved.cases)) data=saved; } catch {}
let filter = 'all';
const safe = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { toast('Could not save. Browser storage may be full or disabled.'); } };
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600);}
function stats(){ $('#statWorks').textContent=data.works.length;$('#statCases').textContent=data.cases.filter(x=>x.status!=='Resolved').length;$('#statResolved').textContent=data.cases.filter(x=>x.status==='Resolved').length;$('#workCount').textContent=data.works.length+' ITEMS'; }
function renderWorks(){
 const root=$('#worksList');
 if(!data.works.length){root.className='empty-state';root.innerHTML='<div class="empty-icon">◇</div><b>Your catalogue starts here</b><p>Add a title, type and reference link for each original work.</p>';return;}
 root.className='';root.innerHTML=data.works.map(w=>'<article class="item-row"><div><h3>'+safe(w.title)+'</h3><p>'+safe(w.notes||'No ownership notes added.')+'</p><div class="item-meta"><span class="pill">'+safe(w.type)+'</span><span class="pill">Added '+new Date(w.created).toLocaleDateString()+'</span>'+(w.url?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+safe(w.url)+'">Open reference ↗</a>':'')+'</div></div><div class="row-actions"><button class="tiny-btn" data-remove-work="'+w.id+'">Remove</button></div></article>').join('');
}
function renderCases(){
 const root=$('#casesList'), list=data.cases.filter(c=>filter==='all'||c.status===filter);
 if(!list.length){root.className='empty-state';root.innerHTML='<div class="empty-icon">⌕</div><b>'+(data.cases.length?'No findings in this filter':'No findings logged')+'</b><p>Record the source URL and what you observed when you spot a possible unauthorised use.</p>';return;}
 root.className='';root.innerHTML=list.map(c=>'<article class="item-row"><div><h3>'+safe(c.title)+'</h3><p>'+safe(c.notes||'No review notes added.')+'</p><div class="item-meta"><span class="pill '+safe(c.status)+'">'+safe(c.status)+'</span>'+(c.work?'<span class="pill">Work: '+safe(data.works.find(w=>w.id===c.work)?.title||'Removed work')+'</span>':'')+'<span class="pill">Logged '+new Date(c.created).toLocaleDateString()+'</span>'+(c.url?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+safe(c.url)+'">Open source ↗</a>':'')+'</div></div><div class="row-actions"><select aria-label="Update status" data-status="'+c.id+'" class="status-select"><option '+(c.status==='Open'?'selected':'')+'>Open</option><option '+(c.status==='Reviewing'?'selected':'')+'>Reviewing</option><option '+(c.status==='Resolved'?'selected':'')+'>Resolved</option></select><button class="tiny-btn" data-remove-case="'+c.id+'">Delete</button></div></article>').join('');
}
function refresh(){stats();renderWorks();renderCases();}
function openDialog(id){const d=$(id);if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}
function closeDialog(d){d.close();}
$('#addWorkBtn').addEventListener('click',()=>openDialog('#workDialog'));
$('#addCaseBtn').addEventListener('click',()=>{const sel=$('#caseForm select[name=work]');sel.innerHTML='<option value="">Not linked yet</option>'+data.works.map(w=>'<option value="'+w.id+'">'+safe(w.title)+'</option>').join('');openDialog('#caseDialog');});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeDialog(b.closest('dialog'))));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));
$('#workForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);data.works.unshift({id:crypto.randomUUID(),title:f.get('title').trim(),type:f.get('type'),url:f.get('url').trim(),notes:f.get('notes').trim(),created:Date.now()});persist();refresh();e.currentTarget.reset();closeDialog($('#workDialog'));toast('Original work added to your catalogue.');});
$('#caseForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);data.cases.unshift({id:crypto.randomUUID(),title:f.get('title').trim(),work:f.get('work'),url:f.get('url').trim(),status:f.get('status'),notes:f.get('notes').trim(),created:Date.now()});persist();refresh();e.currentTarget.reset();closeDialog($('#caseDialog'));toast('Finding saved to your case log.');});
document.addEventListener('click',e=>{const w=e.target.closest('[data-remove-work]');if(w){const id=w.dataset.removeWork;if(confirm('Remove this work from the local catalogue? Related case records will remain.')){data.works=data.works.filter(x=>x.id!==id);persist();refresh();toast('Work removed.');}}const c=e.target.closest('[data-remove-case]');if(c){if(confirm('Delete this finding from the local case log?')){data.cases=data.cases.filter(x=>x.id!==c.dataset.removeCase);persist();refresh();toast('Finding deleted.');}}});
document.addEventListener('change',e=>{if(e.target.matches('[data-status]')){const c=data.cases.find(x=>x.id===e.target.dataset.status);if(c){c.status=e.target.value;persist();refresh();toast('Case status updated.');}}});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderCases();}));
$('#themeBtn').addEventListener('click',()=>{document.body.classList.toggle('high-contrast');toast('Display preference toggled.');});
$('#year').textContent=new Date().getFullYear();
refresh();
})();