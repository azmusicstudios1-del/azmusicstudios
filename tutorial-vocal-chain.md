# Tutorial page: "My Vocal Chain" — ready to drop into the site

You gave me the chain; this is the finished page built from it. Hand it to Claude Code with the prompt at the bottom and it becomes a real page on your site. The only thing you add is screenshots (marked below) — no voice, no camera.

---

## SEO metadata (for the `<head>`)

- **Suggested URL:** `/tutorials/vocal-chain.html` (this also starts your Tutorials section)
- **Title tag:** `How I Mix Vocals: My Full Professional Vocal Chain | AZ Music Studios`
- **Meta description:** `The exact vocal chain I use at AZ Music Studios — Melodyne, 1176 & LA-2A compression, Pultec, Saturn saturation, soothe2 and reverb — explained plugin by plugin.`
- **Canonical:** `https://www.azmusicstudios.com/tutorials/vocal-chain.html`

---

## PAGE CONTENT

# How I Mix Vocals: My Full Vocal Chain, Plugin by Plugin

A great vocal mix isn't one magic plugin — it's a chain of small, deliberate moves that stack up. This is the exact chain I run on vocals at AZ Music Studios, in order, with the reasoning behind each stage. Copy it, tweak it, or steal the parts that make sense for your track.

**The chain at a glance:**
Melodyne → Auto-Tune → subtractive EQ → de-esser → Fairchild → 1176 → LA-2A → Pultec → Spectre → Saturn 2 → soothe2 → plate reverb → room reverb → 1/8 delay → 1/16 slap delay.

*[screenshot: your full vocal channel strip]*

## Step 1 — Tuning: Melodyne + Auto-Tune

First I correct the pitch note-by-note in **Melodyne** — it's transparent and surgical, so the vocal stays natural. Then I layer **Auto-Tune for taste** on top: not to fix anything, but to add that modern sheen and character. Correction first, flavor second.

*[screenshot: Melodyne note editing]*

## Step 2 — Clean it up: subtractive EQ (FabFilter Pro-Q 4)

Before adding anything, I take problems away. High-pass the rumble, notch out any harsh resonances, and tame the mud (usually somewhere around 200–400 Hz). This is **reductive EQ** — surgical cuts only. Doing it before compression matters: you want the compressor reacting to the vocal, not to problems you haven't fixed yet.

*[screenshot: your Pro-Q 4 cuts]*

## Step 3 — Tame the harshness: de-esser

Sibilance — those harsh "s" and "sh" sounds — only gets worse once you compress and saturate, so I catch it early with a **de-esser targeting the sibilance**. Tame it now and the rest of the chain stays smooth instead of spitting at you.

## Step 4 — Color and control: the compression stage

This is where the vocal gets its attitude and its consistency. I stack three units, each doing a little:

- **Fairchild** as a preamp/tone stage — a touch of vintage harmonic warmth up front.
- **UAD 1176** — a fast FET compressor pulling around **3 dB** of gain reduction. This grabs the transients and gives the vocal its forwardness and attitude.
- **UAD Teletronix LA-2A on the limit setting** — a smooth optical leveler that glues everything together and keeps the vocal sitting evenly in the mix.

The trick is **serial compression**: each unit only does a few dB, so nothing sounds squashed — but together, the vocal is rock-steady.

*[screenshot: 1176 + LA-2A settings]*

## Step 5 — Tone: additive EQ (Pultec)

Now that it's controlled, I add character. The **Pultec** is famous for its thick low-end boost and its silky, effortless high-end "air." This is **additive EQ** — sculpting the vibe, not fixing problems.

## Step 6 — Saturation: Spectre → Saturn 2

Harmonics are what make a vocal feel present and "loud" without actually turning it up.

- **Spectre** adds saturation tied to specific frequencies — great for air and presence up top.
- **FabFilter Saturn 2** for light overall saturation — subtle, just enough density and warmth.

## Step 7 — Clean up the artifacts: soothe2

Saturation adds harmonics — but it also stirs up harsh resonances and artifacts. **Oeksound soothe2** dynamically tames those, so the vocal stays smooth and expensive-sounding. Placing it *after* the saturation is deliberate: it rounds off exactly what the saturation kicked up.

## Step 8 — Space: reverb (Valhalla plate + Seventh Heaven room)

Two reverbs, two jobs — and both live on aux sends, not as inserts:

- **Valhalla on a plate** setting — classic vocal sheen and sustain.
- **LiquidSonics Seventh Heaven** for a natural room — puts the vocal in a believable space.

Layering a bright plate with a natural room gives you depth without washing the vocal out.

## Step 9 — Depth and width: delay (H-Delay)

- **Waves H-Delay at 1/8 note** — rhythmic throws that add depth and movement, especially on the ends of phrases.
- **H-Delay at 1/16 as a slap delay** — super short, thickens and widens the vocal without an obvious echo.

## Why the order matters

Correct → clean → control → color → saturate → smooth → space. Each stage sets up the next: you clean before you compress so the compressor isn't chasing problems; you saturate before soothe so soothe can tidy the artifacts; reverb and delay go last, on sends, so they sit *around* the finished vocal instead of inside the processing.

A couple of last things: keep your gain staging sane between plugins so nothing clips into the next stage, and remember this is my **starting point, not a rule** — every vocal is different, so trust your ears.

## Want this exact chain?

I'm building this into a ready-to-load template so you can drop the whole chain onto your own vocals in one click. [Join the mailing list](../index.html#contact) and you'll get it the day it's out. Or if you'd rather I just mix your vocal with this chain, [book a session](../contact.html).

---

## Article schema (JSON-LD, in the `<head>`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How I Mix Vocals: My Full Vocal Chain, Plugin by Plugin",
  "description": "The exact vocal chain used at AZ Music Studios, explained plugin by plugin — from Melodyne tuning through serial 1176 and LA-2A compression, Pultec EQ, Saturn saturation, soothe2 and reverb.",
  "author": { "@type": "Person", "name": "Anthony Zappavigna", "url": "https://www.azmusicstudios.com/about.html" },
  "publisher": {
    "@type": "Organization",
    "name": "AZ Music Studios",
    "logo": { "@type": "ImageObject", "url": "https://www.azmusicstudios.com/Brand_assets/Logo-White.png" }
  },
  "datePublished": "2026-07-11",
  "image": "https://www.azmusicstudios.com/Images/Wide%202.jpg",
  "mainEntityOfPage": "https://www.azmusicstudios.com/tutorials/vocal-chain.html"
}
</script>
```

---

## Claude Code prompt (to build the page)

> Create a new page at `/tutorials/vocal-chain.html`. Use the exact same template as my other pages — copy the `<head>` includes, the nav, header, footer, and all CSS classes from about.html so it matches the site design perfectly. Put the tutorial content I'm pasting into the main body, styled consistently with the rest of the site (headings as H2s, one H1 at top). Set the `<title>`, add the meta description, add the canonical link, and add the Article JSON-LD — all provided below. Add a "Tutorials" item to the nav on every page, linking to `/tutorials/vocal-chain.html` for now. Add the new URL to sitemap.xml. Leave clearly-marked image placeholders where the screenshots are noted so I can add them later. Then commit with message "Add first tutorial: vocal chain" and push to main.
>
> [paste the title, meta description, canonical, page content, and Article schema from above]
