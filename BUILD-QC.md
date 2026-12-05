# Advance Dental Concepts — Build QC

Built 5 Dec 2026. Next.js 15 + React 19 + Tailwind 3, static export.

## Verified facts used (sources in lib/content.ts header)
- Name: Advance Dental Concepts, Johar Town, Lahore
- Address: 46 F/1, Main Boulevard, Block F1, Phase 1, Johar Town, Lahore
  (clinic's own site + all directories; one third-party rebuild writes
  "44 F/1" — treated as their typo)
- Phone/WhatsApp: 0332 4625847 (confirmed on clinic site, Instagram,
  Facebook, Google Business, oladoc, lahorepoint). Landline 042 35312323.
- Hours: Mon–Sat 10:30 AM–2:30 PM & 6:00–10:00 PM; Sunday closed
  (clinic's own site + Instagram; third-party rebuild says 5:45 PM
  evening start — clinic's own 6:00 PM used)
- Principal dentist: Dr. Zeeshan Aslam Jan — BDS, FCPS (Oral &
  Maxillofacial Surgery), Consultant & Assistant Professor, Rashid Latif
  Dental College; visiting consultant Jinnah Hospital
- Rating: 4.9 (clinic's own site; NO review count could be verified
  anywhere, so no count is shown and there is NO reviews section)
- Treatments: 12, from the clinic's own site + oladoc + Google Business
- Socials: Instagram @advancedentalconcepts.pk, Facebook
  facebook.com/advancedentalconcepts.pk. No email verifiable — omitted.
- NO prices anywhere (the clinic's own PKR 2,000 check-up fee is
  deliberately not shown, per the no-prices rule)

## Flags for the pitch (do not hide these)
- The clinic ALREADY HAS a website (advancedentalconcepts.pk, WordPress
  template by ChairFilled Media, still carrying template filler: fake
  "Dr. Smith / Dianne Russell" testimonials, fake US phone numbers,
  repeated FAQ answers). This preview is a REDESIGN pitch.
- A third-party rebuild already exists at app.advancedentalconcept.com
  (same situation as the Next Care alias collision).
- No real Google reviews could be found to paraphrase; the "Patient
  feedback" section on the rebuild site is empty, and a 0-star Trustindex
  review from June 2025 exists (not shown on the preview, obviously).

## Design
- Palette: surgical slate `#0d2836` + clinical teal `#0e7c86` on ice
  `#f3f7f8` — light, airy, clinical. Distinct from M&A (forest/amber),
  Asad (navy/vivid blue), Dental Home (plum/honey), Advance Dental
  (terracotta).
- Type: Plus Jakarta Sans display + Inter body.
- Motif: "suture-stitch" dashed hairline divider (surgical precision).
- Hero: benefit headline + rating pill + credential card overlapping the
  photo (Dr. Zeeshan, BDS · FCPS). Single doctor, monogram ZA — no fake
  portrait. Stock photos labelled in code + footer.

## Playwright QC (5 Dec 2026, local http server, script /tmp/adc-qc.py)
- Desktop 1440px: 0px overflow, 1 h1, 46/46 reveals fired, 5 tel: links,
  13 wa.me links
- Mobile 390px: 0px overflow, 1 h1, 46/46 reveals fired; hamburger menu
  opens; disclaimer banner dismisses; FAQ opens; booking form shows
  validation errors, then success state with "Preview site" note
- Console errors: only net::ERR_TUNNEL_CONNECTION_FAILED for Unsplash /
  Google Fonts — the sandbox proxy blocks headless Chromium from
  external hosts (known artifact, not a defect). All 6 Unsplash URLs
  curl-verified HTTP 200. The booking-form WhatsApp popup also hits the
  proxy block in headless mode; the wa.me URL is built in code from the
  verified number and 24 wa.me links are present in the built HTML.
- Screenshots in ./qc/ (desktop + mobile: hero, services, why, book,
  footer, menu, form-success). Visually reviewed: layout, header,
  stats, doctor chips, service cards, why-us band, form success all
  clean. Photos show as broken-image placeholders in the sandbox only.

## Web Interface Guidelines audit (fresh fetch 5 Dec 2026)
- Pass: icon buttons labelled, form labels + autocomplete + inputmode,
  native details/summary FAQ, buttons vs links, all images have alt +
  width/height, aria-live errors, skip link, scroll-mt anchors,
  prefers-reduced-motion, transform/opacity-only animation, no
  transition:all, no "...", no div onClick, touch-action manipulation,
  safe-area inset on mobile bar, tabular-nums stats.

## Build
- `npm run build`: clean, static export. out/ = 1.3 MB, out/index.html =
  204 KB. 0 Rs/PKR strings, 0 M&A leftovers in built HTML.
- NOT deployed, NO repo created, NO pitch sent (per task).
