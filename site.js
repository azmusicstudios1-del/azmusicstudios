/* Shared by every page: newsletter sign-up (Brevo), Call / Text bar and visitor statistics (Vercel). */
(function () {
  /* Public address of the Brevo sign-up form, e.g. https://xxxx.sibforms.com/serve/XXXX
     (Brevo > Forms > Share). Not a secret. */
  var BREVO_FORM_URL = 'https://1eb7db95.sibforms.com/serve/MUIFALhkSQF8yG5XjgVFU0hqLlvBfDfjRnMZ4XSigG7e9oSVB2qck_jLS2dh2Ffhlh8H9y59Oq1XT3rZ87OPIvyDvOeyWe6YNwWIfizKsOlbhUCebJHp-mtv5Q6A1JpI9JLj30VNmH2ClVTHxhGGBiooZFGsaZX28yqyN7zNd4_5lyHH3Q8l4RBaA24Lvzlde99lwP-c3MHhOtj9oQ==';

  function show(key) {
    var box = document.getElementById('subscribe-msg');
    box.querySelector('span').setAttribute('data-i18n', key);
    box.querySelector('span').textContent = window.t(key);
    box.setAttribute('role', 'status');
    box.style.display = 'block';
  }

  window.handleNewsletter = function (e) {
    e.preventDefault();
    var form = e.target;
    var btn = form.querySelector('button[type="submit"]');

    var data = new FormData();
    data.append('EMAIL', form.querySelector('input[type="email"]').value.trim());
    data.append('email_address_check', '');
    data.append('locale', document.documentElement.lang === 'fr' ? 'fr' : 'en');

    btn.disabled = true;
    fetch(BREVO_FORM_URL + '?isAjax=1', { method: 'POST', body: data })
      .then(function (r) {
        return r.json().then(function (d) { return r.ok && d.success === true; });
      })
      .catch(function () { return false; })
      .then(function (ok) {
        btn.disabled = false;
        show(ok ? 'footer.subMsg' : 'footer.subErr');
        if (ok) form.reset();
      });
  };

  /* Call / Text bar, phones only. Texting opens the visitor's messages app with a draft; nothing is sent. */
  var PHONE = '+14383982439';
  var css = document.createElement('style');
  css.textContent =
    '#call-bar{display:none}' +
    '@media (max-width:767px){' +
      'body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}' +
      '#call-bar{display:flex;gap:12px;position:fixed;left:0;right:0;bottom:0;z-index:40;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));background:rgba(23,24,42,0.96);border-top:1px solid rgba(255,255,255,0.1);box-shadow:0 -8px 32px rgba(0,0,0,0.35)}' +
      '#call-bar a{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:4px;color:#fff;font-family:Poppins,sans-serif;font-weight:600;font-size:14px;letter-spacing:0.03em;text-decoration:none;transition:opacity 0.2s ease,transform 0.2s ease}' +
      '#call-bar a:first-child{background:#E8252C}' +
      '#call-bar a:last-child{border:1px solid rgba(255,255,255,0.25)}' +
      '#call-bar a:hover{opacity:0.9}#call-bar a:active{transform:scale(0.97)}' +
      '#call-bar a:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
      'body:has(input:focus,textarea:focus,select:focus) #call-bar{display:none}' +
    '}';
  document.head.appendChild(css);

  var icon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var bar = document.createElement('div');
  bar.id = 'call-bar';
  bar.innerHTML =
    '<a href="tel:' + PHONE + '">' + icon + '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span data-i18n="bar.call">Call</span></a>' +
    '<a href="sms:' + PHONE + '">' + icon + '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span data-i18n="bar.text">Text</span></a>';
  bar.lastChild.addEventListener('click', function () {
    this.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(window.t('bar.sms'));
  });
  document.body.appendChild(bar);

  /* Vercel Web Analytics: no cookies. Skipped on the local server. */
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var s = document.createElement('script');
    s.defer = true;
    s.src = '/_vercel/insights/script.js';
    document.head.appendChild(s);
  }
})();
