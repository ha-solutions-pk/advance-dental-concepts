/**
 * Advance Dental Concepts — site content.
 *
 * VERIFIED = from the clinic's own website advancedentalconcepts.pk
 * (crawled 5 Dec 2026), its Google Business profile (business.google.com),
 * oladoc (clinic page + Dr. Zeeshan Aslam's profile), instacare.pk, and the
 * clinic's Instagram @advancedentalconcepts.pk and Facebook page.
 * UNIVERSAL = standard services/content every dental website has, added at
 * the clinic's discretion. Do not invent prices, degrees, testimonials,
 * services, hours or claims.
 *
 * NOTES — read before reusing these facts:
 * - Phone 0332 4625847 is confirmed on the clinic's own site, Instagram,
 *   Facebook, Google Business profile, oladoc and lahorepoint. Landline
 *   042 35312323 is also listed (oladoc / instacare).
 * - Address: 46 F/1, Main Boulevard, Block F1, Phase 1, Johar Town,
 *   Lahore — the clinic's own site and every directory agree. One
 *   third-party rebuild (app.advancedentalconcept.com) writes "44 F/1";
 *   that looks like a typo on their side.
 * - Hours: Mon–Sat 10:30 am–2:30 pm & 6:00–10:00 pm; Sunday closed
 *   (clinic's own site + Instagram). The third-party rebuild says the
 *   evening session starts 5:45 pm; the clinic's own site says 6:00 pm.
 * - Rating: the clinic's own site says "4.9 star reviews" but gives NO
 *   review count, and no Google review count could be verified anywhere
 *   (Google Maps page not readable; directories show no Google reviews).
 *   Oladoc rates Dr. Zeeshan 5.0 from 25 oladoc reviews — that is
 *   oladoc's platform, not Google. So this site shows the 4.9 rating
 *   labelled as the clinic's own claim and shows NO review count, and
 *   there is NO reviews section: no real Google reviews could be found
 *   to paraphrase, and the testimonials on the clinic's own site are
 *   obvious template filler ("Dr. Smith", "Dianne Russell, Co. Founder").
 * - The clinic ALREADY HAS a website (advancedentalconcepts.pk, a
 *   WordPress template by ChairFilled Media, still carrying template
 *   filler: fake US phone numbers, repeated FAQ answers, fake
 *   testimonials). This preview is a REDESIGN pitch, not a first site.
 *   A third-party rebuild also already exists at
 *   app.advancedentalconcept.com — flag to the user when pitching.
 * - Experience: the clinic's own site says 18 years. Oladoc says 12,
 *   instacare says 16. The 18 figure is used here labelled "as stated
 *   by the clinic".
 * - The clinic's own site lists a PKR 2,000 check-up fee — deliberately
 *   NOT shown anywhere here (no prices rule).
 * - No email address could be verified (the address on the clinic's
 *   site is masked in every crawl) — intentionally absent.
 */

export const clinic = {
  name: "Advance Dental Concepts",
  shortName: "Advance Dental Concepts",
  tagline: "Specialist dental care · Johar Town, Lahore",
  // VERIFIED (clinic site, Google Business, Instagram, Facebook,
  // oladoc, lahorepoint): 0332 4625847.
  phoneDisplay: "0332 4625847",
  phoneTel: "+923324625847",
  // VERIFIED (oladoc / instacare): clinic landline.
  landlineDisplay: "042 35312323",
  landlineTel: "+924235312323",
  whatsappUrl:
    "https://wa.me/923324625847?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Advance%20Dental%20Concepts.",
  // Prefilled message for the floating WhatsApp button and the booking form.
  whatsappBookUrl:
    "https://wa.me/923324625847?text=Assalam-o-Alaikum%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Advance%20Dental%20Concepts.",
  // No verifiable email — intentionally absent.
  // VERIFIED (clinic site + every directory): 46 F/1, Main Boulevard,
  // Block F1, Phase 1, Johar Town, Lahore.
  address:
    "46 F/1, Main Boulevard, Block F1, Phase 1, Johar Town, Lahore",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Advance+Dental+Concepts+Johar+Town+Lahore",
  // VERIFIED (clinic's own site): "4.9 star reviews". No review count
  // could be verified anywhere — see header note.
  rating: "4.9",
  ratingNote: "Patient rating, as stated on the clinic's website",
  // VERIFIED (clinic site): Dr. Zeeshan Aslam Jan, BDS, FCPS (Oral &
  // Maxillofacial Surgery), Consultant & Assistant Professor.
  doctor: {
    name: "Dr. Zeeshan Aslam Jan",
    title: "Principal Dentist — Oral & Maxillofacial Surgeon",
    initials: "ZA",
    // VERIFIED (oladoc doctor profile + clinic site): BDS from
    // de'Montmorency College of Dentistry (2008); FCPS in Oral &
    // Maxillofacial Surgery, College of Physicians & Surgeons Pakistan
    // (2016); Assistant Professor / Consultant at Rashid Latif Dental
    // College; visiting consultant at Jinnah Hospital, Lahore.
    bio: "Dr. Zeeshan Aslam Jan — BDS from de'Montmorency College of Dentistry, FCPS in Oral & Maxillofacial Surgery — is the clinic's principal dentist, a Consultant and Assistant Professor at Rashid Latif Dental College and a visiting consultant at Jinnah Hospital, Lahore. He leads a specialist practice that runs from routine check-ups to complex oral and facial surgery, with every plan explained in plain words before anything is done.",
  },
  // VERIFIED (Instagram + Facebook): @advancedentalconcepts.pk.
  instagramHandle: "@advancedentalconcepts.pk",
  instagramUrl: "https://www.instagram.com/advancedentalconcepts.pk",
  facebookHandle: "Advance Dental Concepts",
  facebookUrl: "https://www.facebook.com/advancedentalconcepts.pk",
};

