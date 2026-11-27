// Local, per-browser read markers. No accounts, analytics or network requests.
// Add a dated revision here only for a meaningful edit to an existing announcement.
(()=>{
 const key='school-updates-seen-v1';let memory=null;
 const revisions=[{title:'Χριστουγεννιάτικη εκδήλωση και φωταγώγηση · 29 Νοεμβρίου',date:'2026-11-27',summary:'Προστέθηκε το σκηνικό για οικογενειακές φωτογραφίες',suffix:'/photos'}];
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const validDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T12:00:00Z'));
 const day=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Nicosia',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 function save(state){memory=state;try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 function state(){
  let s;try{s=JSON.parse(localStorage.getItem(key))}catch{}
  if(s&&validDay(s.since)&&s.seen&&typeof s.seen==='object'&&!Array.isArray(s.seen))return s;
  if(memory)return memory;
  const since=new Date(Date.parse(day()+'T12:00:00Z')-14*86400000).toISOString().slice(0,10);
  s={since,seen:{},acknowledged:false};save(s);return s;
 }
 function catalog(){
  const result=[],now=day();
  for(const n of window.SCHOOL_DATA?.news||[]){
   if(!validDay(n.date)||n.date>now)continue;
   const revision=revisions.find(r=>r.title===n.title&&r.date>=n.date&&r.date<=now);
   const id=searchNewsId(n),updated=revision?.date||n.date;
   result.push({id:'news:'+id,revision:revision?updated+':'+(revision.version||revision.summary):updated,date:updated,label:revision?'Ενημερώθηκε':'Νέα ανακοίνωση',changed:!!revision,title:n.title,summary:revision?.summary||'Δημοσιεύτηκε '+new Date(n.date+'T12:00:00Z').toLocaleDateString('el-GR',{day:'numeric',month:'long'}),url:'#news/'+id+(revision?.suffix||'')});
  }
  if(typeof lostPropertyItems!=='undefined'&&typeof lostPropertyUpdated!=='undefined'&&validDay(lostPropertyUpdated)&&lostPropertyUpdated<=now){
   const added=lostPropertyItems.filter(i=>i.added===lostPropertyUpdated).length;
   result.push({id:'lost-property',revision:lostPropertyUpdated+':'+lostPropertyItems.map(i=>i.src).sort().join('|'),date:lostPropertyUpdated,label:added===1?'Νέο αντικείμενο':added?'Νέα αντικείμενα':'Ενημερώθηκε',changed:!added,title:'Απολεσθέντα',summary:added===1?'Προστέθηκε ένα αντικείμενο':added?'Προστέθηκαν '+added+' αντικείμενα':'Ενημερώθηκε ο κατάλογος αντικειμένων',url:'#lost-property'});
  }
  const unique=new Map();for(const item of result){const old=unique.get(item.id);if(!old||old.revision<item.revision)unique.set(item.id,item)}
  return [...unique.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id));
 }
 function pending(){const s=state();return catalog().filter(i=>i.date>=s.since&&s.seen[i.id]!==i.revision)}
 function card(){
  // Wait for the live Sheet (or an explicit fallback) before showing its update list.
  if(typeof schoolDataSettled!=='undefined'&&!schoolDataSettled)return '';
  const items=pending();if(!items.length)return '';
  const first=!state().acknowledged,count=items.length,label=count===1?(first?'1 πρόσφατη ενημέρωση':'1 νέα ενημέρωση'):count+(first?' πρόσφατες ενημερώσεις':' νέες ενημερώσεις');
  return '<details class="recent-updates" id="recent-updates"><summary><span class="recent-updates-dot" aria-hidden="true"></span><span>'+label+'</span><span class="recent-updates-chevron" aria-hidden="true">⌄</span></summary><div class="recent-updates-list"><ul>'+items.map(i=>'<li><a href="'+escape(i.url)+'"><span><span class="recent-update-label'+(i.changed?' changed':'')+'">'+i.label+'</span><strong>'+escape(i.title)+'</strong><small>'+escape(i.summary)+'</small></span><span class="recent-update-arrow" aria-hidden="true">›</span></a></li>').join('')+'</ul><div class="recent-updates-bottom"><button type="button" id="recent-updates-seen">Τα είδα ✓</button></div></div></details>';
 }
 function bind(){
  const button=document.querySelector('#recent-updates-seen');if(!button)return;
  // Capture only what was displayed; a later arrival must never be silently acknowledged.
  const displayed=pending();button.onclick=()=>{const s=state();for(const item of displayed)s.seen[item.id]=item.revision;s.acknowledged=true;save(s);document.querySelector('#recent-updates')?.remove();const content=document.querySelector('#content');content?.focus({preventScroll:true});let status=document.querySelector('#recent-updates-status');if(!status){status=document.createElement('span');status.id='recent-updates-status';status.className='recent-updates-sr';status.setAttribute('role','status');content?.appendChild(status)}status.textContent='Είδατε όλες τις ενημερώσεις.'};
 }
 window.recentUpdatesCard=card;window.bindRecentUpdates=bind;
 addEventListener('storage',e=>{if(e.key!==key&&e.key!==null)return;memory=null;const current=document.querySelector('#recent-updates');if(!current)return;const holder=document.createElement('div');holder.innerHTML=card();const next=holder.firstElementChild;if(next){current.replaceWith(next);bind()}else current.remove()});
 // Read-only helpers for local regression checks; no browser activity is recorded.
 window.schoolRecentUpdates={catalog,pending};
})();
