/* Shared by every page: newsletter sign-up (Brevo) and visitor statistics (Vercel). */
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

  /* Vercel Web Analytics: no cookies. Skipped on the local server. */
  if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    var s = document.createElement('script');
    s.defer = true;
    s.src = '/_vercel/insights/script.js';
    document.head.appendChild(s);
  }
})();