// VERIFIED (clinic's own site + Instagram): Mon–Sat 10:30 am–2:30 pm &
// 6:00–10:00 pm; Sunday closed.
export const hoursNote =
  "Monday–Saturday 10:30 AM – 2:30 PM & 6:00 PM – 10:00 PM · Sunday closed.";

export type ServiceGroup = {
  title: string;
  blurb: string;
  items: string[];
  image?: string;
  imageAlt?: string;
};

// Treatments below are VERIFIED from the clinic's own site (General
// Dentistry, Cosmetic Dentistry, Dental Implants, Invisalign & Clear
// Aligners, Oral Surgery, Dentures & Partials, Dental Veneers, Smile
// Makeover, Full Mouth Rehabilitation), oladoc (Dental Checkups,
// Fillings, Bridges & Crowns, Maxillofacial Surgeries, Apixectomy,
// Scaling & Polishing, Orthodontics, Wisdom tooth extraction, Teeth
// whitening, Root canal treatment), and the Google Business about
// (Dental Implants, Zirconia Crowns, Porcelain Veneers, Wisdom Tooth
// Extraction, full-mouth rehabilitation). Blurbs are factual
// definitions, not claims.
export const serviceGroups: ServiceGroup[] = [
  {
    title: "Dental Implants",
    blurb:
      "A missing tooth replaced at the root, with a crown on top — planned around your bone, your bite and your smile. The clinic's specialist work: implants, zirconia crowns and full-mouth rehabilitation.",
    items: [
      "Single implants and full-mouth rehabilitation",
      "Zirconia and porcelain crowns",
      "Planned by an oral & maxillofacial surgeon",
    ],
    // Stock photo (Unsplash): gloved hand pointing at 3D dental scans.
    image:
      "https://images.unsplash.com/photo-1600170311833-c2cf5280ce49?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A gloved hand pointing at 3D dental scans on a tablet",
  },
  {
    title: "Teeth Whitening",
    blurb:
      "A brighter smile, done under a dentist's supervision — a guided way to lift surface and deeper tooth stains while protecting your teeth and gums.",
    items: [
      "Dentist-guided whitening",
      "Stain removal, done safely",
      "Aftercare explained properly",
    ],
    // Stock photo (Unsplash): dentist with loupes, close-up care.
    image:
      "https://images.unsplash.com/photo-1588776813677-77aaf5595b83?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A dentist wearing loupes, working closely on a patient",
  },
  {
    title: "Root Canal Treatment",
    blurb:
      "Root canal treatment removes inflamed or infected tissue from inside a tooth, then cleans, fills and seals it — saving a tooth that would otherwise have to come out.",
    items: [
      "Saves the tooth instead of removing it",
      "Done with X-rays and local anaesthesia",
      "Pain relief for an infected tooth",
    ],
    // Stock photo (Unsplash): dentist explaining an X-ray to a patient.
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Dentist explaining an X-ray to a patient",
  },
  {
    title: "Checkup & Consultation",
    blurb:
      "A structured assessment that spots concerns early and gives you a clear, prioritised plan for your oral health — with the cost discussed before anything is done.",
    items: [
      "Full check of teeth and gums",
      "X-rays where needed",
      "A plain-words plan and price first",
    ],
  },
  {
    title: "Scaling & Polishing",
    blurb:
      "A professional clean that removes hardened deposits and surface plaque that routine brushing cannot fully remove — the starting point for healthy gums and fresh breath.",
    items: [
      "Scaling & polishing",
      "Plaque and tartar removal",
      "Six-monthly check-ups",
    ],
  },
  {
    title: "Fillings",
    blurb:
      "A filling repairs a tooth damaged by decay or a minor fracture and restores its shape for everyday function.",
    items: [
      "Tooth-coloured fillings",
      "Decay and minor fractures",
      "Done in a single visit, usually",
    ],
  },
  {
    title: "Clear Aligners & Orthodontics",
    blurb:
      "A planned series of custom clear trays — or braces — that gradually move teeth for selected bite and alignment concerns, for teenagers and adults.",
    items: [
      "Clear aligners (Invisalign-style)",
      "Braces for teenagers and adults",
      "Bite and alignment correction",
    ],
  },
  {
    title: "Dental Veneers",
    blurb:
      "Thin custom-made facings that can change the visible shape, shade or proportions of selected teeth — porcelain veneers, as the clinic lists them.",
    items: [
      "Porcelain veneers",
      "Shape, shade and proportion",
      "Part of a smile makeover",
    ],
  },
  {
    title: "Crowns & Bridges",
    blurb:
      "Fixed restorations that protect a weakened tooth or replace one or more missing teeth — zirconia, porcelain and PFM crowns, and bridges.",
    items: [
      "Zirconia crowns",
      "Porcelain and PFM crowns",
      "Bridges for missing teeth",
    ],
  },
  {
    title: "Wisdom Tooth Extraction",
    blurb:
      "Assessment-led removal of a wisdom tooth when it is causing disease, repeated symptoms or other problems — handled by an oral & maxillofacial surgeon.",
    items: [
      "Assessment before any removal",
      "Impacted and painful wisdom teeth",
      "Surgeon-led care",
    ],
  },
  {
    title: "Oral Surgery",
    blurb:
      "Surgical assessment and treatment for selected conditions involving teeth, roots, oral tissues and supporting structures — including apicoectomy and jaw surgery.",
    items: [
      "Minor oral surgery",
      "Apicoectomy",
      "Jaw and facial surgical care",
    ],
  },
  {
    title: "Smile Makeover",
    blurb:
      "A personalised combination of dental treatments planned around your oral health, facial proportions and your priorities — whitening, veneers and alignment, together.",
    items: [
      "A complete plan for your smile",
      "Whitening, veneers and alignment",
      "Planned around you, not a template",
    ],
  },
];

