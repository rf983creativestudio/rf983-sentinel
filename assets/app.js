(() => {
const $ = s => document.querySelector(s);
const KEY = 'rf983-sentinel-v1';
let data = {works:[],cases:[],activity:[],evidence:[],profiles:[]};
try { const saved = JSON.parse(localStorage.getItem(KEY)); if(saved && Array.isArray(saved.works) && Array.isArray(saved.cases)) data={...saved,activity:Array.isArray(saved.activity)?saved.activity:[],evidence:Array.isArray(saved.evidence)?saved.evidence:[],profiles:Array.isArray(saved.profiles)?saved.profiles:[]}; } catch {}

const profileSeed=[
{id:'rf983-productions',name:'RF983 PRODUCTIONS',tagline:'Where Music Meets Emotions.',type:'Music and production brand',description:'Music and creative production identity.',priority:'Normal',assets:'Music, audio recordings, videos, artwork, logos',notes:'',links:[{label:'Official Website',url:'',state:'nil'},{label:'YouTube',url:'https://www.youtube.com/@RF983Productions',state:'provided'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'Other Links',url:'',state:'nil'}]},
{id:'railfan983',name:'RAILFAN983',tagline:'𝙁𝙪𝙚𝙡𝙞𝙣𝙜 𝙔𝙤𝙪𝙧 𝙋𝙖𝙨𝙨𝙞𝙤𝙣 𝙛𝙤𝙧 𝙏𝙧𝙖𝙞𝙣𝙨',type:'Railway media brand',description:'Railway-focused media and community identity.',priority:'Normal',assets:'Videos, photographs, thumbnails, graphics, written content, logos',notes:'All links in this profile were supplied in the owner’s latest link collection.',links:[{label:'Official Website',url:'https://sites.google.com/view/railfan983',state:'provided'},{label:'YouTube',url:'https://www.youtube.com/@Railfan983',state:'provided'},{label:'Instagram',url:'https://www.instagram.com/railfan983',state:'provided'},{label:'Facebook',url:'',state:'nil'},{label:'WhatsApp Broadcast Channel',url:'https://whatsapp.com/channel/0029VaiM9skIHphEgtMD4q0I',state:'provided'}]},
{id:'railfan983-2',name:'RAILFAN983 2.0',tagline:'Not yet established',type:'Railway media brand',description:'Separate second-generation Railfan983 identity.',priority:'Normal',assets:'Videos, photographs, graphics, logos, written content',notes:'',links:[{label:'Official Website',url:'',state:'nil'},{label:'YouTube',url:'https://www.youtube.com/@Railfan9832.0',state:'provided'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'Other Links',url:'',state:'nil'}]},
{id:'mazhaframe',name:'MAZHAFRAME STUDIOS',tagline:'Not yet established',type:'Studio / creative brand',description:'Creative studio identity.',priority:'Normal',assets:'Photography, videos, artwork, graphics, logos',notes:'',links:[{label:'Official Website',url:'',state:'nil'},{label:'YouTube',url:'https://www.youtube.com/@MazhaFrame_Studios',state:'provided'},{label:'Instagram',url:'https://www.instagram.com/mazhaframe_studios?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',state:'provided'},{label:'Facebook',url:'',state:'nil'},{label:'Other Links',url:'',state:'nil'}]},
{id:'cocora',name:'COCORA',tagline:'Nature, Shaped for You.',type:'Coconut-shell products brand',description:'A natural products brand from Kerala, India.',priority:'Normal',assets:'Brand name, logo, product photographs, product descriptions, website content, packaging designs',notes:'',links:[{label:'Official Website',url:'https://cocora-store.cocora1975.workers.dev/',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'Other Links',url:'',state:'nil'}]},
{id:'rf983-creative-studio',name:'RF983 CREATIVE STUDIO',tagline:'Creativity. Technology. Impact.',type:'Digital creative agency',description:'Digital creative studio and agency identity.',priority:'Normal',assets:'Website, logos, portfolio projects, graphics, written content, software, videos',notes:'',links:[{label:'Official Website',url:'https://rf983creativestudio.github.io/rf983creativestudio/index.html',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/rf983creativestudio/tree/main',state:'provided'},{label:'Other Links',url:'',state:'nil'}]},
{id:'apostoria',name:'APOSTORIA',tagline:'What Is the World Worth Without the Soul?',type:'Christian knowledge platform',description:'Christianity-focused knowledge and educational platform.',priority:'Normal',assets:'Website, articles, biographies, research, Bible resources, graphics, software',notes:'',links:[{label:'Official Website',url:'https://rf983creativestudio.github.io/APOSTORIA/index.html#explore',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/APOSTORIA',state:'provided'},{label:'Other Links',url:'',state:'nil'}]},
{id:'rf983-sentinel',name:'RF983 SENTINEL',tagline:'Not yet established',type:'Digital asset protection workspace',description:'Private-use workspace for cataloguing creative assets, evidence and possible misuse.',priority:'High',assets:'Source code, interface design, documentation, brand identity, data schemas',notes:'',links:[{label:'Official Website',url:'https://rf983creativestudio.github.io/rf983-sentinel/',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/rf983-sentinel',state:'provided'},{label:'Other Links',url:'',state:'nil'}]},
{id:'rf983-string-art-studio',name:'RF983 STRING ART STUDIO',tagline:'Not yet established',type:'Creative software / string art',description:'String-art creation software project.',priority:'Normal',assets:'Source code, algorithms, generated artwork, UI design, logos, documentation',notes:'',links:[{label:'Official Website',url:'https://rf983creativestudio.github.io/rf983-string-art-studio/',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/rf983-string-art-studio',state:'provided'},{label:'Other Links',url:'',state:'nil'}]},
{id:'rf983-motion',name:'RF983 MOTION',tagline:'Not yet established',type:'AI video creation project',description:'RF983 video-generation platform and supporting services.',priority:'Normal',assets:'Source code, video outputs, model configurations, interface design, documentation, logos',notes:'',links:[{label:'Official Website (GitHub Pages)',url:'https://rf983creativestudio.github.io/rf983-motion/',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/rf983-motion',state:'provided'},{label:'Other Links',url:'',state:'nil'}]},
{id:'rf983-orbit',name:'RF983 ORBIT',tagline:'Your Gateway to a World of Possibilities',type:'Digital universe / discovery platform',description:'A digital universe bringing together discovery, technology, exploration, learning, play and tools.',priority:'Normal',assets:'Website, source code, interface design, graphics, written content, tools and software',notes:'Added from the owner’s latest link collection.',links:[{label:'Official Website',url:'https://rf983creativestudio.github.io/rf983-orbit/',state:'provided'},{label:'GitHub Repository',url:'https://github.com/rf983creativestudio/rf983-orbit',state:'provided'},{label:'YouTube',url:'',state:'nil'},{label:'Instagram',url:'',state:'nil'},{label:'Facebook',url:'',state:'nil'},{label:'Other Links',url:'',state:'nil'}]}
];
const savedProfiles=Array.isArray(data.profiles)?data.profiles:[];
data.profiles=profileSeed.map(seed=>{const saved=savedProfiles.find(p=>p.id===seed.id);if(!saved)return {...seed,links:seed.links.map(l=>({...l}))};const extras=(Array.isArray(saved.links)?saved.links:[]).filter(l=>!seed.links.some(s=>s.label===l.label));return {...seed,...saved,links:[...seed.links.map(l=>({...l})),...extras]};});
function brandName(id){return data.profiles.find(p=>p.id===id)?.name||'Unassigned';}
function renderPortfolio(query=''){const root=$('#portfolioGrid');if(!root)return;const q=query.trim().toLowerCase();const matches=data.profiles.filter(p=>(p.name+' '+p.tagline+' '+p.type+' '+(p.description||'')+' '+(p.links||[]).map(l=>l.label+' '+l.url).join(' ')).toLowerCase().includes(q));root.innerHTML=matches.length?matches.map(p=>{const works=data.works.filter(w=>w.brandId===p.id).length,cases=data.cases.filter(c=>c.brandId===p.id).length;return '<article class="portfolio-card"><div class="portfolio-card-top"><span class="portfolio-index">'+String(data.profiles.indexOf(p)+1).padStart(2,'0')+'</span><span class="registry-state">'+safe(p.priority||'NOT SET').toUpperCase()+'</span></div><h3>'+safe(p.name)+'</h3><p class="portfolio-tagline">'+safe(p.tagline||'Tagline not set')+'</p><span class="portfolio-type">'+safe(p.type)+'</span><div class="brand-metrics"><span><b>'+works+'</b> WORKS</span><span><b>'+cases+'</b> CASES</span><span><b>'+(p.links||[]).filter(l=>l.url).length+'</b> LINKS</span></div><div class="portfolio-links">'+(p.links||[]).filter(l=>l.url).map(l=>'<a href="'+safe(l.url)+'" target="_blank" rel="noopener noreferrer">'+safe(l.label)+' ↗</a>').join('')+'</div><div class="profile-card-foot"><span>'+safe(p.assets||'Asset categories not set')+'</span><button class="tiny-btn" data-edit-profile="'+safe(p.id)+'">Manage profile</button></div></article>';}).join(''):'<div class="empty-state portfolio-empty">No brand profiles match that search.</div>';}

let filter = 'all';
const safe = value => String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { toast('Could not save. Browser storage may be full or disabled.'); } };
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600);}
function stats(){ $('#statWorks').textContent=data.works.length;$('#statCases').textContent=data.cases.filter(x=>x.status!=='Resolved').length;$('#statResolved').textContent=data.cases.filter(x=>x.status==='Resolved').length;$('#workCount').textContent=data.works.length+' ITEMS'; }
function renderWorks(){
 const root=$('#worksList');
 if(!data.works.length){root.className='empty-state';root.innerHTML='<div class="empty-icon">◇</div><b>Your catalogue starts here</b><p>Add a title, type and reference link for each original work.</p>';return;}
 root.className='';root.innerHTML=data.works.map(w=>'<article class="item-row"><div><h3>'+safe(w.title)+'</h3><p>'+safe(w.notes||'No ownership notes added.')+'</p><div class="item-meta"><span class="pill">'+safe(w.type)+'</span><span class="pill brand-pill">'+safe(brandName(w.brandId))+'</span><span class="pill">Added '+new Date(w.created).toLocaleDateString()+'</span>'+(w.url?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+safe(w.url)+'">Open reference ↗</a>':'')+'</div></div><div class="row-actions"><button class="tiny-btn" data-remove-work="'+w.id+'">Remove</button></div></article>').join('');
}
function renderCases(){
 const root=$('#casesList'), list=data.cases.filter(c=>filter==='all'||c.status===filter);
 if(!list.length){root.className='empty-state';root.innerHTML='<div class="empty-icon">⌕</div><b>'+(data.cases.length?'No findings in this filter':'No findings logged')+'</b><p>Record the source URL and what you observed when you spot a possible unauthorised use.</p>';return;}
 root.className='';root.innerHTML=list.map(c=>'<article class="item-row"><div><h3>'+safe(c.title)+'</h3><p>'+safe(c.notes||'No review notes added.')+'</p><div class="item-meta"><span class="pill '+safe(c.status)+'">'+safe(c.status)+'</span>'+(c.work?'<span class="pill">Work: '+safe(data.works.find(w=>w.id===c.work)?.title||'Removed work')+'</span>':'')+'<span class="pill">Logged '+new Date(c.created).toLocaleDateString()+'</span>'+(c.url?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+safe(c.url)+'">Open source ↗</a>':'')+'</div></div><div class="row-actions"><select aria-label="Update status" data-status="'+c.id+'" class="status-select"><option '+(c.status==='Open'?'selected':'')+'>Open</option><option '+(c.status==='Reviewing'?'selected':'')+'>Reviewing</option><option '+(c.status==='Resolved'?'selected':'')+'>Resolved</option></select><button class="tiny-btn" data-remove-case="'+c.id+'">Delete</button></div></article>').join('');
}
function refresh(){stats();renderWorks();renderCases();renderActivity();renderEvidence();}
function openDialog(id){const d=$(id);if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');}
function closeDialog(d){d.close();}
function fillBrandSelect(select){select.innerHTML='<option value="">Unassigned / not linked</option>'+data.profiles.map(p=>'<option value="'+safe(p.id)+'">'+safe(p.name)+'</option>').join('');}
$('#addWorkBtn').addEventListener('click',()=>{fillBrandSelect($('#workForm select[name=brandId]'));openDialog('#workDialog');});
$('#addCaseBtn').addEventListener('click',()=>{const sel=$('#caseForm select[name=work]');sel.innerHTML='<option value="">Not linked yet</option>'+data.works.map(w=>'<option value="'+w.id+'">'+safe(w.title)+'</option>').join('');fillBrandSelect($('#caseForm select[name=brandId]'));openDialog('#caseDialog');});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeDialog(b.closest('dialog'))));
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close();}));
$('#workForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);data.works.unshift({id:crypto.randomUUID(),brandId:f.get('brandId')||'',title:f.get('title').trim(),type:f.get('type'),url:f.get('url').trim(),notes:f.get('notes').trim(),created:Date.now()});logActivity('Work registered',f.get('title').trim());persist();refresh();e.currentTarget.reset();closeDialog($('#workDialog'));toast('Original work added to your catalogue.');});
$('#caseForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const linkedWork=data.works.find(w=>w.id===f.get('work'));data.cases.unshift({id:crypto.randomUUID(),brandId:f.get('brandId')||(linkedWork?.brandId||''),title:f.get('title').trim(),work:f.get('work'),url:f.get('url').trim(),status:f.get('status'),notes:f.get('notes').trim(),created:Date.now()});logActivity('Finding logged',f.get('title').trim());persist();refresh();e.currentTarget.reset();closeDialog($('#caseDialog'));toast('Finding saved to your case log.');});
document.addEventListener('click',e=>{const ev=e.target.closest('[data-delete-evidence]');if(ev&&confirm('Delete this evidence index record? The original file is not affected.')){const item=data.evidence.find(x=>x.id===ev.dataset.deleteEvidence);data.evidence=data.evidence.filter(x=>x.id!==ev.dataset.deleteEvidence);logActivity('Evidence record deleted',item?.title||'');persist();refresh();toast('Evidence record deleted.');}const w=e.target.closest('[data-remove-work]');if(w){const id=w.dataset.removeWork;if(confirm('Remove this work from the local catalogue? Related case records will remain.')){data.works=data.works.filter(x=>x.id!==id);persist();refresh();toast('Work removed.');}}const c=e.target.closest('[data-remove-case]');if(c){if(confirm('Delete this finding from the local case log?')){data.cases=data.cases.filter(x=>x.id!==c.dataset.removeCase);persist();refresh();toast('Finding deleted.');}}});
document.addEventListener('change',e=>{if(e.target.matches('[data-status]')){const c=data.cases.find(x=>x.id===e.target.dataset.status);if(c){c.status=e.target.value;logActivity('Case status changed',c.title+' → '+c.status);persist();refresh();toast('Case status updated.');}}});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderCases();}));
$('#themeBtn').addEventListener('click',()=>{document.body.classList.toggle('high-contrast');toast('Display preference toggled.');});
$('#year').textContent=new Date().getFullYear();\nsetupProfiles();
renderPortfolio();
$('#portfolioSearch').addEventListener('input',e=>renderPortfolio(e.target.value));
setupBackup();
setupFindingsDashboard();
setupBackendStatus();
setupEvidence();
refresh();

function logActivity(action,detail){data.activity.unshift({action,detail:String(detail||''),at:Date.now()});data.activity=data.activity.slice(0,100);}
function renderActivity(){const root=$('#activityList');if(!root)return;root.innerHTML=data.activity.length?data.activity.slice(0,8).map(a=>'<div class="activity-row"><b>'+safe(a.action)+'</b><small>'+safe(a.detail)+' · '+new Date(a.at).toLocaleString()+'</small></div>').join(''):'<p class="activity-empty">Your recent changes will appear here.</p>';}
function exportBackup(){const payload={format:'RF983-SENTINEL-BACKUP',version:2,exportedAt:new Date().toISOString(),data};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='rf983-sentinel-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();URL.revokeObjectURL(url);toast('Backup downloaded. Keep it somewhere safe.');}
function importBackup(e){const file=e.target.files&&e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const p=JSON.parse(reader.result);if(p.format!=='RF983-SENTINEL-BACKUP'||![1,2].includes(p.version)||!Array.isArray(p.data.works)||!Array.isArray(p.data.cases))throw Error();if(!confirm('Restore this backup? Current browser records will be replaced. Export them first if needed.'))return;data={works:p.data.works,cases:p.data.cases,activity:Array.isArray(p.data.activity)?p.data.activity:[],evidence:Array.isArray(p.data.evidence)?p.data.evidence:[],profiles:Array.isArray(p.data.profiles)?p.data.profiles:profileSeed.map(x=>({...x,links:x.links.map(l=>({...l}))}))};logActivity('Backup restored',file.name);persist();refresh();toast('Backup restored.');}catch{toast('Invalid SENTINEL backup file.');}finally{e.target.value='';}};reader.readAsText(file);}

function renderEvidence(){const root=$('#evidenceList');if(!root)return;if(!data.evidence.length){root.className='empty-state';root.innerHTML='<div class="empty-icon">⌑</div><b>No evidence records yet</b><p>Link evidence to a finding and preserve original files separately.</p>';return;}root.className='';root.innerHTML=data.evidence.slice().sort((a,b)=>b.created-a.created).map(v=>'<article class="item-row"><div><h3>'+safe(v.title)+'</h3><p>'+safe(v.notes||'No notes added.')+'</p><div class="item-meta"><span class="pill">'+safe(v.type)+'</span><span class="pill">Case: '+safe(data.cases.find(c=>c.id===v.caseId)?.title||'Case unavailable')+'</span><span class="pill">Recorded '+new Date(v.created).toLocaleString()+'</span>'+(v.observedAt?'<span class="pill">Observed '+safe(v.observedAt.replace('T',' '))+'</span>':'')+(v.fileRef?'<span class="pill">File: '+safe(v.fileRef)+'</span>':'')+(v.url?'<a class="pill" target="_blank" rel="noopener noreferrer" href="'+safe(v.url)+'">Open source ↗</a>':'')+'</div></div><div class="row-actions"><button class="tiny-btn" data-delete-evidence="'+v.id+'">Delete</button></div></article>').join('');}
function setupEvidence(){$('#addEvidenceBtn').addEventListener('click',()=>{const sel=$('#evidenceForm select[name=caseId]');sel.innerHTML='<option value="">Choose a finding</option>'+data.cases.map(c=>'<option value="'+c.id+'">'+safe(c.title)+'</option>').join('');if(!data.cases.length){toast('Log a finding before adding evidence.');return;}openDialog('#evidenceDialog');});$('#evidenceForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const record={id:crypto.randomUUID(),caseId:f.get('caseId'),title:f.get('title').trim(),type:f.get('type'),url:f.get('url').trim(),observedAt:f.get('observedAt'),fileRef:f.get('fileRef').trim(),notes:f.get('notes').trim(),created:Date.now()};data.evidence.unshift(record);logActivity('Evidence record added',record.title);persist();refresh();e.currentTarget.reset();closeDialog($('#evidenceDialog'));toast('Evidence record added.');});}

function setupProfiles(){
 const form=$('#profileForm');
 function linkText(links){return links.map(l=>l.url?l.label+' | '+l.url:l.label+' | '+(l.state==='nil'?'NIL':'NOT SUPPLIED')).join(String.fromCharCode(10));}
 function parseLinks(value){return value.split(String.fromCharCode(10)).map(line=>line.trim()).filter(Boolean).map(line=>{const parts=line.split('|');const label=(parts.shift()||'Other').trim();const entry=parts.join('|').trim();if(entry.toUpperCase()==='NIL')return {label,url:'',state:'nil'};if(entry.toUpperCase()==='NOT SUPPLIED'||!entry)return {label,url:'',state:'not-supplied'};let url=entry;if(!url.toLowerCase().startsWith('http://')&&!url.toLowerCase().startsWith('https://'))url='https://'+url;return {label,url,state:'provided'};});}
 function edit(id){const p=data.profiles.find(x=>x.id===id);if(!p)return;form.elements.id.value=p.id;form.elements.tagline.value=p.tagline==='Not yet established'?'':p.tagline;form.elements.description.value=p.description||'';form.elements.links.value=linkText(p.links||[]);form.elements.assets.value=p.assets||'';form.elements.priority.value=p.priority||'Not set';form.elements.notes.value=p.notes||'';$('#profileDialogTitle').textContent='Manage '+p.name;openDialog('#profileDialog');}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-edit-profile]');if(b)edit(b.dataset.editProfile);});
 form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const p=data.profiles.find(x=>x.id===f.get('id'));if(!p)return;p.tagline=f.get('tagline').trim()||'Not yet established';p.description=f.get('description').trim();p.links=parseLinks(f.get('links'));p.assets=f.get('assets').trim();p.priority=f.get('priority');p.notes=f.get('notes').trim();logActivity('Brand profile updated',p.name);persist();renderPortfolio($('#portfolioSearch').value);closeDialog($('#profileDialog'));toast('Brand profile saved on this browser.');});
}


function setupFindingsDashboard(){
 const section=document.createElement('section');
 section.className='section';
 section.id='automatedFindings';
 section.innerHTML='<div class="section-heading"><div><div class="eyebrow">05 — AUTOMATED DISCOVERY</div><h2>Detection review queue</h2><p>Public YouTube search candidates. A match is an investigation lead, not proof of copying.</p></div><button class="outline-btn" id="refreshFindings">↻ Refresh findings</button></div><div class="filters" id="findingFilters"><button class="filter active" data-finding-filter="all">All candidates</button><button class="filter" data-finding-filter="high">High confidence</button><button class="filter" data-finding-filter="exact">Exact tagline</button><button class="filter" data-finding-filter="pending">Needs review</button></div><div class="panel"><div class="panel-head"><div><b id="findingQueueState">Loading detection results…</b><small id="findingQueueMessage">Retrieving the latest database records.</small></div><span class="count" id="findingQueueCount">LOADING</span></div><div id="automatedFindingsList" class="findings-list"><div class="empty-state">Connecting to the findings database…</div></div></div>';
 const anchor=document.querySelector('#backendConnection')||document.querySelector('#cases');
 if(anchor) anchor.before(section); else $('.stats').after(section);
 let findings=[], active='pending', ownerToken='';
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 const validUrl=value=>{try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:'';}catch{return '';}};
 const statusLabel=s=>({needs_review:'Needs review',relevant:'Relevant',false_positive:'False positive',official:'Official account/content',suspicious:'Suspicious — investigate',confirmed:'Confirmed by owner'}[s]||s||'Needs review');
 function render(){
  const list=findings.filter(f=>{
   if(active==='high')return Number(f.confidence)>=0.8;
   if(active==='exact')return f.match_type==='exact_tagline';
   if(active==='pending')return !f.review_status||f.review_status==='needs_review';
   return true;
  });
  set('findingQueueCount',list.length+' SHOWN');
  const root=$('#automatedFindingsList');
  if(!list.length){root.innerHTML='<div class="empty-state"><b>No candidates in this filter.</b><p>Try another filter or refresh the queue.</p></div>';return;}
  root.innerHTML=list.map(f=>{
   const evidence=(()=>{try{return JSON.parse(f.evidence_json||'{}')}catch{return {}}})();
   const candidate=validUrl(f.candidate_url), creator=validUrl(f.creator_url);
   const confidence=Math.round(Number(f.confidence||0)*100);
   const type=String(f.match_type||'candidate').replaceAll('_',' ');
   const published=evidence.published_at?new Date(evidence.published_at).toLocaleDateString():'Date unavailable';
   const status=f.review_status||'needs_review';
   const actions=status==='needs_review'
    ? '<div class="finding-review-actions"><button class="tiny-btn" data-review="relevant" data-id="'+safe(f.id)+'">Relevant</button><button class="tiny-btn" data-review="false_positive" data-id="'+safe(f.id)+'">False positive</button><button class="tiny-btn" data-review="official" data-id="'+safe(f.id)+'">Official</button><button class="tiny-btn" data-review="suspicious" data-id="'+safe(f.id)+'">Suspicious</button><button class="tiny-btn" data-review="confirmed" data-id="'+safe(f.id)+'">Confirm</button></div>'
    : '<div class="finding-review-actions"><span class="pill">Reviewed: '+safe(statusLabel(status))+'</span><button class="tiny-btn" data-review="needs_review" data-id="'+safe(f.id)+'">Reopen review</button></div>';
   return '<article class="item-row finding-card"><div class="finding-main"><div class="item-meta"><span class="pill brand-pill">'+safe(f.brand_name||'Unassigned')+'</span><span class="pill">'+safe(type)+'</span><span class="pill">'+confidence+'% signal score</span><span class="pill">'+safe(published)+'</span><span class="pill">'+safe(statusLabel(status))+'</span></div><h3>'+safe(f.title||'Untitled YouTube result')+'</h3><p>'+safe(f.matched_text||'Search result requires manual comparison.')+'</p><div class="item-meta"><span class="pill">Creator: '+safe(f.creator_name||'Not available')+'</span><span class="pill">First seen: '+safe(f.first_seen_at?new Date(f.first_seen_at).toLocaleString():'Unknown')+'</span></div><div class="portfolio-links">'+(candidate?'<a href="'+safe(candidate)+'" target="_blank" rel="noopener noreferrer">Open YouTube result ↗</a>':'')+(creator?'<a href="'+safe(creator)+'" target="_blank" rel="noopener noreferrer">Open channel ↗</a>':'')+'</div>'+actions+'</div></article>';
  }).join('');
 }
 async function load(){
  set('findingQueueState','Loading detection results…');set('findingQueueMessage','Connecting to SENTINEL API.');set('findingQueueCount','LOADING');
  try{
   const response=await fetch('https://delicate-sky-99b7rf983-sentinel-api.cocora1975.workers.dev/api/v1/findings',{cache:'no-store'});
   if(!response.ok)throw new Error('HTTP '+response.status);
   const payload=await response.json();findings=Array.isArray(payload.findings)?payload.findings:[];
   findings.sort((a,b)=>Number(b.confidence||0)-Number(a.confidence||0));
   set('findingQueueState',findings.length+' candidate records retrieved');
   set('findingQueueMessage','Owner review actions are saved to the SENTINEL database. Your admin token is held only in this page session.');
   render();
  }catch(error){set('findingQueueState','Could not load findings');set('findingQueueMessage','Check that the Cloudflare Worker is deployed and the findings endpoint is available.');set('findingQueueCount','OFFLINE');$('#automatedFindingsList').innerHTML='<div class="empty-state"><b>Findings service unavailable.</b><p>Refresh later or check the Worker deployment.</p></div>';}
 }
 async function reviewFinding(id,status){
  if(!ownerToken){ownerToken=prompt('Enter your RF983 SENTINEL admin token. It will remain in this page session only, not be saved to your browser or sent to ChatGPT.')||'';}
  if(!ownerToken)return;
  const note=prompt('Optional private review note (leave blank if none):')||'';
  try{
   const response=await fetch('https://delicate-sky-99b7rf983-sentinel-api.cocora1975.workers.dev/api/v1/findings/review',{
    method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+ownerToken},
    body:JSON.stringify({id,status,note})
   });
   const result=await response.json();
   if(response.status===401){ownerToken='';throw new Error('Admin token was not accepted. Please try again.');}
   if(!response.ok)throw new Error(result.error||('HTTP '+response.status));
   const item=findings.find(x=>x.id===id);if(item)item.review_status=result.review_status;
   set('findingQueueMessage','Review saved to the database. '+statusLabel(status)+'.');
   render();
  }catch(error){toast(error.message||'Could not save review.');}
 }
 $('#refreshFindings').addEventListener('click',load);
 document.querySelectorAll('[data-finding-filter]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.findingFilter;document.querySelectorAll('[data-finding-filter]').forEach(x=>x.classList.toggle('active',x===b));render();}));
 $('#automatedFindingsList').addEventListener('click',e=>{
  const button=e.target.closest('[data-review]');if(!button)return;
  reviewFinding(button.dataset.id,button.dataset.review);
 });
 load();
}

function setupBackendStatus(){
 const section=document.createElement('section');
 section.className='section';
 section.id='backendConnection';
 section.innerHTML='<div class="section-heading"><div><div class="eyebrow">04 — LIVE INFRASTRUCTURE</div><h2>System connection</h2><p>Live read-only status from the RF983 SENTINEL Cloudflare API and D1 database.</p></div><button class="outline-btn" id="refreshBackend">↻ Refresh status</button></div><div class="panel"><div class="panel-head"><div><b id="backendState">Connecting to backend…</b><small id="backendMessage">Checking the live database connection.</small></div><span class="count" id="backendBadge">CHECKING</span></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:16px;padding:20px"><div><div class="eyebrow">ACTIVE BRANDS</div><strong id="backendBrands" style="font-size:28px">—</strong></div><div><div class="eyebrow">ENABLED SOURCES</div><strong id="backendSources" style="font-size:28px">—</strong></div><div><div class="eyebrow">FINDINGS TO REVIEW</div><strong id="backendFindings" style="font-size:28px">—</strong></div><div><div class="eyebrow">MONITORING</div><strong id="backendMonitoring" style="font-size:16px">Checking…</strong></div></div></div>';
 const portfolio=document.querySelector('#portfolio');
 if(portfolio) portfolio.before(section); else $('.stats').after(section);
 const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
 async function load(){
  set('backendState','Connecting to backend…');set('backendBadge','CHECKING');
  try{
   const response=await fetch('https://delicate-sky-99b7rf983-sentinel-api.cocora1975.workers.dev/api/v1/status',{method:'GET',cache:'no-store'});
   if(!response.ok)throw new Error('API returned HTTP '+response.status);
   const status=await response.json();
   set('backendState',status.backend==='ready'?'Cloudflare backend connected':'Backend response received');
   set('backendMessage','Database status retrieved successfully.');
   set('backendBadge','ONLINE');
   set('backendBrands',status.counts?.active_brands??'—');
   set('backendSources',status.counts?.enabled_sources??'—');
   set('backendFindings',status.counts?.findings_to_review??'—');
   set('backendMonitoring',status.monitoring==='not_configured'?'Not configured':status.monitoring);
  }catch(error){
   set('backendState','Backend connection unavailable');
   set('backendMessage','Could not retrieve live status. Check Worker deployment and dashboard-origin CORS settings.');
   set('backendBadge','OFFLINE');
   set('backendMonitoring','Unavailable');
  }
 }
 $('#refreshBackend').addEventListener('click',load);
 load();
}

function setupBackup(){const panel=document.createElement('section');panel.className='backup-tools';panel.innerHTML='<div><div class="eyebrow">WORKSPACE SAFETY</div><h2>Backup & activity</h2><p>Download a portable copy of your catalogue and case log, or restore a previous backup.</p></div><div class="backup-actions"><button class="outline-btn" id="exportBackup">↓ Export backup</button><button class="outline-btn" id="importBackup">↑ Import backup</button><input id="backupFile" type="file" accept=".json,application/json" hidden></div><div class="activity-wrap"><b>Recent activity</b><div id="activityList" class="activity-list"></div></div>';$('.stats').after(panel);$('#exportBackup').addEventListener('click',exportBackup);$('#importBackup').addEventListener('click',()=>$('#backupFile').click());$('#backupFile').addEventListener('change',importBackup);}

})();