/* =========================================================================
   NOVA - HIKNOVA Studio website chatbot (front end)
   Paste your Google Apps Script web-app URL below (ends with /exec).
   Until then, Nova answers from built-in website facts (backup mode).
   ========================================================================= */
(function () {
  'use strict';
  var NOVA_API = 'https://script.google.com/macros/s/AKfycbwt7dCRxdBTJi8ESNQXBdAr1y2LRoAnQ3G99Yj2SbZhkC9T7b4lJHRFpg3TruEXE4i8/exec';   // <-- paste your Apps Script URL here, e.g. 'https://script.google.com/macros/s/XXXX/exec'

  var GOLD = '#C9A45C';
  var css = `
  .nv-panel{position:fixed;right:22px;bottom:92px;z-index:80;width:380px;max-width:calc(100vw - 24px);height:560px;max-height:calc(100vh - 120px);
    background:#14120D;border:1px solid rgba(201,164,92,.35);border-radius:24px;box-shadow:0 30px 80px -10px rgba(0,0,0,.7);display:flex;flex-direction:column;
    overflow:hidden;opacity:0;transform:translateY(16px) scale(.97);pointer-events:none;transition:.25s ease;font-family:'Montserrat',system-ui,sans-serif;color:#F4EDE1}
  .nv-panel.open{opacity:1;transform:none;pointer-events:auto}
  .nv-head{display:flex;align-items:center;gap:12px;padding:16px 18px;background:linear-gradient(135deg,#1C1912,#0E0D0B);border-bottom:1px solid rgba(201,164,92,.25)}
  .nv-av{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#C9A45C,#E8CF95);display:grid;place-items:center;color:#0E0D0B;font:700 20px 'Cinzel',serif;position:relative;flex:none}
  .nv-av:after{content:'';position:absolute;right:0;bottom:1px;width:11px;height:11px;border-radius:50%;background:#4ADE80;border:2px solid #14120D}
  .nv-head b{display:block;font:700 16px 'Cinzel',serif;color:#E8CF95;letter-spacing:.04em}.nv-head small{color:#B8AE9C;font-size:12px}
  .nv-x{margin-left:auto;background:rgba(255,255,255,.06);border:0;color:#F4EDE1;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:16px}
  .nv-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
  .nv-m{max-width:84%;padding:10px 14px;border-radius:16px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word;animation:nvIn .25s ease}
  .nv-b{align-self:flex-start;background:#221E16;border:1px solid rgba(201,164,92,.18);border-radius:16px 16px 16px 4px}
  .nv-u{align-self:flex-end;background:linear-gradient(135deg,#C9A45C,#E8CF95);color:#0E0D0B;border-radius:16px 16px 4px 16px;font-weight:500}
  .nv-m[dir=rtl]{font-family:'Noto Nastaliq Urdu','Jameel Noori Nastaleeq',serif;line-height:2}
  @keyframes nvIn{from{opacity:0;transform:translateY(6px)}}
  .nv-dots{display:inline-flex;gap:4px}.nv-dots i{width:7px;height:7px;border-radius:50%;background:#C9A45C;animation:nvB 1s infinite}.nv-dots i:nth-child(2){animation-delay:.15s}.nv-dots i:nth-child(3){animation-delay:.3s}
  @keyframes nvB{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}
  .nv-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 14px 10px}
  .nv-chip{border:1.5px solid rgba(201,164,92,.35);background:transparent;color:#F4EDE1;border-radius:999px;padding:7px 12px;font:600 12.5px 'Montserrat',sans-serif;cursor:pointer}
  .nv-chip:hover{border-color:#C9A45C;color:#E8CF95}
  .nv-in{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(201,164,92,.2);background:#0E0D0B}
  .nv-in input{flex:1;min-width:0;background:#1C1912;border:1px solid rgba(201,164,92,.2);border-radius:999px;padding:12px 16px;color:#F4EDE1;font:14px 'Montserrat',sans-serif;outline:none}
  .nv-in input:focus{border-color:#C9A45C}
  .nv-in button{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:linear-gradient(135deg,#C9A45C,#E8CF95);color:#0E0D0B;font-size:18px;cursor:pointer}
  .nv-in button:disabled{opacity:.5;cursor:default}
  .nv-foot{font-size:11px;color:#8A8170;text-align:center;padding:0 12px 10px;background:#0E0D0B}
  .nv-foot a{color:#C9A45C}
  .nv-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
  .nv-log{overscroll-behavior:contain}
  html.nv-open .fab{animation:none!important}
  @media(max-width:520px){
    .nv-panel{left:0;right:0;top:0;bottom:auto;width:100%;max-width:100%;height:var(--nvh,100dvh);max-height:none;border-radius:0;border:0;transform:translateY(var(--nvtop,0px)) scale(.98);transition:opacity .2s ease}
    .nv-panel.open{transform:translateY(var(--nvtop,0px))}
    .nv-in input{font-size:16px}
    html.nv-open,html.nv-open body{overflow:hidden;overscroll-behavior:none}
    html.nv-open .fab{display:none!important}
  }`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- backup answers (same public facts as the backend, never prices) ----------
  var PRICE = 'Every project is different, so pricing is handled personally by Tehmina. She sends a quote after your free demo, and you see your website working before paying anything. Would you like to tell me about your business?';
  var PRICE_UR = 'ہر پروجیکٹ مختلف ہوتا ہے، اس لیے قیمت تہمینہ خود بتاتی ہیں۔ مفت ڈیمو کے بعد وہ آپ کو ذاتی کوٹ بھیجیں گی۔';
  var LOCAL = [
    [/urdu|اردو/i, 'جی ہاں! میں اردو میں بات کر سکتی ہوں۔ بتائیے، آپ کو کس قسم کی ویب سائٹ یا اسسٹنٹ چاہیے؟'],
    [/price|cost|how much|quote|charge|budget|rate|fee|discount|qeemat|kitn[ae]|paise|rupay|قیمت|کتنے|پیسے/i, PRICE],
    [/demo|free|sample|try|example|video|مفت|ڈیمو/i, 'Yes! Tehmina builds a free sample website for your business, usually in 1 to 2 days, and sends you a short video. You can also watch sample websites in the "Demo websites" section on this page.'],
    [/whatsapp|text|sms/i, 'Yes. The assistant can answer on your website, WhatsApp and text, day and night, and alerts you about every new lead.'],
    [/how long|time|fast|days|when/i, 'A free demo usually takes 1 to 2 days. For the finished website, Tehmina gives you a clear date before starting.'],
    [/pehchan/i, 'Pehchan AI is Tehmina\'s own project: a missing-child and missing-person search app. It is a prototype in testing with sample data only.'],
    [/service|build|make|offer|website|site|assistant|chatbot|ویب/i, 'HIKNOVA builds modern, mobile-first websites, AI assistants for your website, WhatsApp and text, and smart tools like calculators and dashboards.'],
    [/who|tehmina|about|where|founder/i, 'HIKNOVA Studio is run by Tehmina Abro in Sindh, Pakistan, building websites and AI assistants for small businesses in the US and worldwide.'],
    [/contact|email|reach|talk/i, 'You can email hiknovastudio@gmail.com. Tehmina replies within one working day.']
  ];
  function localAnswer(q) {
    var ur = /[؀-ۿ]/.test(q);
    for (var i = 0; i < LOCAL.length; i++) if (LOCAL[i][0].test(q)) return (LOCAL[i][1] === PRICE && ur) ? PRICE_UR : LOCAL[i][1];
    return ur ? 'اس بارے میں تہمینہ بہتر بتا سکیں گی۔ براہ کرم hiknovastudio@gmail.com پر ای میل کریں۔'
              : 'Good question! Tehmina can answer that best. Please email hiknovastudio@gmail.com and she\'ll reply within one working day.';
  }

  // ---------- session id (random, no personal data) ----------
  function newId() {
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  var sid; try { sid = sessionStorage.getItem('nova_sid'); if (!sid) { sid = newId(); sessionStorage.setItem('nova_sid', sid); } } catch (e) { sid = newId(); }

  // ---------- talking to the backend ----------
  var busy = false;
  function askNova(q, done) {
    if (!NOVA_API) { setTimeout(function () { done(localAnswer(q)); }, 700); return; }
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 25000);
    fetch(NOVA_API, { method: 'POST', body: JSON.stringify({ sid: sid, msg: q, hp: hpVal() }), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (d) { clearTimeout(timer); done((d && typeof d.reply === 'string' && d.reply) || localAnswer(q)); })
      .catch(function () { clearTimeout(timer); done(localAnswer(q)); });
  }

  // ---------- build the floating chat ----------
  var panel = document.createElement('div');
  panel.className = 'nv-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Chat with Nova');
  panel.innerHTML =
    '<div class="nv-head"><div class="nv-av">N</div><div><b>NOVA</b><small>HIKNOVA assistant · replies instantly</small></div><button class="nv-x" type="button" aria-label="Close chat">✕</button></div>' +
    '<div class="nv-log" aria-live="polite"></div><div class="nv-chips"></div>' +
    '<form class="nv-in"><input type="text" maxlength="600" placeholder="Ask Nova anything… / اردو میں بھی پوچھیں" aria-label="Your message" autocomplete="off">' +
    '<input class="nv-hp" tabindex="-1" autocomplete="off" aria-hidden="true" name="website_url"><button type="submit" aria-label="Send">➤</button></form>' +
    '<div class="nv-foot">Your details are only used to reply to you. · <a href="mailto:hiknovastudio@gmail.com">Email instead</a></div>';
  document.body.appendChild(panel);
  var log = panel.querySelector('.nv-log'), form = panel.querySelector('.nv-in'), input = form.querySelector('input[type=text]'),
      btn = form.querySelector('button'), chipsBox = panel.querySelector('.nv-chips'), hp = panel.querySelector('.nv-hp');
  function hpVal() { return hp.value || ''; }

  function bubble(who, text, box) {
    var d = document.createElement('div');
    d.className = 'nv-m ' + (who === 'u' ? 'nv-u' : 'nv-b');
    d.textContent = text;                                  // text only: no HTML can run
    if (/[؀-ۿ]/.test(text)) d.setAttribute('dir', 'rtl');
    (box || log).appendChild(d);
    // If Nova mentions the demo websites, add a button that scrolls to them (no links in the text itself).
    var demos = document.getElementById('demos');
    if (who !== 'u' && demos && /demo websites|sample websites|ڈیمو ویب سائٹس/i.test(text)) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'nv-chip'; b.style.alignSelf = 'flex-start';
      b.textContent = '▶ See demo websites';
      b.onclick = function () { closeChat(); demos.scrollIntoView({ behavior: 'smooth' }); };
      (box || log).appendChild(b);
    }
    (box || log).scrollTop = 1e9;
    return d;
  }
  function typing(box) {
    var d = document.createElement('div'); d.className = 'nv-m nv-b'; d.innerHTML = '<span class="nv-dots"><i></i><i></i><i></i></span>';
    (box || log).appendChild(d); (box || log).scrollTop = 1e9; return d;
  }
  function send(q, box) {
    q = String(q || '').trim(); if (!q || busy) return;
    busy = true; btn.disabled = true;
    bubble('u', q, box); var t = typing(box);
    askNova(q, function (reply) { t.remove(); bubble('b', reply, box); busy = false; btn.disabled = false; });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value; input.value = ''; send(q); chipsBox.style.display = 'none'; });

  [['Get a free demo', 'I would like a free demo for my business'], ['What do you build?', 'What services does HIKNOVA offer?'],
   ['How does it work?', 'How does the process work?'], ['اردو میں بات کریں', 'کیا آپ اردو میں بات کر سکتی ہیں؟']].forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nv-chip'; b.textContent = c[0];
    b.onclick = function () { chipsBox.style.display = 'none'; send(c[1]); }; chipsBox.appendChild(b);
  });

  var greeted = false;
  function openChat() {
    panel.classList.add('open'); document.documentElement.classList.add('nv-open'); fitPanel();
    if (!greeted) { greeted = true; bubble('b', 'Hi! I\'m Nova 👋 the HIKNOVA assistant. Ask me about websites, AI assistants or a free demo for your business.'); bubble('b', 'آپ اردو میں بھی بات کر سکتے ہیں۔'); }
    if (window.innerWidth > 520) setTimeout(function () { input.focus(); }, 250);
  }
  function closeChat() { panel.classList.remove('open'); document.documentElement.classList.remove('nv-open'); }
  // Keep the panel steady on phones: follow the visible area (keyboard, address bar) instead of jumping
  function fitPanel() {
    var vv = window.visualViewport;
    if (!vv || window.innerWidth > 520) { panel.style.removeProperty('--nvh'); panel.style.removeProperty('--nvtop'); return; }
    panel.style.setProperty('--nvh', Math.round(vv.height) + 'px');
    panel.style.setProperty('--nvtop', Math.round(vv.offsetTop) + 'px');
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitPanel);
    window.visualViewport.addEventListener('scroll', fitPanel);
  }
  window.addEventListener('resize', fitPanel);
  panel.querySelector('.nv-x').onclick = closeChat;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeChat(); });

  // Turn the existing gold "Get a free demo" button into the Nova button.
  var fab = document.querySelector('.fab');
  if (!fab) { fab = document.createElement('a'); fab.className = 'fab'; document.body.appendChild(fab); }
  fab.setAttribute('href', '#'); fab.setAttribute('aria-label', 'Chat with Nova');
  fab.textContent = '💬 Ask Nova';
  fab.addEventListener('click', function (e) { e.preventDefault(); panel.classList.contains('open') ? closeChat() : openChat(); });
  window.openNova = openChat;


  // ---------- "Book a free demo" form: save to Google Sheet + email alert ----------
  var cf = document.querySelector('#contact form');
  if (cf) {
    cf.removeAttribute('onsubmit'); cf.onsubmit = null;
    var hp2 = document.createElement('input'); hp2.className = 'nv-hp'; hp2.tabIndex = -1; hp2.autocomplete = 'off'; hp2.setAttribute('aria-hidden', 'true'); hp2.name = 'company_site';
    cf.appendChild(hp2);
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var ins = cf.querySelectorAll('input:not(.nv-hp)'), sel = cf.querySelector('select'), sb = cf.querySelector('button[type=submit],button');
      var data = { type: 'demo_form', name: (ins[0] || {}).value || '', business: (ins[1] || {}).value || '',
                   email: (cf.querySelector('input[type=email]') || {}).value || '', interest: sel ? sel.value : '', hp: hp2.value };
      function thanks() {
        cf.innerHTML = '<h3>Thank you! 🙌</h3><p class="sub">Your free demo request has reached Tehmina. She will email you personally within one working day.</p>';
      }
      function failed() {
        if (sb) { sb.disabled = false; sb.textContent = 'Request my free demo →'; }
        var m = cf.querySelector('.nv-err') || cf.appendChild(Object.assign(document.createElement('p'), { className: 'nv-err' }));
        m.style.cssText = 'color:#E8CF95;font-size:14px;margin-top:10px';
        m.textContent = 'Sorry, something went wrong. Please email hiknovastudio@gmail.com and Tehmina will reply within one working day.';
      }
      if (!NOVA_API) { failed(); return; }
      if (sb) { sb.disabled = true; sb.textContent = 'Sending…'; }
      fetch(NOVA_API, { method: 'POST', body: JSON.stringify(data) })
        .then(function (r) { return r.json(); })
        .then(function (d) { d && d.ok ? thanks() : failed(); })
        .catch(failed);
    });
  }
  // Power the "Try it live" box on the page with Nova too.
  var liveLog = document.getElementById('blog-chat');
  if (liveLog) {
    var head = liveLog.parentElement && liveLog.parentElement.querySelector('b');
    if (head) { head.textContent = 'Nova · HIKNOVA Assistant'; var sm = head.parentElement.querySelector('small'); if (sm) sm.textContent = 'Live AI · English & اردو'; }
    window.answer = function (q) { send(q, liveLog); };
    var bq = document.getElementById('bq'); if (bq) bq.placeholder = 'Ask Nova about websites, assistants, a free demo…';
    var chips = document.querySelectorAll('#chips .chip');
    if (chips[0]) { chips[0].textContent = 'Can I get a free demo?'; chips[0].onclick = function () { send('Can I get a free demo?', liveLog); }; }
  }
})();