// VERIFIED numbers only — rating as stated on the clinic's own site,
// experience as stated by the clinic, the count of treatments listed
// on this site, and days open per week (clinic's own hours).
export const stats: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}[] = [
  { value: 4.9, decimals: 1, suffix: " / 5", label: "Patient rating", sub: "As stated on the clinic's website" },
  { value: 18, suffix: "+", label: "Years of experience", sub: "Dr. Zeeshan Aslam Jan, as stated by the clinic" },
  { value: 12, label: "Treatments offered", sub: "Check-ups to oral surgery" },
  { value: 6, label: "Days open every week", sub: "Monday to Saturday" },
];

// No real photo of this clinic exists publicly. The hero and service
// images are stock (Unsplash), noted in code and in the footer.
export const heroImage = {
  // Stock photo (Unsplash): a modern dental clinic interior.
  src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
  alt: "A modern dental clinic treatment room",
};

// Stock photo (Unsplash): a bright, modern dental treatment room.
export const operatoryImage = {
  src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1600&q=80",
  alt: "A bright, modern dental treatment room",
};

// Stock photo (Unsplash): a dentist talking with a patient in the chair.
// Used in the first-visit section — a generic stock image, not the clinic.
export const firstVisitImage = {
  src: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?auto=format&fit=crop&w=1600&q=80",
  alt: "A dentist talking with a patient in the dental chair (stock photo)",
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What are your opening hours?",
    a: "Monday to Saturday 10:30 AM – 2:30 PM and 6:00 PM – 10:00 PM. Sunday is closed. Call or WhatsApp 0332 4625847 to confirm today's timings before you visit.",
  },
  {
    q: "How much will my visit cost?",
    a: "It depends on what you need, and the clinic discusses the cost with you upfront — no surprises at the desk. Call or WhatsApp us, tell us what's going on, and we will give you a clear price before you book.",
  },
  {
    q: "Do I need an appointment?",
    a: "It's best to book ahead so we can give you a time that suits you. Call or WhatsApp 0332 4625847 and we will find you the nearest slot.",
  },
  {
    q: "Do you do dental implants?",
    a: "Yes — dental implants, zirconia crowns, porcelain veneers, wisdom tooth extraction and full-mouth rehabilitation are the clinic's specialist treatments, led by Dr. Zeeshan Aslam Jan, an oral & maxillofacial surgeon.",
  },
  {
    q: "Do you do braces and clear aligners?",
    a: "Yes — Invisalign and clear aligners, plus braces, are listed treatments here. Ask us about them when you book.",
  },
  {
    q: "Where exactly are you?",
    a: "46 F/1, Main Boulevard, Block F1, Phase 1, Johar Town, Lahore. Call or WhatsApp us if you need directions.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Tell us when you book. The clinic's whole approach is to explain everything — the findings, the options, the steps and the aftercare — before anything is done, so you always know what is happening and why.",
  },
];
