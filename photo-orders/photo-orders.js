'use strict';

const PHOTO_PACKAGES = Object.freeze({
  '1': Object.freeze({price:17, email:false, photos:false}),
  '2': Object.freeze({price:14, email:true, photos:false}),
  '3': Object.freeze({price:25, email:false, photos:true}),
  '4': Object.freeze({price:22, email:true, photos:true})
});
const PHOTOGRAPHER_PHONE = '+35799827574';
const SCHOOL_CLASSES = Object.freeze(['A1','A2','A3','A4','A5']);
const cleanLine = value => String(value ?? '').replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, ' ').trim();
const euro = value => '€' + new Intl.NumberFormat('el-GR', {minimumFractionDigits:2, maximumFractionDigits:2}).format(value);

function prepareOrder(raw) {
  const packageId = String(raw.packageId || '');
  const pkg = PHOTO_PACKAGES[packageId] || null;
  const extras = values => (Array.isArray(values) ? values : []).map(cleanLine).filter(Boolean);
  return {
    studentName:cleanLine(raw.studentName), studentClass:cleanLine(raw.studentClass), packageId,
    email:pkg?.email ? cleanLine(raw.email) : '',
    included:pkg?.photos ? Array.from({length:5}, (_, i) => cleanLine(raw.included?.[i])) : [],
    small:extras(raw.small), large:extras(raw.large)
  };
}

function orderPrice(order) {
  const base = PHOTO_PACKAGES[order.packageId]?.price || 0;
  const small = order.small.length * 2, large = order.large.length * 7;
  return {base, small, large, total:base + small + large};
}

function validateOrder(order) {
  const errors = [];
  if (!order.studentName) errors.push({id:'student-name', message:'Συμπληρώστε το ονοματεπώνυμο του παιδιού.'});
  else if (order.studentName.length > 160) errors.push({id:'student-name', message:'Το ονοματεπώνυμο πρέπει να έχει έως 160 χαρακτήρες.'});
  if (!SCHOOL_CLASSES.includes(order.studentClass)) errors.push({id:'student-class', message:'Επιλέξτε την τάξη του παιδιού.'});
  const pkg = PHOTO_PACKAGES[order.packageId];
  if (!pkg) errors.push({id:'package-1', errorId:'package-error', message:'Επιλέξτε ένα πακέτο φωτογράφισης.'});
  if (pkg?.email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(order.email) || order.email.length > 254)) {
    errors.push({id:'order-email', message:'Συμπληρώστε μια έγκυρη διεύθυνση email, π.χ. onoma@example.com.'});
  }
  if (pkg?.photos) for (let i=0; i<5; i++) {
    if (!order.included[i]) errors.push({id:'included-'+(i+1), message:'Συμπληρώστε τον κωδικό για τη Φωτογραφία '+(i+1)+'.'});
    else if (order.included[i].length > 64) errors.push({id:'included-'+(i+1), message:'Ο κωδικός φωτογραφίας πρέπει να έχει έως 64 χαρακτήρες.'});
  }
  return errors;
}

function orderMessage(order) {
  if (validateOrder(order).length) throw new Error('Η παραγγελία δεν είναι πλήρης.');
  const price = orderPrice(order);
  const lines = [
    'ΠΑΡΑΓΓΕΛΙΑ ΧΡΙΣΤΟΥΓΕΝΝΙΑΤΙΚΗΣ ΦΩΤΟΓΡΑΦΙΣΗΣ', '',
    'Ονοματεπώνυμο: ' + order.studentName, 'Τάξη: ' + order.studentClass, '',
    'Πακέτο: ' + order.packageId + ' (' + euro(price.base) + ')'
  ];
  if (order.email) lines.push('Email: ' + order.email);
  if (order.included.length) lines.push('Φωτογραφίες πακέτου: ' + order.included.join(', '));
  if (order.small.length) lines.push('Επιπλέον 15×20: ' + order.small.join(', ') + ' (' + euro(price.small) + ')');
  if (order.large.length) lines.push('Επιπλέον 20×30: ' + order.large.join(', ') + ' (' + euro(price.large) + ')');
  lines.push('', 'Συνολικό ποσό: ' + euro(price.total));
  return lines.join('\n');
}

function isAppleMobile(device) {
  const agent = device?.userAgent || '';
  return /iPhone|iPad|iPod/i.test(agent) || (/Macintosh|MacIntel/i.test(agent + ' ' + (device?.platform || '')) && device?.maxTouchPoints > 1);
}

