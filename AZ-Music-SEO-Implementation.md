# AZ Music Studios — SEO Implementation Guide

Goal: broader / global reach. This guide is ordered. Do Phase 1 top-to-bottom (all quick, mostly copy-paste), then Phase 2 is the real growth engine.

Before you paste anything, fill in the three things I didn't have: **your street address, your phone number, and whether your course prices are CAD or USD.** They're marked `⚠️ FILL IN` below.

---

## THE ROADMAP (do it in this order)

**Phase 1 — Technical foundation (this week, all quick wins)**
1. Set up Google Search Console (measurement baseline — do this first)
2. Add `robots.txt` + `sitemap.xml`
3. Add a meta description to every page
4. Tighten title tags
5. Add JSON-LD structured data (LocalBusiness + rating + courses)
6. Add Open Graph tags (nice-to-have, easy)

**Phase 2 — The global-reach engine (coming weeks — this is what actually grows reach)**
7. Add a Tutorials/Blog section: written companion posts for your YouTube videos (embed + transcript + steps)
8. Build individual product pages for presets / DAW templates (Product schema + Lemon Squeezy)
9. Optimize YouTube itself (titles, descriptions, chapters) as the discovery front door

**Phase 3 — Differentiators & authority**
10. Bilingual FR/EN version with `hreflang`
11. Community presence (Reddit, producer forums) to earn citations/backlinks
12. FAQ / answer blocks on key pages so AI answers cite you

---

# PHASE 1 — copy-paste kit

## 1. Google Search Console (do first)

Go to search.google.com/search-console → add property `https://www.azmusicstudios.com` → verify (the HTML-tag method is easiest: it gives you a `<meta name="google-site-verification"...>` tag to drop in your `<head>`). Once verified, submit your sitemap (step 2). This is how you'll *see* whether any of this is working — impressions, clicks, and which queries you show up for. Also worth doing: Bing Webmaster Tools (same idea, and Bing feeds some AI answers).

## 2. robots.txt and sitemap.xml

Create a file named `robots.txt` at the site root (`azmusicstudios.com/robots.txt`):

```
User-agent: *
Allow: /
Sitemap: https://www.azmusicstudios.com/sitemap.xml
```

Create `sitemap.xml` at the root:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.azmusicstudios.com/</loc></url>
  <url><loc>https://www.azmusicstudios.com/services.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/about.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/studio.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/music.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/films.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/courses.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/consultation.html</loc></url>
  <url><loc>https://www.azmusicstudios.com/contact.html</loc></url>
</urlset>
```

## 3. Meta descriptions (one per page, goes in each page's `<head>`)

Each is under ~160 characters. Paste the matching one into each page.

**index.html**
```html
<meta name="description" content="Montreal recording studio for pro recording, mixing, mastering & production. 20M+ streams, 5.0-star rated, founded 2016 by Anthony Zappavigna. Book a session.">
```

**services.html**
```html
<meta name="description" content="Recording, mixing, mastering and full music production at AZ Music Studios in Montreal. World-class gear and acoustics. See our rates and book a session.">
```

**about.html**
```html
<meta name="description" content="AZ Music Studios was founded in Montreal in 2016 by producer, songwriter and engineer Anthony Zappavigna — 20M+ streams across its credits.">
```

**studio.html**
```html
<meta name="description" content="Inside AZ Music Studios' Montreal facility: Neve preamps, Neumann U87, UAD gear, an acoustically treated control room and iso booth.">
```

**music.html**
```html
<meta name="description" content="Hear music recorded, mixed and produced at AZ Music Studios in Montreal — pop, rock, R&B, EDM, folk and rap. Listen on Spotify.">
```

**courses.html**
```html
<meta name="description" content="Private 1-on-1 music production, mixing and mastering courses with AZ Music Studios — in person in Montreal or online via Zoom. Learn Logic & Ableton.">
```

**films.html**, **consultation.html**, **contact.html** — same pattern, write one unique sentence each describing that page. Template:
```html
<meta name="description" content="[One clear sentence describing this page + 'AZ Music Studios, Montreal'.]">
```

## 4. Title tags

Homepage title is already good. The main one to fix:

**courses.html** — change
`Courses — AZ Music Studios`
to
```html
<title>Online & In-Person Music Production Courses | AZ Music Studios</title>
```
Keep every title under ~60 characters and lead with what people actually search for.

## 5. JSON-LD structured data

This is the biggest quick win. It tells Google and AI answer engines *what you are* in a machine-readable way, and can surface your star rating in search results.

**Paste this ONCE, in the `<head>` of `index.html`:**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "AZ Music Studios",
  "description": "Professional recording, mixing, mastering and music production studio in Montreal, founded in 2016 by producer and engineer Anthony Zappavigna.",
  "url": "https://www.azmusicstudios.com/",
  "logo": "https://www.azmusicstudios.com/Brand_assets/Logo-White.png",
  "image": "https://www.azmusicstudios.com/Images/Wide%202.jpg",
  "email": "azmusicstudios1@gmail.com",
  "telephone": "⚠️ FILL IN: +1-514-...",
  "priceRange": "$$",
  "foundingDate": "2016",
  "founder": {
    "@type": "Person",
    "name": "Anthony Zappavigna"
  },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "⚠️ FILL IN: street address (or delete this line)",
    "addressLocality": "Montreal",
    "addressRegion": "QC",
    "postalCode": "⚠️ FILL IN (or delete this line)",
    "addressCountry": "CA"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "09:00",
    "closes": "23:00"
  },
  "sameAs": [
    "https://www.instagram.com/azmusicstudios",
    "https://www.youtube.com/azmusicstudios",
    "https://www.tiktok.com/@azmusicbeats",
    "https://x.com/azmusicstudios",
    "https://www.facebook.com/azmusicstudios"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "77"
  }
}
</script>
```

