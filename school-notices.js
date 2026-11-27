// December notices share a safe, editable plain-text format in the content Sheet.
const schoolNoticeDefinitions=[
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
function schoolNoticeBody(n){if(n.source!=='december-2026')return null;const inline=s=>esc(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');return n.text.split(/\n\n+/).map(block=>{const lines=block.split('\n');if(lines[0].startsWith('|')){const cells=line=>line.split('|').slice(1,-1).map(s=>s.trim());const headings=cells(lines[0]);return '<div class="school-notice-table"><table><thead><tr>'+headings.map(h=>'<th scope="col">'+inline(h)+'</th>').join('')+'</tr></thead><tbody>'+lines.slice(2).map(line=>'<tr>'+cells(line).map(c=>'<td>'+inline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}if(lines.every(l=>l.startsWith('- ')))return '<ul class="school-notice-list'+(schoolNoticeId(n)==='december-2026-activities'?' school-programme-list':'')+'">'+lines.map(l=>{let item=inline(l.slice(2));if(schoolNoticeId(n)==='december-2026-activities'){for(const [label,id] of [['Δείτε τη σχετική ανακοίνωση για τις ώρες κάθε τμήματος.','christmas-school-celebration-2026-12-09'],['Δείτε τη σχετική ανακοίνωση για το πρόγραμμα ανά τμήμα.','christmas-music-workshop-2026-12-10']])item=item.replace(label,'<a href="#news/'+id+'">'+label+'</a>')}return '<li>'+item+'</li>'}).join('')+'</ul>';return '<p>'+lines.map(inline).join('<br>')+'</p>'}).join('')}
function schoolNoticeDocuments(n){return ''}
function schoolNoticeHomeCard(){const t=today();if(t<'2026-11-30'||t>'2026-12-22')return '';return '<section class="card info-section december-home"><h2>Δεκέμβριος στο σχολείο μας</h2><p>'+(t<='2026-12-01'?'Ημέρα του Κόκκινου · 1 Δεκεμβρίου<br>':'')+(t<='2026-12-04'?'Συμμετοχή €15 έως 4 Δεκεμβρίου':'Γιορτές, εργαστήρια και δραστηριότητες για τα παιδιά μας.')+'</p><a class="btn" href="#news/december-2026-activities">Δείτε το πρόγραμμα και τις οδηγίες →</a></section>'}
window.schoolNoticeFor=schoolNoticeFor;window.schoolNoticeId=schoolNoticeId;window.schoolNoticeRank=schoolNoticeRank;window.schoolNoticeActivity=schoolNoticeActivity;window.schoolNoticeBody=schoolNoticeBody;window.schoolNoticeDocuments=schoolNoticeDocuments;window.schoolNoticeHomeCard=schoolNoticeHomeCard;

function schoolNoticeCalendarOptions(n){
 const id=schoolNoticeId(n),gala=id==='christmas-school-celebration-2026-12-09',music=id==='christmas-music-workshop-2026-12-10';if(!gala&&!music)return null;
 const date=gala?'2026-12-09':'2026-12-10';if(date<today())return '';
 const slots=gala?[['Α΄1 και Α΄2','18:00'],['Α΄3, Α΄4 και Α΄5','19:15']]:[['A1','09:00'],['A2','08:00'],['A3','12:00'],['A4','10:00'],['A5','11:00']];
 return '<details class="calendar-export"><summary>'+icon('calendar')+' Προσθήκη στο ημερολόγιο</summary><p class="muted">Επιλέξτε το τμήμα του παιδιού σας:</p><div class="calendar-export-links">'+slots.map(([group,time])=>{const item={date,time,durationMinutes:45,title:(gala?'Χριστουγεννιάτικη γιορτή':'Χριστουγεννιάτικο μουσικό εργαστήρι')+' · '+group,location:'Κ΄ Νηπιαγωγείο Λεμεσού (Αγ. Παντελεήμονα)',description:n.title+'\nΤμήματα: '+group};const url=new URL(googleCalendarUrl(item));url.searchParams.set('details',item.description+'\n\nΠληροφορίες: https://goneisknip.com/#news/'+id+'\nΗ αποθηκευμένη καταχώριση δεν ενημερώνεται αυτόματα.');return '<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(url.href)+'" aria-label="Google Calendar: '+esc(item.title)+' · '+time+'">'+esc(group)+' · '+time+'–'+calendarEndClock(item)+' ↗</a>'}).join('')+'</div><p class="muted">Ανοίγει στο Google Calendar. Η καταχώριση αποθηκεύεται στο δικό σας ημερολόγιο και δεν ενημερώνεται αυτόματα.</p></details>';
}
window.schoolNoticeCalendarOptions=schoolNoticeCalendarOptions;