function smsLink(message, device) {
  // iOS commonly uses &body=; Android uses ?body=. Real-device support varies.
  return 'sms:' + PHOTOGRAPHER_PHONE + (isAppleMobile(device) ? '&body=' : '?body=') + encodeURIComponent(message);
}

async function copyText(text, browser, doc) {
  try {
    if (browser.clipboard?.writeText) { await browser.clipboard.writeText(text); return true; }
  } catch { /* Continue with a user-initiated fallback; never log order content. */ }
  const active = doc.activeElement;
  const buffer = doc.createElement('textarea');
  buffer.value = text;
  buffer.readOnly = true;
  buffer.className = 'copy-buffer';
  buffer.setAttribute('aria-label', 'Προσωρινό κείμενο αντιγραφής');
  doc.body.append(buffer);
  let copied = false;
  try {
    buffer.focus({preventScroll:true}); buffer.select(); buffer.setSelectionRange(0, buffer.value.length);
    copied = typeof doc.execCommand === 'function' && doc.execCommand('copy') === true;
  } catch { /* The visible manual-copy field is the final fallback. */ }
  finally { buffer.value = ''; buffer.remove(); active?.focus?.({preventScroll:true}); }
  return copied;
}

function initPhotoOrders(doc, browser, win, enabled) {
  const get = id => doc.getElementById(id);
  const form = get('order-form');
  if (!enabled) { get('closed-message').hidden = false; form.remove(); return; }
  form.hidden = false;
  const create = (tag, className, text) => {
    const element = doc.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const radios = Array.from(form.querySelectorAll('input[name="package"]'));
  radios.forEach(input => { input.id = 'package-' + input.value; });
  function codeField(id, label) {
    const box = create('div', 'field'), name = create('label', '', label);
    name.htmlFor = id;
    const input = create('input');
    input.id = id; input.name = id; input.type = 'text'; input.maxLength = 64;
    input.autocomplete = 'off'; input.spellcheck = false;
    input.setAttribute('autocapitalize', 'none');
    input.setAttribute('aria-describedby', id + '-error');
    const error = create('p', 'error'); error.id = id + '-error'; error.hidden = true;
    box.append(name, input, error);
    return {box, input};
  }
  for (let i=1; i<=5; i++) {
    const {box, input} = codeField('included-'+i, 'Φωτογραφία '+i);
    input.required = true;
    get('included-fields').append(box);
  }
  let nextExtra = 0;
  function readOrder() {
    return prepareOrder({
      studentName:get('student-name').value, studentClass:get('student-class').value,
      packageId:radios.find(input => input.checked)?.value || '', email:get('order-email').value,
      included:Array.from({length:5}, (_, i) => get('included-'+(i+1)).value),
      small:Array.from(get('extra-small-fields').querySelectorAll('input')).map(input => input.value),
      large:Array.from(get('extra-large-fields').querySelectorAll('input')).map(input => input.value)
    });
  }
  function clearErrors() {
    form.querySelectorAll('[aria-invalid]').forEach(element => element.removeAttribute('aria-invalid'));
    form.querySelectorAll('.error').forEach(element => { element.textContent = ''; element.hidden = true; });
    get('validation-summary').replaceChildren(); get('validation-summary').hidden = true;
  }
  function clearCopy() {
    get('copy-feedback').textContent = '';
    get('payment-feedback').textContent = '';
    get('manual-copy-text').value = ''; get('manual-copy').hidden = true;
  }
  function showErrors(errors) {
    clearErrors();
    const summary = get('validation-summary');
    summary.append(create('strong', '', 'Παρακαλούμε ελέγξτε τα παρακάτω πεδία:'));
    const list = create('ul');
    for (const error of errors) {
      const input = get(error.id), message = get(error.errorId || error.id+'-error');
      input?.setAttribute('aria-invalid', 'true');
      if (message) { message.textContent = error.message; message.hidden = false; }
      const item = create('li'), link = create('a', '', error.message);
      link.href = '#'+error.id; item.append(link); list.append(item);
    }
    summary.append(list); summary.hidden = false;
    get(errors[0].id)?.focus();
  }
  function update() {
    const order = readOrder(), price = orderPrice(order), pkg = PHOTO_PACKAGES[order.packageId];
    get('email-section').hidden = !pkg?.email;
    get('order-email').disabled = !pkg?.email; get('order-email').required = !!pkg?.email;
    get('included-section').hidden = !pkg?.photos; get('included-section').disabled = !pkg?.photos;
    get('summary-package').textContent = pkg ? 'Πακέτο '+order.packageId+' · '+euro(price.base) : 'Δεν έχει επιλεγεί';
    get('summary-email-row').hidden = !pkg?.email;
    get('summary-email').textContent = order.email || 'Δεν συμπληρώθηκε';
    get('summary-included-row').hidden = !pkg?.photos;
    get('summary-included').textContent = order.included.filter(Boolean).join(', ') || 'Δεν συμπληρώθηκαν';
    for (const kind of ['small','large']) {
      const codes = order[kind];
      get('summary-'+kind).textContent = codes.length+' · '+euro(price[kind]);
      get('extra-'+kind+'-subtotal').textContent = codes.length+' '+(codes.length===1?'φωτογραφία':'φωτογραφίες')+' · '+euro(price[kind]);
      get('summary-'+kind+'-codes-row').hidden = !codes.length;
      get('summary-'+kind+'-codes').textContent = codes.join(', ');
    }
    get('total').textContent = euro(price.total);
  }
  form.addEventListener('input', () => { clearErrors(); clearCopy(); update(); });
  form.addEventListener('change', () => { clearErrors(); clearCopy(); update(); });
  form.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.add, size = kind==='small'?'15×20':'20×30';
    const id = 'extra-'+kind+'-'+(++nextExtra);
    const row = create('div', 'photo-entry');
    const {box, input} = codeField(id, 'Κωδικός φωτογραφίας '+size);
    const remove = create('button', 'remove-photo', '×');
    remove.type = 'button'; remove.setAttribute('aria-label', 'Αφαίρεση φωτογραφίας '+size);
    remove.addEventListener('click', () => { row.remove(); clearErrors(); clearCopy(); update(); button.focus(); });
    row.append(box, remove); get('extra-'+kind+'-fields').append(row);
    clearCopy(); update(); input.focus();
  }));
  async function copyValue(value, success, feedback) {
    const copied = await copyText(value, browser, doc);
    if (copied) feedback.textContent = success;
    else {
      feedback.textContent = 'Δεν ήταν δυνατή η αυτόματη αντιγραφή. Αντιγράψτε το κείμενο από το παρακάτω πεδίο.';
      get('manual-copy').hidden = false; get('manual-copy-text').value = value;
      get('manual-copy-text').focus(); get('manual-copy-text').select();
    }
  }
  get('copy-phone').addEventListener('click', () => { clearCopy(); void copyValue('99827574', 'Ο αριθμός τηλεφώνου αντιγράφηκε.', get('payment-feedback')); });
  function validatedMessage() {
    clearCopy(); const order = readOrder(), errors = validateOrder(order);
    if (errors.length) { showErrors(errors); return null; }
    clearErrors(); return orderMessage(order);
  }
  get('copy-order').addEventListener('click', () => {
    const message = validatedMessage();
    if (message !== null) void copyValue(message, 'Η παραγγελία αντιγράφηκε. Μπορείτε να τη στείλετε στον φωτογράφο στο 99827574.', get('copy-feedback'));
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = validatedMessage();
    if (message === null) return;
    get('copy-feedback').textContent = 'Για την ολοκλήρωση της παραγγελίας σας, πατήστε «Αποστολή» στην εφαρμογή μηνυμάτων του κινητού σας.';
    // This hands an SMS draft to the device. It does not send an SMS or confirm delivery.
    win.location.href = smsLink(message, browser);
  });
  function resetPrivateFields() {
    form.reset();
    get('extra-small-fields').replaceChildren(); get('extra-large-fields').replaceChildren();
    clearErrors(); clearCopy(); update();
  }
  win.addEventListener('pageshow', event => { if (event.persisted) resetPrivateFields(); });
  win.addEventListener('pagehide', event => { if (event.persisted) resetPrivateFields(); });
  update();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {PHOTO_PACKAGES, SCHOOL_CLASSES, PHOTOGRAPHER_PHONE, cleanLine, euro, prepareOrder, orderPrice, validateOrder, orderMessage, isAppleMobile, smsLink, copyText, initPhotoOrders};
} else if (typeof document !== 'undefined') {
  initPhotoOrders(document, navigator, window, typeof PHOTO_ORDERS_ENABLED !== 'undefined' && PHOTO_ORDERS_ENABLED === true);
}
