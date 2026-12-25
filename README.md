# SpiceKit — Blend Your Own Masalas, By Weight

A free, single-page spice-blend companion. Pick a blend from the masala dabba, choose a batch size, and weigh out every ingredient in grams — with cost, spoon measures and how many dishes the batch seasons.

**Live:** https://abhiramunni.github.io/spicekit/

## Features
- Interactive masala dabba with 8 classic blends (garam, chaat, sambar, rasam, biryani, tandoori, chai, panch phoran), each scaled from 25 g to 500 g
- Every ingredient in grams and approximate teaspoons, share bars, heat meter, toasting/grinding method per blend
- Batch cost estimate in ₹ and dishes-per-batch from your teaspoons-per-dish
- Custom blend builder: think in parts, get percentages and a 100 g jar recipe, save your blends
- Freshness shelf: log ground (6-month) and whole (24-month) jars, soonest-to-fade first, use-up flags
- 6-question spice-sense quiz with saved best score, 6 plain-words guides, storage checklist
- Copy recipe / copy summary, saved batches, remove samples, two-tap erase
- Cinematic intro (tap to skip, quick on return), 3-step onboarding coach
- Warm editorial design (ivory, espresso, bronze, terracotta, turmeric), Fraunces + Inter, Ken Burns photography, circular dabba layout

## Tech
One `index.html` plus two WebP photos. No backend, no signup, no tracking. Data lives only in your browser's localStorage (`spicekit_v1`).

## Honest note
Blend ratios are classic starting points, not law — every family adjusts. Prices are indicative Indian retail rates for whole spices; your market will differ. Spoon measures are approximate; grams are the truth.

## QA
`node qa-test.js` — 64 headless jsdom assertions, hand-verified maths (garam masala 100 g ≈ ₹106 and 22 dishes at 2 tsp each; panch phoran 100 g ≈ ₹52).
