// Central site configuration. Edit these in one place.
// Items marked PENDING need a real value before launch; do not ship placeholders.

export const SITE = {
  title: 'Bench & Bloom',
  wordmark: 'Bench & Bloom',
  // Provenance descriptor; the place/line under the brand. Swaps in one place.
  descriptor: 'Naramata Bench Botanicals',
  url: 'https://benchandbloom.com',
  email: 'hello@benchandbloom.com',
  author: 'Bench & Bloom',
  locale: 'en_CA',
  description:
    'Small-batch lavender syrup, grown and made on the Naramata Bench. ' +
    'Estate-grown Grosso lavender, earthy and warm rather than high floral, with butterfly pea ' +
    'flower, steeped and strained, no essential oils and ' +
    'no artificial colour. It pours a deep ruby and blooms to a soft lavender violet '  +
    'the moment it meets warm milk.',
  ogImage: '/images/og-default.jpg',
} as const;

export const CLOSER = 'Made on the Naramata Bench.';

// The Amazon.ca product link. EMPTY until the listing is live (a 2-case test
// batch). While empty the "Buy" button renders a "coming soon" state instead of
// a broken link, so nothing ships half-finished.
export const AMAZON_URL = '';

// Boutique availability line shown wherever the store link isn't live yet.
// When AMAZON_URL is set, the same "Buy now" button links to the store.
export const AVAILABILITY = 'First batch summer 2027';

// Buy BC logo licence (B.C. Ministry of Agriculture). FREE, but the logo is
// LICENSED: it may not appear anywhere until the licence is granted, exactly like
// the Bee Friendly Farming mark. Eligibility is 51% of direct production cost
// originating in B.C., and we compute to ~51.3% — but ONLY if the label and the
// packaging are both bought in B.C. Flip `licensed` to true once the licence is in
// hand and the logo block appears on /syrup in both languages.
export const BUY_BC = { licensed: false, applyUrl: 'https://buybc.gov.bc.ca/join-buy-bc/' } as const;

// Primary navigation (real routes, Phase 1).
export const NAV = [
  { href: '/syrup', label: 'The Syrup' },
  { href: '/recipes', label: 'Recipes' },
  { href: '/farm', label: 'Our Farm' },
  { href: '/naramata', label: 'Naramata' },
  { href: '/visit', label: 'Visit' },
] as const;

// Social handles. EMPTY until claimed (the exact @benchandbloom is taken; a
// variant such as @benchandbloomfarm will be grabbed). Footer hides empty ones.
export const SOCIAL = {
  instagram: '',
  facebook: '',
} as const;

// Visit / Find Us. Production-only for now. Flip standOpen to true and fill the
// fields when the roadside stand opens, and the Visit page switches itself on.
export const VISIT = {
  standOpen: false,
  hours: '', // e.g. 'Fridays to Sundays, 10am to 4pm, July to August'
  note:
    'A small roadside lavender stand is planned for the bloom season. Dates will be ' +
    'posted here and sent to the launch list first.',
} as const;

// Launch email capture (the cocktail recipe-card lead magnet + launch list).
// Gated: the form only renders once the Supabase backend is wired (nelsonjatel
// pattern). Until then the section shows a "sign-up opens soon" note, never a
// dead input.
export const EMAIL_CAPTURE = {
  enabled: true,
  heading: 'Be first to pour it.',
  prompt:
    'Our first small batch is bottled in July 2027. Leave your ' +
    'email for the launch date and a free lavender cocktail recipe card.',
} as const;

// Pre-order list (/preorder). No payment is taken: a reservation is an email plus
// how many bottles the person would like. Rows go into the same insert-only
// Supabase `subscribers` table as the launch list, tagged in `source` as
// "/preorder?qty=N" so no schema change is needed. Everyone on the list is
// emailed once the Amazon.ca listing is live.
export const PREORDER = {
  enabled: true,
  quantities: ['1', '2', '3', '6', '12'],
} as const;
