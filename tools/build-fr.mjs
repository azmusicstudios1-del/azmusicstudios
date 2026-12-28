/* Builds the French pages in /fr from the English pages.
   Run after changing any English page, lang.js or fr-texts.txt:   node tools/build-fr.mjs
   French wording comes from lang.js (keyed texts) and tools/fr-texts.txt (everything else). */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/';
const SITE = 'https://www.azmusicstudios.com/';
const META = {
  index: ["Studio d'enregistrement à Montréal | AZ Music Studios", "Studio d'enregistrement à Montréal-Nord : enregistrement, mixage, mastering et production musicale. Plus de 30 millions d'écoutes, note de 5,0. Réservez une session."],
  services: ['Enregistrement, mixage et mastering à Montréal : tarifs | AZ Music Studios', "Services et tarifs d'AZ Music Studios à Montréal : enregistrement, mixage, mastering et production musicale. Consultez les prix et réservez votre session."],
  'mixing-mastering': ['Mixage et mastering à Montréal et en ligne | AZ Music Studios', "Mixage et mastering professionnels par Anthony Zappavigna à Montréal. 250 à 500 $ par chanson, mastering et 3 révisions inclus. Envoyez vos fichiers d'où vous êtes."],
  online: ['Mixage, mastering et production en ligne | AZ Music Studios', "Travaillez à distance avec le producteur et ingénieur Anthony Zappavigna : mixage, mastering ou production complète. Plus de 30 millions d'écoutes, note de 5,0."],
  about: ["À propos du studio | AZ Music Studios Montréal", "AZ Music Studios a été fondé à Montréal en 2016 par Anthony Zappavigna, producteur, auteur-compositeur et ingénieur du son. Plus de 30 millions d'écoutes."],
  studio: ["Le studio : équipement et régie | AZ Music Studios Montréal", "Visitez AZ Music Studios à Montréal : préamplis Neve, micro Neumann U87, équipement UAD, régie traitée acoustiquement et cabine d'enregistrement."],
  music: ['Musique produite à Montréal | AZ Music Studios', "Écoutez la musique enregistrée, mixée et produite chez AZ Music Studios à Montréal : pop, rock, R&B, EDM, folk et rap. Sur Spotify."],
  films: ['Vidéoclips et montage vidéo à Montréal | AZ Films', "Production de vidéoclips, de reels et de podcasts à Montréal par AZ Films, l'équipe vidéo d'AZ Music Studios. Réservez votre tournage."],
  courses: ['Cours de production musicale et de mixage à Montréal | AZ Music Studios', "Cours privés de production musicale, de mixage et de mastering, en personne à Montréal ou en ligne sur Zoom. Apprenez Logic et Ableton en tête-à-tête."],
  consultation: ['Consultation musicale privée | AZ Music Studios Montréal', "Réservez une consultation avec Anthony Zappavigna : conseils sur l'enregistrement, le mixage, le mastering, la production ou votre carrière en musique."],
  contact: ['Contact et réservation | AZ Music Studios Montréal', "Écrivez à AZ Music Studios à Montréal pour réserver une session d'enregistrement, poser une question ou demander un prix. Réponse dans les 24 heures."],
  'tutorials/vocal-chain': ['Comment mixer une voix : ma chaîne vocale complète | AZ Music Studios', "La chaîne vocale exacte que j'utilise chez AZ Music Studios : Melodyne, compression 1176 et LA-2A, Pultec, Saturn, soothe2 et réverbération, plugin par plugin."],
};
const LD = {
  'Online mixing, mastering and production': 'Mixage, mastering et production en ligne',
  'Remote mixing, mastering and music production for artists anywhere, by producer and engineer Anthony Zappavigna in Montreal.': "Mixage, mastering et production musicale à distance, pour les artistes de partout, par le producteur et ingénieur du son Anthony Zappavigna à Montréal.",
  'Mixing and mastering': 'Mixage et mastering',
  'Mixing': 'Mixage',
  'Online and in-studio mixing and mastering for singles, EPs and albums, by producer and engineer Anthony Zappavigna in Montreal.': "Mixage et mastering en ligne ou au studio, pour un single, un EP ou un album, par le producteur et ingénieur du son Anthony Zappavigna à Montréal.",
  'Professional recording, mixing, mastering and music production studio in Montreal, founded in 2016 by producer and engineer Anthony Zappavigna.': "Studio professionnel d'enregistrement, de mixage, de mastering et de production musicale à Montréal, fondé en 2016 par le producteur et ingénieur du son Anthony Zappavigna.",
  'The Foundation Course': 'Le cours Fondation',
  '4 two-hour one-on-one classes covering recording, mixing, mastering, Logic and Ableton, plugins and gear. In person in Montreal or online via Zoom.': "4 cours de deux heures en tête-à-tête : enregistrement, mixage, mastering, Logic et Ableton, plugins et équipement. En personne à Montréal ou en ligne sur Zoom.",
  'The Full Immersion Course': 'Le cours Immersion totale',
  '8 two-hour one-on-one classes — deeper coverage of recording, mixing, mastering, Logic and Ableton, plugins and gear. In person in Montreal or online via Zoom.': "8 cours de deux heures en tête-à-tête pour approfondir l'enregistrement, le mixage, le mastering, Logic et Ableton, les plugins et l'équipement. En personne à Montréal ou en ligne sur Zoom.",
  'How I Mix Vocals: My Full Vocal Chain, Plugin by Plugin': 'Comment je mixe les voix : ma chaîne vocale complète, plugin par plugin',
  'The exact vocal chain used at AZ Music Studios, explained plugin by plugin — from Melodyne tuning through serial 1176 and LA-2A compression, Pultec EQ, Saturn saturation, soothe2 and reverb.': META['tutorials/vocal-chain'][1],
};

