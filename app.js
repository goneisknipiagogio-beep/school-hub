const D=window.SCHOOL_DATA;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Nicosia',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dt=s=>new Date(s+'T12:00:00');
const date=(s,opt={day:'numeric',month:'long'})=>dt(s).toLocaleDateString('el-GR',opt);
let week=Math.max(0,Math.min(4,D.menu.findIndex(m=>m[0]===today())>=0?Math.floor(D.menu.findIndex(m=>m[0]===today())/5):0));
function source(){return ''}
function christmasAnnouncement(n){return n.title==="Χριστουγεννιάτικη εκδήλωση και φωταγώγηση · 29 Νοεμβρίου"}
function christmasHomeCard(){return today()<='2026-11-29'?'<section class="card info-section christmas-promo christmas-photo-promo"><a class="christmas-photo-thumb" href="#news/christmas-2026-11-29-details/photos" aria-label="Δείτε το χριστουγεννιάτικο σκηνικό"><img src="christmas-photo-backdrop-2026.webp" width="960" height="723" alt="Χριστουγεννιάτικο σκηνικό με στολισμένα δέντρα, κόκκινες κουρτίνες και δώρα."></a><div>'+(announcementIsNew('2026-11-27')?'<span class="new-badge">Νέο</span>':'')+'<h2>📸 Μια χριστουγεννιάτικη ανάμνηση για όλη την οικογένεια!</h2><p>Την <strong>Κυριακή 29 Νοεμβρίου, στις 15:00</strong>, ελάτε στη χριστουγεννιάτικη εκδήλωση του σχολείου μας και φωτογραφηθείτε με την οικογένειά σας σε ένα όμορφο γιορτινό σκηνικό! 🎄</p><a class="btn announcement-details" href="#news/christmas-2026-11-29-details/photos">Δείτε το σκηνικό και τις λεπτομέρειες →</a></div></section>':''}
function christmasPhotoSection(n){if(!christmasAnnouncement(n))return '';const parts=n.text.split('\n\n📸 Μια χριστουγεννιάτικη ανάμνηση');if(parts.length<2)return '';const block='📸 Μια χριστουγεννιάτικη ανάμνηση'+parts[1],paragraphs=block.split('\n\n');return '<section class="christmas-photo-section" id="christmas-party-photos" tabindex="-1"><span class="new-badge">Νέο · 27 Νοεμβρίου</span><h3>'+esc(paragraphs[0])+'</h3><p>'+esc(paragraphs.slice(1).join('\n\n'))+'</p><button class="sample-preview christmas-backdrop" type="button" data-party-photo aria-label="Μεγέθυνση χριστουγεννιάτικου σκηνικού"><img src="christmas-photo-backdrop-2026.webp" width="960" height="723" alt="Χριστουγεννιάτικο σκηνικό με στολισμένα δέντρα, κόκκινες κουρτίνες και δώρα." decoding="async"></button></section>'}
function announcementText(n){if(christmasAnnouncement(n)){let body=esc(n.text.replace(/\n\n📝 [^\n]+/,'').split('\n\n📸 Μια χριστουγεννιάτικη ανάμνηση')[0]);for(const phrase of ['με αποκορύφωμα τη φωταγώγηση του σχολείου μας!','Κυριακή 29 Νοεμβρίου 2026','15:00','Κ΄ Νηπιαγωγείο Λεμεσού','παιχνίδια, δραστηριότητες και δημιουργική απασχόληση','hot dogs, πίτσα (και νηστίσιμη) και ντόνατς','καφές, αναψυκτικά, χυμοί και μπύρα','μέχρι τη Δευτέρα 23 Νοεμβρίου'])body=body.replace(phrase,'<strong>'+phrase+'</strong>');return body.replace(/\n/g,'<br>')}const text=esc(n.text),sentence="Στόχος μας είναι να συγκεντρώσουμε 113 δώρα, ώστε όλα τα παιδιά να πάρουν το δώρο τους.";return n.date==='2026-11-13'&&n.title==='Χριστουγεννιάτικη κλήρωση: προσφορά δώρων και κουπονιών'?text.replace(sentence,'<strong>'+sentence+'</strong>'):text}
function announcementDocument(n){if(n.section==='menu')return '<p><a class="btn announcement-details" href="#menu-month">Δείτε το μενού του μήνα →</a></p>';const schoolDocs=window.schoolNoticeDocuments?.(n);if(schoolDocs)return schoolDocs;if(christmasAnnouncement(n))return '<button class="sample-preview christmas-invitation" type="button" data-party-invitation aria-label="Μεγέθυνση χριστουγεννιάτικης πρόσκλησης"><img src="christmas-invitation-2026.webp" width="855" height="776" alt="Πρόσκληση στη χριστουγεννιάτικη εκδήλωση του Κ΄ Νηπιαγωγείου Λεμεσού, Κυριακή 29 Νοεμβρίου 2026, στις 15:00." loading="lazy" decoding="async"></button>';return n.date==='2026-11-13'&&n.title==='Χριστουγεννιάτικη κλήρωση: προσφορά δώρων και κουπονιών'?'<p><a class="btn announcement-details" href="christmas-raffle-letter-2026.jpg" target="_blank" rel="noopener noreferrer">Δείτε την επιστολή →</a></p>':''}
function head(title,intro){const back=location.hash.startsWith('#news/')?'<a class="back" href="#news" data-announcement-back>← Πίσω</a>':'<a class="back" href="#home">← Αρχική</a>';return `${back}<h1>${title}</h1><p class="intro">${intro}</p>`}
function activityStatus(start,end=start,deadline=false,day=today()){
 const past=end<day,ongoing=start<day&&end>=day;
 return {start,end,past,deadline,kind:past?'past':start===day||ongoing?'current':'upcoming',label:deadline?(past?'Η προθεσμία έληξε':end===day?'Λήγει σήμερα':'Έως '+date(end)):past?'Ολοκληρώθηκε':ongoing?'Σε εξέλιξη':start===day?'Σήμερα':'Προσεχώς'};
}
function activityTitle(title){return String(title).split(/[·•]/)[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function eventActivity(e){const status=activityStatus(e[0],e[3]||e[0],/προθεσμι/iu.test(e[1].normalize('NFD').replace(/[\u0300-\u036f]/g,'')));if(e[0]==='2026-11-12'&&activityTitle(e[1])===activityTitle('Χριστουγεννιάτικη φωτογράφιση')&&today()>='2026-11-12'){status.past=true;status.kind='past';status.label='Ολοκληρώθηκε'}return status}
function announcementActivity(n){
 const schoolStatus=window.schoolNoticeActivity?.(n);if(schoolStatus)return schoolStatus;
 if(christmasAnnouncement(n))return activityStatus('2026-11-29');
 if(n.section==='registration')return activityStatus(REGISTRATION_DEADLINE,REGISTRATION_DEADLINE,true);
 const matches=D.events.filter(e=>activityTitle(e[1])===activityTitle(n.title));
 return matches.length===1?eventActivity(matches[0]):null;
}
function activityOrder(a,b){return Number(a.past)-Number(b.past)||(a.past?b.end.localeCompare(a.end):a.start.localeCompare(b.start))}
function activityBadge(status){return `<span class="activity-status ${status.kind}">${esc(status.label)}</span>`}
function activityDate(status){return date(status.start)+(status.end!==status.start?' – '+date(status.end):'')}
function weeklyEventBadge(e){const status=eventActivity(e);return status.past?'<span class="weekly-status completed">✓ '+esc(status.deadline?'Η προθεσμία έληξε':'Ολοκληρώθηκε')+'</span>':status.start<=today()&&status.end>=today()?'<span class="weekly-status current">Σήμερα</span>':''}
function weeklyAnnouncementUrl(e){
 const notices=D.news||[];if(typeof searchNewsId!=='function')return '';
 const direct=notices.filter(n=>activityTitle(n.title)===activityTitle(e[1]));
 if(direct.length===1)return '#news/'+searchNewsId(direct[0]);
 const aliases={
  '2026-12-04|Προθεσμία συμμετοχής στις δραστηριότητες Δεκεμβρίου':'Δραστηριότητες Δεκεμβρίου · Πρόγραμμα και συμμετοχή €15',
  '2026-12-11|Προθεσμία πληρωμής σίτισης Δεκεμβρίου':'Ολοήμερο · Σίτιση Δεκεμβρίου',
  '2026-12-15|Προθεσμία προσφοράς δώρων για τη χριστουγεννιάτικη κλήρωση':'Χριστουγεννιάτικη κλήρωση: προσφορά δώρων και κουπονιών',
  '2026-12-16|Προθεσμία επιστροφής λαχείων χριστουγεννιάτικης κλήρωσης':'Χριστουγεννιάτικη κλήρωση · Λαχνοί και προθεσμία επιστροφής',
  '2026-12-21|Χριστουγεννιάτικο σινεμά με ποπ κορν':'Χριστουγεννιάτικο σινεμά · Δήλωση για το ποπ κορν',
  '2026-11-29|Χριστουγεννιάτικη εκδήλωση':'Χριστουγεννιάτικη εκδήλωση και φωταγώγηση · 29 Νοεμβρίου',
  '2026-11-20|Προθεσμία πληρωμής για το εργαστήρι «ΓΕΙΑ ΣΟΥ!»':'Διαδραστικό θεατρικό εργαστήρι «ΓΕΙΑ ΣΟΥ!» · 24 Νοεμβρίου',
  '2026-10-30|Προθεσμία προετοιμασίας εγγραφών 2027–2028':'Προετοιμασία για τις εγγραφές 2027–2028 · έως 30 Οκτωβρίου'
 };
 const programmeKeys=new Set(['2026-12-01|Ημέρα του Κόκκινου','2026-12-11|Εργαστήρι ψηφιδωτού','2026-12-14|Χριστούγεννα με τα παιδιά από το «Σπίτι του Μάριου»','2026-12-15|Κατασκευή χριστουγεννιάτικων μπισκότων · A1 και A2','2026-12-16|Κατασκευή χριστουγεννιάτικων μπισκότων · A3, A4 και A5','2026-12-17|Χριστουγεννιάτικη θεατρική παράσταση','2026-12-18|Εκκλησιασμός και Θεία Κοινωνία','2026-12-18|Κάλαντα στη γειτονιά','2026-12-22|Χριστουγεννιάτικη κλήρωση','2026-12-22|Ο Άης Βασίλης μοιράζει δώρα','2026-12-23|Διακοπές Χριστουγέννων','2027-01-07|Επιστροφή στο σχολείο · 7 Ιανουαρίου']);
 const key=e[0]+'|'+e[1],title=Object.hasOwn(aliases,key)?aliases[key]:programmeKeys.has(key)?'Δραστηριότητες Δεκεμβρίου · Πρόγραμμα και συμμετοχή €15':null;
 const notice=title?notices.find(n=>n.title===title):null;return notice?'#news/'+searchNewsId(notice):'';
}
function eventCard(e,showStatus=false){const status=showStatus===true?eventActivity(e):null;const content=`<p class="dateblock${showStatus==='weekly'?' weekly-event-meta':''}"><span>${date(e[0],{day:'numeric',month:'long',year:'numeric'})}${e[3]&&e[3]!==e[0]?' – '+date(e[3],{day:'numeric',month:'long',year:'numeric'}):''}</span>${showStatus==='weekly'?weeklyEventBadge(e):''}</p>${status?activityBadge(status):''}<strong>${esc(e[1])}</strong><p class="muted">${esc(e[2])}</p>`;const href=showStatus==='weekly'?weeklyAnnouncementUrl(e):'';return `<div class="event${status?.past?' activity-past':''}">${href?`<a class="weekly-event-link" href="${esc(href)}">${content}</a>`:content}${calendarExportOptions(e)}${photographyEventLink(e)}</div>`}
let menuView='week';
function weeklySummary(){
 const t=today(),dayMs=86400000,anchor=new Date(t+'T12:00:00Z');
 const monday=new Date(anchor.getTime()-((anchor.getUTCDay()+6)%7)*dayMs).toISOString().slice(0,10);
 const sunday=new Date(Date.parse(monday+'T12:00:00Z')+6*dayMs).toISOString().slice(0,10);
 // The rehearsal arrival time is an ongoing instruction, kept in the celebration notice.
 const weeklyEvents=D.events.filter(e=>!(e[0]==='2026-11-30'&&e[1]==='Προσέλευση έως τις 07:45 για τις πρόβες'));
 const entries=weeklyEvents.filter(e=>e[0]<=sunday&&(e[3]||e[0])>=monday).sort((a,b)=>a[0].localeCompare(b[0]));
 const next=[...weeklyEvents].filter(e=>e[0]>sunday).sort((a,b)=>a[0].localeCompare(b[0]))[0];
 return '<section class="card info-section weekly-summary" aria-labelledby="weekly-summary-heading"><h2 id="weekly-summary-heading">Αυτή την εβδομάδα</h2><p class="muted">'+(monday.slice(0,7)===sunday.slice(0,7)?date(monday,{day:'numeric'}):date(monday))+' – '+date(sunday)+'</p>'+(entries.length?entries.map(e=>eventCard(e,'weekly')).join(''):'<p>Δεν υπάρχουν προγραμματισμένες δραστηριότητες ή σημαντικές ημερομηνίες αυτή την εβδομάδα.</p>'+(next?'<h3>Προσεχώς</h3>'+eventCard(next,'weekly'):''))+'<a href="#calendar">Όλο το ημερολόγιο →</a></section>';
}
function home(){return `<div class="hero"><div><span class="eyebrow">Ενημέρωση γονέων · 2026–2027</span><h1>Τα νέα του σχολείου μας.</h1><p class="intro">Χρήσιμες πληροφορίες και ανακοινώσεις για τους γονείς.</p></div><div class="hero-art" aria-hidden="true"><img src="school.svg" alt="" width="400" height="230"></div></div>${window.recentUpdatesCard?.()||''}${registrationReminder()}${christmasHomeCard()}${window.schoolNoticeHomeCard?.()||''}${window.committeeContactHomeCard?.()||''}<div class="home-daily-grid">${lunchCard()}${weeklySummary()}</div><div class="section-head"><h2>Τι θέλετε να δείτε;</h2></div><div class="grid two"><a class="card feature" href="#afterschool"><span class="icon">${icon('clock')}</span><span class="arrow">${icon('arrow')}</span><h2>Ολοήμερο</h2><p>Ώρες αποχώρησης και κόστος σίτισης.</p></a><a class="card feature" href="#teachers"><span class="icon">${icon('teacher')}</span><span class="arrow">${icon('arrow')}</span><h2>Οι δασκάλες μας</h2><p>Ημέρες και ώρες επικοινωνίας ανά τμήμα.</p></a></div><div class="section-head"><h2>Χρήσιμες πληροφορίες</h2></div><div class="grid two"><a class="card feature" href="#absence"><h3>Απουσιάζει το παιδί;</h3><p>Πώς να ενημερώσετε το σχολείο έως τις 08:00. →</p></a><a class="card feature" href="#news"><h3>Ανακοινώσεις σχολείου</h3><p>Όλες οι ενημερώσεις του σχολείου σε ένα σημείο. →</p></a><a class="card feature" href="#lost-property"><h3>Απολεσθέντα</h3>${lostPropertyNewLabel()}<p>Μήπως είναι δικό σας; →</p></a><a class="card feature" href="#contact"><h3>Επικοινωνία</h3><p>Σχολείο και Σύνδεσμος Γονέων. →</p></a></div>`}
function teachers(){return D.teachers.map(t=>`<article class="card teacher"><span class="avatar">${esc(t.class)}</span><div><span class="muted">Τμήμα ${esc(t.class)}</span><h2>${esc(t.name)}</h2><span class="pill">${esc(t.day)}</span><div class="hours">${esc(t.time)}</div></div></article>`).join('')}
function teacherPage(){return head('Οι δασκάλες μας','Βρείτε την ημέρα και την ώρα επίσκεψης για το τμήμα σας.')+`<div class="notice">Ενημερώστε εκ των προτέρων τη δασκάλα για την ημερομηνία που σας εξυπηρετεί.</div><div class="grid two">${teachers()}</div>${source('notice')}`}
function afterschool(){return head('Το ολοήμερο','Ωράριο και σίτιση · Σχολική χρονιά 2026–2027')+`<div class="grid two"><section class="card today"><h2>Ώρες αποχώρησης</h2><h1>15:05 / 16:00</h1><p>Σύμφωνα με την ώρα που δηλώσατε στην εγγραφή. Το ολοήμερο ξεκινά μετά το πρωινό πρόγραμμα, στις 13:05.</p><p class="muted">Παρακαλείστε να τηρείτε την ώρα παραλαβής.</p></section><section class="card"><h2>Πληρωμή σίτισης</h2><p>Την <strong>πρώτη εβδομάδα κάθε μήνα</strong>, στη Διεύθυνση του σχολείου, το πρωί κατά την προσέλευση.</p><p class="muted">Η φοίτηση στο ολοήμερο είναι δωρεάν. Τα ποσά αφορούν τη σίτιση.</p></section></div><div class="section-head"><h2>Κόστος ανά μήνα</h2></div><section class="card">${D.fees.map(f=>`<div class="fee"><span>${esc(f[0])}</span><strong>€${f[1]}</strong></div>`).join('')}</section><div class="notice">Για τροφικές αλλεργίες ενημερώστε απευθείας το σχολείο και παραδώστε το σχετικό έντυπο.</div>${source('fees')}`}
function announcementIsNew(published){const dayMs=86400000,age=(Date.parse(today()+'T00:00:00Z')-Date.parse(published+'T00:00:00Z'))/dayMs;return Number.isInteger(age)&&age>=0&&age<5}
function newsIsLoading(){return typeof schoolDataSettled!=="undefined"&&!schoolDataSettled}
function news(){
 if(newsIsLoading())return head('Ανακοινώσεις','Όλα τα νέα και οι ανακοινώσεις του σχολείου μας.')+'<p class="muted" role="status">Φόρτωση ανακοινώσεων…</p>';
 const entries=D.news.filter(n=>!location.hash.startsWith('#news/')||searchNewsId(n)===location.hash.slice(6).replace(/\/photos$/,'')).map(n=>({n,status:announcementActivity(n)}));
 const group=entry=>entry.status?.past?1:0;
 entries.sort((a,b)=>group(a)-group(b)||(group(a)===0?b.n.date.localeCompare(a.n.date):activityOrder(a.status,b.status))||b.n.date.localeCompare(a.n.date)||(window.schoolNoticeRank?.(a.n)??100)-(window.schoolNoticeRank?.(b.n)??100));
 return head('Ανακοινώσεις','Όλα τα νέα και οι ανακοινώσεις του σχολείου μας.')+(entries.length?entries.map(({n,status})=>`<article class="card${status?.past?' activity-past':''}" style="margin-bottom:16px"><div class="announcement-date"><span class="muted">${date(n.date,{day:'numeric',month:'long',year:'numeric'})}</span>${announcementIsNew(n.date)?'<span class="new-badge">Νέο</span>':''}</div><h2>${esc(n.title)}</h2>${status?`<div class="activity-meta">${activityBadge(status)}${status.deadline?'':`<span class="muted">${esc(activityDate(status))}</span>`}</div>`:''}${christmasPhotoSection(n)}${window.schoolNoticeBody?.(n)??('<p>'+announcementText(n)+'</p>')}${announcementDocument(n)}${photographyGallery(n)}${invitationActions(n)}${['afterschool','teachers','info','registration','regulations','absences','edea-help'].includes(n.section)?`<a class="btn announcement-details" href="#${esc(n.section)}">Περισσότερες πληροφορίες →</a>`:''}</article>`).join(''):'<p class="empty">Δεν υπάρχουν ακόμη ανακοινώσεις.</p>')+(location.hash.startsWith('#news/')?'<a class="btn" href="#news">Όλες οι ανακοινώσεις →</a>':'<a class="btn" href="#calendar">Ημερολόγιο & προηγούμενες εκδηλώσεις →</a>');
}

// Parent-facing Ministry guides only: ypp20831c through ypp20831y. Staff material a/b/z is excluded.
const edeaGuideGroups=[
 ['Δεν έχω δημιουργήσει λογαριασμό', [['w','3.1 · Δημιουργία CY Login και προφίλ στο eΔΕΑ']]],
 ['Το προφίλ εμφανίζεται ως «Ημιτελές»', [['d','1.2 · Ολοκλήρωση ημιτελούς προφίλ'],['e','1.3 · Το προφίλ του δεύτερου γονέα είναι ημιτελές']]],
 ['Εκκρεμεί συγκατάθεση γονέα/κηδεμόνα', [['c','1.1 · Όταν το προφίλ δημιουργείται από έναν γονέα — γραπτή συγκατάθεση'],['m','2.1 · Όταν το προφίλ δημιουργείται και από τους δύο γονείς — ηλεκτρονική συγκατάθεση']]],
 ['Υπάρχει «Αναντιστοιχία πληροφοριών»', [['n','2.2 · Διόρθωση διαφορών στα στοιχεία των δύο γονέων']]],
 ['Ξέχασα τους κωδικούς μου', [['x','3.2 · Ανάκτηση ονόματος χρήστη και κωδικού CY Login']]],
 ['Υποβολή και διόρθωση αιτήματος εγγραφής', [['f','1.4 · Υποβολή εγγραφής — προφίλ από έναν γονέα'],['g','1.5 · Εγγραφή σε «Προσχέδιο» — προφίλ από έναν γονέα'],['h','1.6 · Εγγραφή σε «Μη καταληκτικό» — προφίλ από έναν γονέα'],['o','2.3 · Υποβολή εγγραφής — προφίλ και από τους δύο γονείς'],['p','2.4 · Εγγραφή σε «Προσχέδιο» — προφίλ και από τους δύο γονείς'],['q','2.5 · Εγγραφή: εκκρεμεί συγκατάθεση δεύτερου γονέα'],['r','2.6 · Εγγραφή σε «Μη καταληκτικό» — προφίλ και από τους δύο γονείς']]],
 ['Μετεγγραφή σε άλλο δημόσιο σχολείο', [['i','1.7 · Υποβολή μετεγγραφής — προφίλ από έναν γονέα'],['j','1.8 · Μετεγγραφή σε «Πρόχειρο» — προφίλ από έναν γονέα'],['k','1.9 · Μετεγγραφή: απαιτείται επανυποβολή — προφίλ από έναν γονέα'],['s','2.7 · Υποβολή μετεγγραφής — προφίλ και από τους δύο γονείς'],['t','2.8 · Μετεγγραφή σε «Πρόχειρο» — προφίλ και από τους δύο γονείς'],['u','2.9 · Μετεγγραφή: εκκρεμεί συγκατάθεση δεύτερου γονέα'],['v','2.10 · Μετεγγραφή: απαιτείται επανυποβολή — προφίλ και από τους δύο γονείς']]],
 ['Διόρθωση στοιχείων προφίλ', [['l','1.10 · Διόρθωση στοιχείων δεύτερου γονέα/κηδεμόνα'],['y','3.3 · Αλλαγή στοιχείων παιδιού και υποβολή για έλεγχο από το σχολείο']]]
];
function edeaHelpLink(){return '<a class="card feature info-section" href="#edea-help"><h2>eΔΕΑ: Βοήθεια για γονείς</h2><p>Δημιουργία λογαριασμού, ολοκλήρωση προφίλ και επίλυση δυσκολιών. →</p></a>'}
function edeaHelpPage(){
 const guide=([code,label])=>'<li><p>'+esc(label)+'</p><a class="btn announcement-details" href="https://enimerosi.moec.gov.cy/archeia/1/ypp20831'+code+'" target="_blank" rel="noopener noreferrer" aria-label="Άνοιγμα PDF: '+esc(label)+'">Άνοιγμα PDF ↗</a></li>';
 const group=([title,items])=>'<details><summary>'+esc(title)+'</summary><ul class="instruction-list">'+items.map(guide).join('')+'</ul></details>';
 return head('eΔΕΑ: Βοήθεια για γονείς','Για όσους δεν έχουν ακόμη δημιουργήσει ή ολοκληρώσει επιτυχώς τα απαραίτητα προφίλ.')+'<p>Επιλέξτε την περίπτωση που σας αφορά. Οι σύνδεσμοι ανοίγουν τα πρωτότυπα PDF του Υπουργείου, με όλα τα βήματα και τα στιγμιότυπα οθόνης όπου υπάρχουν. Μπορείτε να τα διαβάσετε ή να τα κατεβάσετε από την προβολή PDF.</p><p class="muted">Οι οδηγοί παρέχονται στα ελληνικά και στα αγγλικά. Όπου γίνεται διάκριση ανάμεσα σε έναν και δύο γονείς, αφορά τον τρόπο δημιουργίας του προφίλ και παροχής συγκατάθεσης.</p><section class="card"><h2>Πού χρειάζεστε βοήθεια;</h2>'+edeaGuideGroups.map(group).join('')+'</section><section class="card info-section"><h2>Πριν συνεχίσετε</h2><p>Η διαθεσιμότητα των εγγραφών για κάθε σχολική χρονιά ανακοινώνεται χωριστά από το σχολείο.</p><p>Η ένδειξη «Έτοιμος/η για εγγραφή» σημαίνει ότι ολοκληρώθηκε το προφίλ του παιδιού. Η υποβολή αιτήματος εγγραφής είναι ξεχωριστό βήμα.</p><a class="btn primary" href="https://edea.schools.ac.cy/" target="_blank" rel="noopener noreferrer">Άνοιγμα eΔΕΑ ↗</a><p>Αν δεν βρίσκετε την περίπτωσή σας ή χρειάζεστε διευκρινίσεις, επικοινωνήστε με το σχολείο.</p><a href="#contact">Επικοινωνία με το σχολείο →</a></section>';
}

function childAbsenceCard(){return `<section class="card"><h2>Απουσία παιδιού</h2><p>Ενημερώστε το σχολείο <strong>την ίδια ημέρα, έως τις 08:00</strong>.</p><p>Στο SMS γράψτε: όνομα παιδιού, τμήμα, λόγο και διάρκεια απουσίας, και το ονοματεπώνυμό σας.</p><a class="btn primary" href="sms:+35799047801">SMS στο 99 047801</a><p><a href="#absences">Απουσίες, καθυστέρηση και πρόωρη αποχώρηση →</a></p><p class="muted">Το μήνυμα στέλνεται από το κινητό σας απευθείας στο σχολείο. Ισχύουν τυχόν χρεώσεις του παρόχου σας.</p></section>`}
function childAbsencePage(){return head('Απουσία παιδιού','Πώς να ενημερώσετε το σχολείο έως τις 08:00.')+childAbsenceCard().replace('<h2>Απουσία παιδιού</h2>','')}
function info(){return head('Χρήσιμες πληροφορίες','Επικοινωνία, απουσίες και το καθημερινό πρόγραμμα.')+'<section id="app-guide" tabindex="-1" aria-label="Η ιστοσελίδα μας, σαν εφαρμογή">'+shortcutInfo()+(window.notificationCard?.()||'')+'</section>'+edeaHelpLink()+lostPropertyLink()+`<div class="grid two">${childAbsenceCard()}<section class="card" id="contact"><h2>Επικοινωνία με το σχολείο</h2><p>Για διευκρινίσεις ή ενημέρωση σχετικά με το παιδί σας.</p><p><a class="btn primary" href="tel:+35725692875">Κλήση στο 25 692875</a></p><p><a class="contact-email" href="mailto:nip-lemesos20-lem@schools.ac.cy">nip-lemesos20-lem@schools.ac.cy</a></p><p class="muted">Εάν δεν λαμβάνετε τα SMS του νηπιαγωγείου, ενημερώστε το σχολείο.</p></section></div>${window.committeeContactCard?.()||''}<section class="card info-section"><h2>Οδηγίες του σχολείου</h2><p>Ωράριο, παραλαβή, πρόγευμα, τσάντα και καθημερινές οδηγίες.</p><a class="btn" href="#regulations">Οδηγίες λειτουργίας →</a> <a class="btn" href="#absences">Απουσίες και αποχώρηση →</a></section><details><summary>Το πρωινό πρόγραμμα · 07:45–13:05</summary><div class="timeline">${D.timetable.map(t=>`<div class="event"><span class="time">${esc(t[0])}</span><span>${esc(t[1])}</span></div>`).join('')}</div>${source('schedule')}</details><a class="btn" href="#calendar">Σχολικές αργίες & ημερομηνίες →</a>${source('notice')}`}

const committeeContacts=[
 ['Πρόεδρος','Πέτρος Αγαθαγγέλου','99260493'],
 ['Αντιπρόεδρος','Βικτώρια Νικολαΐδου','99840064'],
 ['Γραμματέας','Μαρίνα Χαραλάμπους','99848135'],
 ['Β΄ Γραμματέας','Μιχάλης Ανδρέου','99272874'],
 ['Ταμίας','Χριστίνα Αριστείδου','99168103'],
 ['Β΄ Ταμίας','Ελένη Ιωάννου','96712220'],
 ['Εκπρόσωπος Ομοσπονδίας','Ιωσήφ Γεωργίου','99778442'],
 ['Μέλος','Μαριάννα Νεοκλέους','99821071'],
 ['Μέλος','Πέρης Ερμογένους','99811728'],
 ['Μέλος','Άγγελος Φιλίππου','99813199']
];
function contactPage(){return head('Επικοινωνία','Επικοινωνήστε με τον Σύνδεσμο Γονέων ή το σχολείο.')+`<section class="committee-message-section" id="committee-message-section" tabindex="-1"><h2>Στείλτε μήνυμα στον Σύνδεσμο Γονέων</h2><p>Έχετε κάποια πρόταση ή κάτι που σας απασχολεί και θα θέλατε να μοιραστείτε με τον Σύνδεσμο Γονέων; Μπορείτε να στείλετε το μήνυμά σας επώνυμα ή ανώνυμα.</p>${window.committeeMessageForm?.()||''}</section><section class="card"><h2>Επικοινωνία με το σχολείο</h2><p>Κ' Νηπιαγωγείο Λεμεσού (Αγ. Παντελεήμονα)</p><p><a class="btn primary" href="tel:+35725692875">Κλήση στο 25 692875</a></p><p><a class="contact-email" href="mailto:nip-lemesos20-lem@schools.ac.cy">nip-lemesos20-lem@schools.ac.cy</a></p><a href="#info">Οδηγίες για απουσίες παιδιών →</a></section><div class="section-head"><h2>Στοιχεία Συνδέσμου Γονέων</h2></div><section class="card info-section"><p>Email Συνδέσμου Γονέων</p><a class="contact-email" href="mailto:sg-nip-lemesos20-lem@schools.ac.cy">sg-nip-lemesos20-lem@schools.ac.cy</a></section><div class="grid two">${committeeContacts.map(([role,name,phone])=>`<article class="card committee-contact"><span class="muted">${esc(role)}</span><h3>${esc(name)}</h3><a class="btn" href="tel:+357${phone}" aria-label="Κλήση: ${esc(name)}, ${phone}">${phone.slice(0,2)} ${phone.slice(2)}</a></article>`).join('')}</div>`}

function committeeMessagePage(){return head('Επικοινωνία με τον Σύνδεσμο Γονέων','Έχετε κάποια πρόταση ή κάτι που σας απασχολεί και θα θέλατε να μοιραστείτε με τον Σύνδεσμο Γονέων; Μπορείτε να στείλετε το μήνυμά σας επώνυμα ή ανώνυμα.')+`<section id="committee-message-section" tabindex="-1">${window.committeeMessageForm?.()||''}</section>`}

let renderedContactHash='';
function focusCommitteeMessage(){requestAnimationFrame(()=>{const section=document.querySelector('#committee-message-section');section?.scrollIntoView({block:'start'});section?.focus({preventScroll:true})})}
function render(){const hash=location.hash.slice(1)||'home';const contactRoute=['contact','contact/message','committee-contact'].includes(hash);const sharedContactForm=contactRoute?document.querySelector('#committee-message-form'):null;if(sharedContactForm&&hash===renderedContactHash)return;renderedContactHash=contactRoute?hash:'';const searchDay=/^calendar\/\d{4}-\d{2}-\d{2}$/.test(hash)?hash.slice(9):null;const route=searchDay?'calendar':hash==='menu-month'?'menu':hash==='info/app'?'info':hash==='contact/message'?'committee-contact':hash.startsWith('news/')?'news':hash;if(hash==='menu-month')menuView='month';const pages={home,menu,teachers:teacherPage,afterschool,news,calendar,info,absence:childAbsencePage,'lost-property':lostPropertyPage,contact:contactPage,'committee-contact':committeeMessagePage,registration:registrationPage,'edea-help':edeaHelpPage,regulations:regulationsPage,absences:absencesPage};$('#content').innerHTML=(D.preview&&!contactRoute&&!(route==='news'&&newsIsLoading())?'<div class="preview">Εμφανίζεται το αποθηκευμένο αντίγραφο μέχρι να φορτωθούν οι τελευταίες ενημερώσεις.</div>':'')+(searchDay?searchCalendarPage(searchDay):(pages[route]||home)());if(sharedContactForm)document.querySelector('#committee-message-form')?.replaceWith(sharedContactForm);document.querySelectorAll('nav a').forEach(a=>{const active=a.hash==='#'+route||(['afterschool','lost-property','edea-help','absence','committee-contact','contact'].includes(route)&&a.hash==='#info');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(route==='home'||!pages[route]){bindLunch();bindShortcut();window.bindRecentUpdates?.();}if(route==='menu')bindMenu();if(route==='calendar'&&!searchDay)bindCalendar();if(route==='lost-property')bindLostProperty();if(route==='news'){bindInvitations();bindPhotography();}document.title=($('#content h1')?.textContent||'Αρχική')+' · Ενημέρωση Γονέων';window.bindNotifications?.();refreshSiteSearch();if(hash==='news/christmas-2026-11-29-details/photos')requestAnimationFrame(()=>{const section=document.querySelector('#christmas-party-photos');section?.scrollIntoView({block:'start'});section?.focus({preventScroll:true})});if(hash==='contact/message'||hash==='committee-contact')focusCommitteeMessage();if(hash==='info/app')requestAnimationFrame(()=>{const guide=document.querySelector('#app-guide');guide?.scrollIntoView({block:'start'});guide?.focus({preventScroll:true})})}
addEventListener('hashchange',handleSiteNavigation);initSiteSearch();render();window.initNotifications?.();

if(typeof loadSchoolData==='function')loadSchoolData();




function edeaHomeCard(){return '<section class="card deadline-card edea-home-notice" aria-label="Σημαντική ενημέρωση για το eΔΕΑ"><span class="eyebrow">Σημαντική ενημέρωση</span><h2>eΔΕΑ: Ολοκληρώσατε τα προφίλ σας;</h2><p>Αν δεν έχετε ακόμη δημιουργήσει ή ολοκληρώσει επιτυχώς τα απαραίτητα προφίλ, δείτε τις νέες οδηγίες που μας απέστειλε το σχολείο.</p><a class="btn primary" href="#edea-help">Δείτε τις οδηγίες και τη βοήθεια →</a></section>'}

// Keep navigation early in the reading/tab order on wide mouse-driven desktops.
const desktopLayoutQuery=matchMedia("(min-width:1201px) and (hover:hover) and (pointer:fine)");
function positionSiteNavigation(){const nav=document.querySelector("nav");const anchor=document.querySelector(desktopLayoutQuery.matches?"header":"footer");if(nav&&anchor)anchor.insertAdjacentElement("afterend",nav)}
desktopLayoutQuery.addEventListener("change",positionSiteNavigation);positionSiteNavigation();

// Only return through entries visited inside this page, never to an external site.
const siteNavigationToken=Date.now().toString(36)+Math.random().toString(36).slice(2);
let siteNavigationSequence=0,siteNavigationRestoring=false;
let siteNavigationCurrent={id:0,hash:location.hash||'#home',previous:null,y:window.scrollY||0};
const siteNavigationEntries=new Map([[0,siteNavigationCurrent]]);
function saveSiteNavigationEntry(){try{history.replaceState({...history.state,schoolHubNavigation:{token:siteNavigationToken,id:siteNavigationCurrent.id,hash:siteNavigationCurrent.hash}},'',location.href)}catch{}}
function handleSiteNavigation(){
 const hash=location.hash||'#home',state=history.state?.schoolHubNavigation;
 const known=state?.token===siteNavigationToken&&state.hash===hash?siteNavigationEntries.get(state.id):null;
 siteNavigationRestoring=true;
 siteNavigationCurrent=known||{id:++siteNavigationSequence,hash,previous:siteNavigationCurrent.id,y:0};
 siteNavigationEntries.set(siteNavigationCurrent.id,siteNavigationCurrent);saveSiteNavigationEntry();
 const y=siteNavigationCurrent.y;render();scrollTo(0,y);$('#content').focus({preventScroll:true});
 requestAnimationFrame(()=>{if(known)scrollTo(0,y);siteNavigationRestoring=false;siteNavigationCurrent.y=window.scrollY||0});
}
saveSiteNavigationEntry();
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('scroll',()=>{if(!siteNavigationRestoring)siteNavigationCurrent.y=window.scrollY||0},{passive:true});
document.addEventListener('click',event=>{
 const link=event.target.closest?.('[data-announcement-back]');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 if(siteNavigationCurrent.previous!==null&&siteNavigationEntries.has(siteNavigationCurrent.previous)){event.preventDefault();history.back()}
});