Notes on that block:
- Replace the FB `sameAs` URL with your clean profile URL (the `/share/...` link you have now is messy — use the plain `facebook.com/yourpage` form).
- **On the rating:** those 77 reviews are your real Google rating, which is why I included it. One caveat to know — Google's policy prefers review markup to reflect reviews shown *on your own site*. You do already display client testimonials on the homepage, so you're on reasonable ground, but if you ever get a warning in Search Console, the clean fix is to make sure the testimonials on the page and the markup line up (or use a reviews widget that syncs Google reviews). Your call; leaving it in is fine to start.

**Paste this in the `<head>` of `courses.html`** (confirm the currency — I defaulted to CAD):

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    {
      "@type": "Course",
      "name": "The Foundation Course",
      "description": "4 two-hour one-on-one classes covering recording, mixing, mastering, Logic and Ableton, plugins and gear. In person in Montreal or online via Zoom.",
      "provider": {
        "@type": "Organization",
        "name": "AZ Music Studios",
        "sameAs": "https://www.azmusicstudios.com/"
      },
      "offers": {
        "@type": "Offer",
        "price": "999",
        "priceCurrency": "CAD"
      }
    },
    {
      "@type": "Course",
      "name": "The Full Immersion Course",
      "description": "8 two-hour one-on-one classes — deeper coverage of recording, mixing, mastering, Logic and Ableton, plugins and gear. In person in Montreal or online via Zoom.",
      "provider": {
        "@type": "Organization",
        "name": "AZ Music Studios",
        "sameAs": "https://www.azmusicstudios.com/"
      },
      "offers": {
        "@type": "Offer",
        "price": "1999",
        "priceCurrency": "CAD"
      }
    }
  ]
}
</script>
```

After deploying, test both with Google's Rich Results Test (search.google.com/test/rich-results) — paste the URL, confirm no errors.

## 6. Open Graph tags (optional, easy — controls how links look when shared)

Add to each page's `<head>` (swap the values per page):

```html
<meta property="og:title" content="AZ Music Studios — Recording Studio in Montreal">
<meta property="og:description" content="Pro recording, mixing, mastering & production. 20M+ streams, 5-star rated.">
<meta property="og:image" content="https://www.azmusicstudios.com/Images/Wide%202.jpg">
<meta property="og:url" content="https://www.azmusicstudios.com/">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

---

# PHASE 2 — the actual global-reach engine (next)

Phase 1 makes the existing site healthy. It won't create global reach on its own, because there's nothing on the site yet for a worldwide producer to land on. That's Phase 2:

- **Tutorials section.** For each YouTube video, publish a companion page: embed the video, paste the transcript, and write out the key steps as text with a clear H1 and H2s. Video alone isn't crawlable enough — the text is what Google and AI answers cite. Target specific long-tail queries ("melodic dubstep bass sound design in Ableton", "how to mix acoustic guitar Billie Eilish style").
- **Product pages.** One page per preset pack / DAW template — unique title, description, `Product` schema, and a real Lemon Squeezy buy button. These transactional pages are the search real estate AI Overviews barely touch, so they're your safest global traffic.
- **YouTube optimization.** Titles/descriptions/chapters built around the phrases producers search. This is your front door to global discovery.

When you're ready, I can map the tutorials + products architecture (URL structure, what pages to build, the Product schema template) and we'll knock it out the same way.

---

## Quick checklist

- [ ] Google Search Console set up + verified
- [ ] robots.txt live
- [ ] sitemap.xml live + submitted in GSC
- [ ] meta description on all 9 pages
- [ ] courses.html title updated
- [ ] LocalBusiness JSON-LD in index.html (address/phone filled in)
- [ ] Course JSON-LD in courses.html (currency confirmed)
- [ ] Rich Results Test passes for both
- [ ] Open Graph tags added