const js = fs.readFileSync(ROOT + 'lang.js', 'utf8');
const T = new Function(js.slice(js.indexOf('var T'), js.indexOf('function apply(')) + ';return T')();
const texts = {};
for (const line of fs.readFileSync(ROOT + 'tools/fr-texts.txt', 'utf8').split('\n')) {
  const i = line.indexOf(' = ');
  if (i > 0 && line[0] !== '#') texts[line.slice(0, i)] = line.slice(i + 3).replace(/ (?=[?!:;»%$])/g, '\u00a0').replace(/« /g, '«\u00a0');
}

const browser = await puppeteer.launch({ headless: true });
const tab = await browser.newPage();
const same = new Set();
for (const page of Object.keys(META)) {
  const file = page + '.html';
  const enUrl = SITE + (page === 'index' ? '' : file);
  const frUrl = SITE + 'fr/' + (page === 'index' ? '' : file);
  const res = await tab.evaluate((html, fr, en, texts, meta, LD, enUrl, frUrl) => {
    const d = new DOMParser().parseFromString(html, 'text/html');
    const missing = [];
    d.documentElement.lang = 'fr';
    d.querySelectorAll('[data-i18n]').forEach(e => { const v = fr[e.dataset.i18n]; if (v === undefined) missing.push('key ' + e.dataset.i18n); else e.innerHTML = v; });
    d.querySelectorAll('[data-i18n-ph]').forEach(e => { e.setAttribute('placeholder', fr[e.dataset.i18nPh]); });
    // Boxes waiting for a screenshot are left out of the French page
    d.querySelectorAll('.img-placeholder').forEach(e => (e.closest('.reveal') || e).remove());
    const tr = s => texts[s] || s.replace(/^AZ Films music video (\d+) — produced by AZ Music Studios Montreal$/, 'Vidéoclip AZ Films $1, produit par AZ Music Studios à Montréal');
    const w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT); const nodes = []; let n;
    while ((n = w.nextNode())) if (!n.parentElement.closest('script,style,[data-i18n],.lang-btn')) nodes.push(n);
    // Prices: $1,000 becomes 1 000 $
    const num = s => s.replace(/(\d),(\d{3})/g, '$1\u00a0$2');
    nodes.forEach(n => {
      const s = n.parentElement;
      if (n.textContent.trim() === '$' && s.nextElementSibling) { const v = s.nextElementSibling; v.textContent = num(v.textContent); v.after(s); s.style.marginLeft = '6px'; }
      if (!(n.textContent.trim().replace(/\s+/g, ' ') in texts)) n.textContent = n.textContent.replace(/\$(\d[\d,]*)/g, (m, d) => num(d) + '\u00a0$');
    });
    // Room for the accents in two-line titles
    d.querySelectorAll('h2.font-display').forEach(h => { h.style.lineHeight = '1.16'; });
    // The tutorial menu has one more link, so its French labels need tighter spacing
    if (/vocal-chain/.test(frUrl)) {
      d.querySelector('h1').style.lineHeight = '1.16';
      const ul = d.querySelector('header nav > ul'); ul.style.whiteSpace = 'nowrap'; ul.classList.replace('gap-8', 'gap-5');
      d.querySelectorAll('header a').forEach(a => { if (a.textContent.trim() === 'Book a Session') { a.textContent = 'Réserver'; a.style.whiteSpace = 'nowrap'; } });
    }
    nodes.forEach(n => {
      const t = n.textContent.trim().replace(/\s+/g, ' ');
      if (!/[a-z]{2}/i.test(t)) return;
      const v = tr(t);
      if (t === 'Réserver') return;
      if (v === t) { if (!(t in texts)) missing.push(t); return; }
      const lead = /^[,.]/.test(v) ? '' : /^:/.test(v) ? '\u00a0' : n.textContent.match(/^\s*/)[0];
      n.textContent = lead + v + n.textContent.match(/\s*$/)[0];
    });
    d.querySelectorAll('[alt],[aria-label]').forEach(e => ['alt', 'aria-label'].forEach(k => { const v = e.getAttribute(k); if (v) e.setAttribute(k, tr(v)); }));
    const set = (sel, a, v) => { const e = d.querySelector(sel); if (!e) throw new Error('no ' + sel); e.setAttribute(a, v); };
    d.title = meta[0];
    set('meta[name=description]', 'content', meta[1]);
    set('meta[property="og:title"]', 'content', meta[0]);
    set('meta[property="og:description"]', 'content', meta[1]);
    set('meta[property="og:url"]', 'content', frUrl);
    set('link[rel=canonical]', 'href', frUrl);
    const loc = d.createElement('meta'); loc.setAttribute('property', 'og:locale'); loc.setAttribute('content', 'fr_CA');
    d.querySelector('meta[property="og:url"]').after('\n  ', loc);
    d.querySelectorAll('script[type="application/ld+json"]').forEach(s => {
      const strip = x => { const e = d.createElement('div'); e.innerHTML = x; return e.textContent.replace(/\s+/g, ' ').trim(); };
      const back = {}; Object.keys(en).forEach(k => { if (/^cnt\.[qa]\d/.test(k)) back[strip(en[k])] = strip(fr[k]); });
      const walk = o => { for (const k in o) { if (typeof o[k] === 'object') walk(o[k]); else if (['name', 'description', 'text', 'headline'].includes(k)) { const q = strip(o[k]); if (LD[q] || back[q]) o[k] = LD[q] || back[q]; else if (q.length > 25) missing.push('LD ' + q.slice(0, 60)); } else if (k === 'mainEntityOfPage') o[k] = frUrl; } };
      const o = JSON.parse(s.textContent); walk(o); if (o['@type'] === 'Service') o.url = frUrl; else if (o['@type'] !== 'LocalBusiness') o.inLanguage = 'fr';
      s.textContent = '\n' + JSON.stringify(o, null, 2) + '\n  ';
    });
    d.querySelectorAll('a.lang-btn').forEach(a => { a.setAttribute('href', new URL(enUrl).pathname); a.setAttribute('hreflang', 'en'); a.setAttribute('lang', 'en'); a.setAttribute('aria-label', 'English version'); a.textContent = 'EN'; });
    return { html: '<!DOCTYPE html>\n' + d.documentElement.outerHTML + '\n', missing };
  }, fs.readFileSync(ROOT + file, 'utf8'), T.fr, T.en, texts, META[page], LD, enUrl, frUrl);
  res.missing.forEach(m => same.add(m));
  // The home page also answers at /fr (no slash), so its links must not be relative
  // Tutorial screenshots still to come are commented out in English: leave them out of the French page
  res.html = res.html.replace(/ *<!-- Screenshot \d: hidden[\s\S]*?-->\n/g, '');
  if (page === 'index') res.html = res.html.replace(/href="((?:tutorials\/)?[\w-]+\.html)/g, 'href="/fr/$1');
  const out = res.html
    .replace(/(["'(`]|&quot;)(?:\.\.\/)?(Images|Brand_assets|Video|audio)\//g, '$1/$2/')
    .replace(/src="(?:\.\.\/)?(lang|site)\.js"/g, 'src="/$1.js"');
  fs.mkdirSync(path.dirname(ROOT + 'fr/' + file), { recursive: true });
  fs.writeFileSync(ROOT + 'fr/' + file, out);
}
await browser.close();
console.log('French pages written to /fr. Left as is (names, brands, original reviews):\n' + [...same].join(' | '));
