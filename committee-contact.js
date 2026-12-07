// Public delivery URL only. No account credentials or private messages in this file.
window.COMMITTEE_CONTACT_URL = 'https://script.google.com/macros/s/AKfycbxHCskZkdTyM3f1505MmuSCIsfYjGffex6KvmSsc0zf-it-Um0zMrSPn-x6fUwpH6vY/exec';
window.committeeContactCard = function(){
  return '<a class="card feature committee-message-card" href="#committee-contact"><h2>Επικοινωνία με τον Σύνδεσμο Γονέων</h2><p>Στείλτε μας το μήνυμά σας επώνυμα ή ανώνυμα. →</p></a>';
};
window.committeeContactHomeCard = function(){
  const day=today();
  if(day<'2026-12-07'||day>'2026-12-14')return '';
  return '<a class="card feature" href="#committee-contact"><h3>Επικοινωνία με τον Σύνδεσμο Γονέων</h3><p>Κάτι που σας απασχολεί; Στείλτε μας το μήνυμά σας επώνυμα ή ανώνυμα. →</p></a>';
};
window.committeeContactPage = function(){
  return head('Επικοινωνία με τον Σύνδεσμο Γονέων','Έχετε κάποια πρόταση ή κάτι που σας απασχολεί και θα θέλατε να μοιραστείτε με τον Σύνδεσμο Γονέων; Μπορείτε να στείλετε το μήνυμά σας επώνυμα ή ανώνυμα.')+`<form class="card committee-message-form" id="committee-message-form">
  <label for="committee-message">Το μήνυμά σας <span class="muted">(υποχρεωτικό)</span></label>
  <textarea id="committee-message" name="message" rows="5" maxlength="5000" required placeholder="Γράψτε το μήνυμά σας…"></textarea>
  <label for="committee-name">Όνομα <span class="muted">(προαιρετικό)</span></label>
  <input id="committee-name" name="name" maxlength="120" autocomplete="off">
  <label for="committee-contact">Email ή τηλέφωνο <span class="muted">(προαιρετικό)</span></label>
  <input id="committee-contact" name="contact" maxlength="200" autocomplete="off" aria-describedby="committee-contact-help">
  <p id="committee-contact-help" class="muted committee-contact-help">Συμπληρώστε μόνο αν θέλετε να επικοινωνήσουμε μαζί σας.</p>
  <div class="committee-trap" aria-hidden="true"><label for="committee-website">Website</label><input id="committee-website" name="website" tabindex="-1" autocomplete="off"></div>
  <p><strong>Τα μηνύματα είναι εμπιστευτικά και ορατά μόνο στον Σύνδεσμο Γονέων.</strong></p>
  <p class="muted">Αν δεν αφήσετε στοιχεία επικοινωνίας, δεν θα μπορούμε να σας απαντήσουμε.</p>
  <button class="btn primary" type="submit">Αποστολή μηνύματος</button>
  <p class="committee-message-status" role="status" aria-live="polite" hidden></p>
  </form>`;
};

// Transient state lives only on the form element, never browser storage or analytics.
async function committeeRequest(url, options){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
  try{
    const response=await fetch(url,{...options,credentials:'omit',cache:'no-store',signal:controller.signal});
    if(!response.ok)throw new Error('Network response');
    return await response.json();
  }finally{clearTimeout(timeout)}
}
if(typeof document!=='undefined')document.addEventListener('submit',async event=>{
  const form=event.target;
  if(form.id!=='committee-message-form')return;
  event.preventDefault();
  if(form.dataset.sending==='true'||form.dataset.sent==='true'||!form.reportValidity())return;
  const button=form.querySelector('button[type="submit"]'),status=form.querySelector('[role="status"]');
  const data=Object.fromEntries(new FormData(form));
  form.dataset.sending='true';button.disabled=true;status.hidden=false;status.classList.remove('error');status.textContent='Αποστολή…';
  try{
    if(form.contactPayload!==JSON.stringify(data)){form.contactToken=null;}
    if(!form.contactToken){
      const issued=await committeeRequest(window.COMMITTEE_CONTACT_URL+'?api=token&t='+Date.now());
      if(typeof issued.token!=='string')throw new Error('No token');
      form.contactToken=issued.token;form.contactPayload=JSON.stringify(data);
      await new Promise(resolve=>setTimeout(resolve,2200));
    }
    data.token=form.contactToken;
    const result=await committeeRequest(window.COMMITTEE_CONTACT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(data)});
    if(result.ok!==true){form.contactToken=null;throw new Error('Delivery rejected');}
    form.reset();form.querySelectorAll('input,textarea').forEach(el=>el.disabled=true);
    button.textContent='Το μήνυμα στάλθηκε';status.textContent='Σας ευχαριστούμε. Το μήνυμά σας στάλθηκε στον Σύνδεσμο Γονέων.';
    form.dataset.sent='true';
  }catch(error){
    button.disabled=false;status.classList.add('error');
    status.textContent='Δεν επιβεβαιώθηκε η αποστολή. Το μήνυμά σας παραμένει στη φόρμα. Παρακαλούμε δοκιμάστε ξανά.';
  }finally{form.dataset.sending='false'}
});
