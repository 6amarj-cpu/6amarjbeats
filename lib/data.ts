// Domain content for the 6amarj landing page.
// Proof, tiers, and funnel options live here so copy edits never touch layout code.

export type SpotifyEmbed = {
  title: string;
  kind: "track" | "album";
  id: string;
};

export type Artist = {
  name: string;
  handle: string; // display @handle — link is a placeholder until confirmed
  note: string; // short producer note about the work
  embeds: SpotifyEmbed[];
  // Filled in during the deferred "collect proof" step:
  testimonial?: { quote: string; source: string };
  stat?: { value: string; label: string };
};

// Real "produced for" releases. Verified from the Spotify links you sent.
export const ARTISTS: Artist[] = [
  {
    name: "Shiv",
    handle: "@shiv",
    note: "Late-night R&B — production, arrangement, mix.",
    embeds: [
      { title: "3 A.M.", kind: "album", id: "72X680jIPDxtPQQhnnXkg2" },
      { title: "Emotions // Cold", kind: "track", id: "4MU7MfNgb1nYNpQpCoX5yp" },
    ],
    // testimonial: { quote: "…", source: "Shiv" },   // TODO: collect
    // stat: { value: "…", label: "streams" },        // TODO: verify
  },
  {
    name: "YSJ",
    handle: "@ysj",
    note: "Rhythm-forward cut from YSJ Meets Henry.",
    embeds: [{ title: "2-3-4FIVE", kind: "track", id: "4t81Xs8FDZqEgfmQfAUoSH" }],
  },
  {
    name: "Arisascos",
    handle: "@arisascos",
    note: "Two from the catalogue — Jersey energy to slow burn.",
    embeds: [
      { title: "Jersey Interlude", kind: "track", id: "1Y4mQeNUYe22VkXJU1dWAM" },
      { title: "One Wish // SMOKE", kind: "track", id: "7sC7oW2MB4dluWVdH3C1dR" },
    ],
  },
];

export type Tier = {
  name: string;
  price: string;
  tagline: string;
  includes: string[];
  featured?: boolean;
};

export const TIERS: Tier[] = [
  {
    name: "Custom Beat",
    price: "from $400",
    tagline: "A beat built around you — yours to keep.",
    includes: ["Consultation", "Reference breakdown", "Revisions", "Track stems", "Exclusive ownership"],
  },
  {
    name: "Song Production",
    price: "from $800",
    tagline: "A finished record, start to mix.",
    includes: ["Custom beat", "Vocal production", "Arrangement", "Mixing"],
    featured: true,
  },
  {
    name: "EP / Album",
    price: "from $3,000",
    tagline: "A body of work with a plan behind it.",
    includes: ["Creative direction", "Multiple songs", "Weekly calls", "Production roadmap"],
  },
  {
    name: "Executive Production",
    price: "let's talk",
    tagline: "I become your producer for the next three months.",
    includes: ["End-to-end partnership", "Priority studio time", "Release strategy", "Recurring collaboration"],
  },
];

// Funnel step options
export const PROJECT_TYPES = ["Single", "EP", "Album", "Mixtape"] as const;
export const GENRES = ["Trap", "Drill", "R&B", "Pop", "Afrobeat", "Dancehall", "Other"] as const;
export const BUDGETS = ["Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000+"] as const;
