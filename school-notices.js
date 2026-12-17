// December notices share a safe, editable plain-text format in the content Sheet.
const schoolNoticeDefinitions=[
 {"id":"christmas-celebration-photos-orders-2026","title":"Φωτογραφίες & βίντεο από τη χριστουγεννιάτικη γιορτή","start":"2026-12-22","deadline":true},
 {"id":"registrations-2027-2028","title":"Εγγραφές 2027–2028 · Προετοιμασία έως 31 Δεκεμβρίου"},
 {"id":"christmas-raffle-tickets-2026","title":"Χριστουγεννιάτικη κλήρωση · Λαχνοί και προθεσμία επιστροφής","start":"2026-12-16","deadline":true},
 {
  "id": "december-2026-activities",
  "title": "Δραστηριότητες Δεκεμβρίου · Πρόγραμμα και συμμετοχή €15",
  "start": "2026-12-01",
  "end": "2026-12-22"
 },
 {
  "id": "christmas-school-celebration-2026-12-09",
  "title": "Χριστουγεννιάτικη γιορτή του σχολείου · 9 Δεκεμβρίου",
  "start": "2026-12-09"
 },
 {
  "id": "christmas-music-workshop-2026-12-10",
  "title": "Χριστουγεννιάτικο μουσικό εργαστήρι για παιδιά και γονείς · 10 Δεκεμβρίου",
  "start": "2026-12-10"
 },
 {
  "id": "december-2026-lunch-payment",
  "title": "Ολοήμερο · Σίτιση Δεκεμβρίου",
  "start": "2026-12-11",
  "deadline": true
 },
 {
  "id": "school-collection-times-2026-11-27",
  "title": "Σημείωση σχολείου σχετικά με τις ώρες αποχώρησης"
 },
 {
  "id": "school-health-reminders-2026-11-27",
  "title": "Υπενθυμίσεις υγείας"
 },
 {
  "id": "christmas-cinema-popcorn-2026-12-21",
  "title": "Χριστουγεννιάτικο σινεμά · Δήλωση για το ποπ κορν",
  "start": "2026-12-21",
  "popcorn": true
 }
];
function schoolNoticeFor(n){return schoolNoticeDefinitions.find(d=>d.title===n.title)}
function schoolNoticeId(n){return schoolNoticeFor(n)?.id}
function schoolNoticeRank(n){const i=schoolNoticeDefinitions.findIndex(d=>d.title===n.title);return i<0?100:i}
function schoolNoticeActivity(n){const d=schoolNoticeFor(n);return d?.start?activityStatus(d.start,d.end||d.start,!!d.deadline):null}
function schoolNoticeBody(n){if(n.source==='school-updates-20261215')return december15NoticeBody(n);if(n.source!=='december-2026')return null;const inline=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');return n.text.split(/\n\n+/).map(block=>{const lines=block.split('\n');if(lines.length===1&&lines[0].startsWith('### '))return '<h3 class="school-notice-heading">'+inline(lines[0].slice(4))+'</h3>';if(lines[0].startsWith('|')){const cells=line=>line.split('|').slice(1,-1).map(s=>s.trim());const headings=cells(lines[0]);return '<div class="school-notice-table"><table><thead><tr>'+headings.map(h=>'<th scope="col">'+inline(h)+'</th>').join('')+'</tr></thead><tbody>'+lines.slice(2).map(line=>'<tr>'+cells(line).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}if(lines.every(l=>l.startsWith('- ')))return '<ul class="school-notice-list'+(schoolNoticeId(n)==='december-2026-activities'?' school-programme-list':'')+'">'+lines.map(l=>{let item=inline(l.slice(2));if(schoolNoticeId(n)==='december-2026-activities'){for(const [label,id] of [['Δείτε τη σχετική ανακοίνωση για τις ώρες κάθε τμήματος.','christmas-school-celebration-2026-12-09'],['Δείτε τη σχετική ανακοίνωση για το πρόγραμμα ανά τμήμα.','christmas-music-workshop-2026-12-10']])item=item.replace(label,'<a href="#news/'+id+'">'+label+'</a>')}return '<li>'+item+'</li>'}).join('')+'</ul>';return '<p>'+lines.map(inline).join('<br>')+'</p>'}).join('')}
function schoolNoticeDocuments(n){return ''}
function registrationPdfDocuments(n){if(schoolNoticeId(n)!=='registrations-2027-2028')return '';return "<section class=\"registration-pdf-panel\" aria-label=\"Επίσημα έγγραφα για τις εγγραφές\"><h3 class=\"registration-pdf-heading\"><span class=\"registration-pdf-icon\"><svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6M8 13h8M8 17h6\"/></svg></span>Επίσημα έγγραφα του Υπουργείου</h3><p>Διαβάστε την ανακοίνωση και τον αναλυτικό οδηγό για τα χρονοδιαγράμματα, τα δικαιολογητικά και τις ειδικές περιπτώσεις.</p><div class=\"school-notice-documents\"><a class=\"btn registration-pdf-link\" href=\"registrations-2027-2028-ministry-announcement.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"registration-pdf-copy\"><strong>Ανακοίνωση Υπουργείου</strong><span>PDF · 2 σελίδες</span></span><svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5\"/></svg></a><a class=\"btn registration-pdf-link\" href=\"registrations-2027-2028-parent-guide.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"><span class=\"registration-pdf-copy\"><strong>Οδηγός για γονείς/κηδεμόνες</strong><span>PDF · 10 σελίδες</span></span><svg class=\"ui-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3h7v7m0-7L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5\"/></svg></a></div></section>"}
function schoolNoticeHomeCard(){const next=december15HomeCard();if(next)return next;const t=today();if(t<'2026-12-08'||t>'2026-12-09')return '';return '<section class="card celebration-home-notice" aria-label="Σημαντικές οδηγίες για τη χριστουγεννιάτικη γιορτή"><span class="eyebrow">Σημαντική ενημέρωση</span><h2>Χριστουγεννιάτικη γιορτή · Τετάρτη 9 Δεκεμβρίου</h2><p>Αίθουσα πολλαπλής χρήσης <strong>Κ΄ Δημοτικού Σχολείου</strong></p><p><strong>Το πρωί: προσέλευση στο νηπιαγωγείο έως τις 07:45 για τις τελικές πρόβες.</strong></p><div class="school-notice-table celebration-arrivals"><table><thead><tr><th scope="col">Τμήματα</th><th scope="col">Άφιξη παιδιών</th><th scope="col">Έναρξη</th></tr></thead><tbody><tr><td><strong>A1 και A2</strong></td><td><strong>17:45</strong></td><td><strong>18:00 ακριβώς</strong></td></tr><tr><td><strong>A3, A4 και A5</strong></td><td><strong>19:00</strong></td><td><strong>19:15 ακριβώς</strong></td></tr></tbody></table></div><p>Τα παιδιά να έρθουν <strong>έτοιμα με τις στολές τους</strong> και να παραδοθούν σε εκπαιδευτικό. Η δεύτερη ομάδα να <strong>μην προσέλθει πριν τις 19:00</strong>.</p><p><strong>Επιστροφή στολών: το πρωί της Πέμπτης 10 Δεκεμβρίου.</strong></p><a class="btn primary" href="#news/christmas-school-celebration-2026-12-09">Δείτε όλες τις σημαντικές οδηγίες →</a></section>'}
window.schoolNoticeFor=schoolNoticeFor;window.schoolNoticeId=schoolNoticeId;window.schoolNoticeRank=schoolNoticeRank;window.schoolNoticeActivity=schoolNoticeActivity;window.schoolNoticeBody=schoolNoticeBody;window.schoolNoticeDocuments=schoolNoticeDocuments;window.schoolNoticeHomeCard=schoolNoticeHomeCard;

// Temporary discovery label for the Google/Apple calendar choices; expires after two weeks.
function calendarFeatureNewBadge(){const t=today();return t>='2026-12-04'&&t<'2026-12-18'?' <span class="new-badge">Νέο</span>':''}
function schoolNoticeCalendarOptions(n){
 const id=schoolNoticeId(n),gala=id==='christmas-school-celebration-2026-12-09',music=id==='christmas-music-workshop-2026-12-10';if(!gala&&!music)return null;
 const date=gala?'2026-12-09':'2026-12-10';if(date<today())return '';
 const slots=gala?[['A1 και A2','18:00'],['A3, A4 και A5','19:15']]:[['A1','09:00'],['A2','08:00'],['A3','12:00'],['A4','10:00'],['A5','11:00']];
 {
  const choices=slots.map(([group,time],i)=>{const item={date,time,durationMinutes:45,title:(gala?'Χριστουγεννιάτικη γιορτή':'Χριστουγεννιάτικο μουσικό εργαστήρι')+' · '+group,location:gala?'Αίθουσα πολλαπλής χρήσης Κ΄ Δημοτικού Σχολείου':'Κ΄ Νηπιαγωγείο Λεμεσού (Αγ. Παντελεήμονα)',description:n.title+'\nΤμήματα: '+group+(gala?'\nΆφιξη παιδιών: '+(i===0?'17:45':'19:00')+' με τις στολές τους, παράδοση σε εκπαιδευτικό. Έναρξη ακριβώς στις '+time+'.'+(i===1?' Όχι προσέλευση πριν τις 19:00.':'')+'\nΤο πρωί 9/12: προσέλευση στο νηπιαγωγείο έως 07:45 για τελικές πρόβες. Επιστροφή στολών το πρωί 10/12, χωρίς πλύσιμο.':'')};const google=new URL(googleCalendarUrl(item));google.searchParams.set('details',item.description+'\n\nΠληροφορίες: https://goneisknip.com/#news/'+id+'\nΗ αποθηκευμένη καταχώριση δεν ενημερώνεται αυτόματα.');const file=gala?(i===0?'christmas-celebration-20261209-a1-a2.ics?v=20261208':'christmas-celebration-20261209-a3-a4-a5.ics?v=20261208'):'christmas-music-20261210-'+group.toLowerCase()+'.ics';return '<details class="calendar-export"><summary>'+esc(group)+' · '+time+'–'+calendarEndClock(item)+'</summary><div class="calendar-export-links"><a class="btn" href="'+esc(google.href)+'" target="_blank" rel="noopener noreferrer" aria-label="Google Calendar: '+esc(group)+' · '+time+'">Google Calendar</a><a class="btn" href="'+file+'" aria-label="Apple Calendar: '+esc(group)+' · '+time+'">Apple Calendar'+calendarFeatureNewBadge()+'</a></div></details>'});
  return '<details class="calendar-export"><summary>'+icon('calendar')+' Προσθήκη στο ημερολόγιο'+calendarFeatureNewBadge()+'</summary><p class="muted">Επιλέξτε το τμήμα του παιδιού σας και μετά το ημερολόγιό σας:</p>'+choices.join('')+'<p class="muted">Για Apple Calendar, ανοίξτε το αρχείο .ics και προσθέστε την εκδήλωση. Ελέγξτε την ώρα και επιλέξτε αν θέλετε ειδοποίηση πριν την αποθήκευση.</p><p class="muted">Η καταχώριση αποθηκεύεται στο δικό σας ημερολόγιο και δεν ενημερώνεται αυτόματα.</p></details>';
 }

}
window.schoolNoticeCalendarOptions=schoolNoticeCalendarOptions;

// Personal calendar entries only; parents choose a calendar and whether to set an alert.
function announcementReminder(n){
 const reminders={
  "Εγγραφές 2027–2028 · Προετοιμασία έως 31 Δεκεμβρίου":{"date":"2027-01-05","title":"Έναρξη εγγραφών 2027–2028","dateLabel":"Έναρξη εγγραφών","details":"Οι ηλεκτρονικές εγγραφές για τη σχολική χρονιά 2027–2028 ξεκινούν στις 5 Ιανουαρίου 2027 μέσω του eΔΕΑ (https://edea.schools.ac.cy/). Προθεσμία υποβολής αίτησης: 19 Ιανουαρίου 2027."},
  "Χριστουγεννιάτικη κλήρωση · Λαχνοί και προθεσμία επιστροφής":{date:'2026-12-16',title:'Επιστροφή λαχείων χριστουγεννιάτικης κλήρωσης',details:'Επιστρέψτε το συμπληρωμένο έντυπο μαζί με το αντίστοιχο ποσό. Κάθε παιδί έχει 10 λαχνούς, αξίας €1 ο καθένας.'},
  'Δραστηριότητες Δεκεμβρίου · Πρόγραμμα και συμμετοχή €15':{date:'2026-12-04',title:'Συμμετοχή €15 για τις δραστηριότητες Δεκεμβρίου',details:'Παραδώστε προσωπικά €15 στη δασκάλα του παιδιού σας και υπογράψτε κατά την παράδοση.'},
  'Ολοήμερο · Σίτιση Δεκεμβρίου':{date:'2026-12-11',title:'Σίτιση Δεκεμβρίου · Πληρωμή €50',details:'Παραδώστε €50 προσωπικά στη διεύθυνση του σχολείου κατά την πρωινή προσέλευση και υπογράψτε στον κατάλογο. Όχι χρήματα στις τσάντες των παιδιών.'},
  'Χριστουγεννιάτικη κλήρωση: προσφορά δώρων και κουπονιών':{date:'2026-12-15',title:'Προσφορά δώρων για τη χριστουγεννιάτικη κλήρωση',details:'Παραδώστε τα δώρα ή κουπόνια στο σχολείο, είτε μέσω του παιδιού στην/στον εκπαιδευτικό του είτε προσωπικά.'}
 };
 const item=Object.hasOwn(reminders,n.title)?reminders[n.title]:null;if(!item||item.date<today())return '';
 const next=new Date(Date.parse(item.date+'T12:00:00Z')+86400000).toISOString().slice(0,10);
 const url=new URL('https://calendar.google.com/calendar/render');url.searchParams.set('action','TEMPLATE');url.searchParams.set('text',item.title);url.searchParams.set('dates',item.date.replaceAll('-','')+'/'+next.replaceAll('-',''));url.searchParams.set('ctz','Asia/Nicosia');url.searchParams.set('details',item.details+'\n'+(item.dateLabel||'Προθεσμία')+': '+date(item.date,{day:'numeric',month:'long',year:'numeric'})+'\n\nΠληροφορίες: https://goneisknip.com/#news/'+searchNewsId(n)+'\nΗ καταχώριση δεν ενημερώνεται αυτόματα.');
 const alarm='<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 3 2 6m17-3 3 3M7 20l-2 2m12-2 2 2"/></svg>';
 const files={"Εγγραφές 2027–2028 · Προετοιμασία έως 31 Δεκεμβρίου":"reminder-registrations-20270105.ics","Χριστουγεννιάτικη κλήρωση · Λαχνοί και προθεσμία επιστροφής":"reminder-raffle-tickets-20261216.ics","Δραστηριότητες Δεκεμβρίου · Πρόγραμμα και συμμετοχή €15":"reminder-december-activities-20261204.ics","Ολοήμερο · Σίτιση Δεκεμβρίου":"reminder-december-lunch-20261211.ics","Χριστουγεννιάτικη κλήρωση: προσφορά δώρων και κουπονιών":"reminder-raffle-gifts-20261215.ics"};
 return '<div class="announcement-reminder"><details class="calendar-export"><summary>'+alarm+' Ορισμός υπενθύμισης'+calendarFeatureNewBadge()+'</summary><div class="calendar-export-links"><a class="btn" href="'+esc(url.href)+'" target="_blank" rel="noopener noreferrer" aria-label="Google Calendar: '+esc(item.title)+'">Google Calendar</a><a class="btn" href="'+files[n.title]+'" aria-label="Apple Calendar: '+esc(item.title)+'">Apple Calendar'+calendarFeatureNewBadge()+'</a></div><p class="muted">Επιλέξτε το ημερολόγιό σας. Στο Apple Calendar ανοίξτε το αρχείο .ics. Ορίστε πότε θέλετε ειδοποίηση και αποθηκεύστε την καταχώριση.</p><p class="muted">Η καταχώριση δεν ενημερώνεται αυτόματα.</p></details></div>';
}
window.announcementReminder=announcementReminder;

// Two reviewed announcements published together; each keeps its own stable deep link.
function december15NoticeBody(n){
 const id=schoolNoticeId(n),registration=id==='registrations-2027-2028';
 if(!['christmas-celebration-photos-orders-2026','registrations-2027-2028'].includes(id))return null;
 const inline=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
 const blocks=n.text.split(/\n\n+/);let preparation=false,ages=false,support=false;
 let html=blocks.map(block=>{
  const lines=block.split('\n');
  if(id==='christmas-celebration-photos-orders-2026'&&block==='https://stefanoscy5.gallery.aftershoot.com/2026')return '<p><a class="btn primary" href="https://stefanoscy5.gallery.aftershoot.com/2026" target="_blank" rel="noopener noreferrer">Δείτε τις φωτογραφίες →</a></p>';
  if(lines.length===1&&lines[0].startsWith('### ')){
   let prefix='';if(preparation){prefix='</section>';preparation=false;}
   const heading=lines[0].slice(4);ages=heading==='Ηλικίες εγγραφής';
   if(registration&&heading.startsWith('Μέχρι 31 Δεκεμβρίου')){preparation=true;prefix+='<section class="registration-preparation">';}
   if(registration&&heading==='Χρειάζεστε υποστήριξη;'){support=true;return prefix+registrationPdfDocuments(n)+'<div class="registration-actions"><a class="btn primary" href="https://edea.schools.ac.cy/" target="_blank" rel="noopener noreferrer">Άνοιγμα eΔΕΑ</a><a class="btn" href="#edea-help">Οδηγίες και βοήθεια για το eΔΕΑ</a><a class="btn" href="https://www.moec.gov.cy/dde/ekpaideftikes-perifereies.html" target="_blank" rel="noopener noreferrer">Εκπαιδευτικές περιφέρειες</a></div><details class="notice-support" open><summary>Χρειάζεστε υποστήριξη;</summary>';}
   return prefix+'<h3 class="school-notice-heading">'+inline(heading)+'</h3>';
  }
  if(lines[0].startsWith('|')){const cells=line=>line.split('|').slice(1,-1).map(s=>s.trim());return '<div class="school-notice-table photo-order-table"><table><thead><tr>'+cells(lines[0]).map(c=>'<th scope="col">'+inline(c)+'</th>').join('')+'</tr></thead><tbody>'+lines.slice(2).map(line=>'<tr>'+cells(line).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
  if(lines.every(l=>/^\d+\. /.test(l)))return '<ol>'+lines.map(l=>'<li>'+inline(l.replace(/^\d+\. /,''))+'</li>').join('')+'</ol>';
  if(lines.every(l=>l.startsWith('- ')))return '<ul class="school-notice-list">'+lines.map(l=>'<li>'+inline(l.slice(2))+'</li>').join('')+'</ul>';
  let text=lines.map(inline).join('<br>');
  for(const email of ['cyloginsupport@dits.dmrid.gov.cy','edea-support@schools.ac.cy','dde-eparchiako-lem@schools.ac.cy'])text=text.replace(email,'<a href="mailto:'+email+'">'+email+'</a>');
  if(support)text=text.replace('<strong>22 800600</strong>','<a href="tel:22800600"><strong>22 800600</strong></a>').replace('<strong>25 870280</strong>','<a href="tel:25870280"><strong>25 870280</strong></a>');
  if(block==='Με βάση την ενημέρωση του Υπουργείου Παιδείας.'&&support){support=false;return '</details><p class="muted">'+text+'</p>';}
  return '<p'+(ages?' class="registration-age"':'')+'>'+text+'</p>';
 }).join('');
 if(preparation)html+='</section>';if(support)html+='</details>';return (registration?'<p class="muted">Ενημερώθηκε στις 16 Δεκεμβρίου 2026</p>':id==='christmas-celebration-photos-orders-2026'?'<p class="muted">Ενημερώθηκε στις 17 Δεκεμβρίου 2026</p>':'')+html;
}
function december15HomeCard(){
 const t=today();if(t<'2026-12-15'||t>'2026-12-31')return '';
 if(t<='2026-12-22')return '<section class="card december15-home"><span class="eyebrow">Έως Τρίτη 22 Δεκεμβρίου</span><h2>📸 Φωτογραφίες από τη χριστουγεννιάτικη γιορτή</h2><p>Οι φωτογραφίες είναι πλέον διαθέσιμες <strong>διαδικτυακά</strong>! Παραδώστε την παραγγελία σας <strong>μέχρι την Τρίτη 22 Δεκεμβρίου</strong>.</p><a class="btn" href="#news/christmas-celebration-photos-orders-2026">Δείτε τις φωτογραφίες και τις οδηγίες →</a></section>';
 return '<section class="card december15-home"><span class="eyebrow">Προετοιμασία έως 31 Δεκεμβρίου</span><h2>Εγγραφές για τη σχολική χρονιά 2027–2028</h2><p>Ολοκληρώστε τον λογαριασμό και τα απαραίτητα προφίλ στο eΔΕΑ <strong>έως 31 Δεκεμβρίου</strong>. Οι ηλεκτρονικές εγγραφές θα γίνουν <strong>5–19 Ιανουαρίου 2027</strong>.</p><a class="btn" href="#news/registrations-2027-2028">Δείτε τις οδηγίες και τις ηλικίες εγγραφής →</a></section>';
}
