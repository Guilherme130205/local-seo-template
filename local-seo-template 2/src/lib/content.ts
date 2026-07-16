export const DEFAULT_STRIPE_URL = "https://stripe.com";

export const PRESET_CITIES = ["London", "Manchester", "Birmingham"] as const;

export type PresetCity = (typeof PRESET_CITIES)[number];

type CityProfile = {
  region: string;
  /** Neighbourhoods used to localise testimonials. Empty for custom cities. */
  areas: readonly string[];
  dialCode: string;
  responseMinutes: number;
};

const CITY_PROFILES: Record<PresetCity, CityProfile> = {
  London: {
    region: "Greater London",
    areas: ["Islington", "Clapham", "Shoreditch"],
    dialCode: "020",
    responseMinutes: 45,
  },
  Manchester: {
    region: "Greater Manchester",
    areas: ["Didsbury", "Chorlton", "Ancoats"],
    dialCode: "0161",
    responseMinutes: 40,
  },
  Birmingham: {
    region: "the West Midlands",
    areas: ["Moseley", "Harborne", "Digbeth"],
    dialCode: "0121",
    responseMinutes: 40,
  },
};

const GENERIC_PROFILE: CityProfile = {
  region: "the surrounding area",
  areas: [],
  dialCode: "0800",
  responseMinutes: 60,
};

function profileFor(city: string): CityProfile {
  return CITY_PROFILES[city as PresetCity] ?? GENERIC_PROFILE;
}

export function isPresetCity(city: string): city is PresetCity {
  return (PRESET_CITIES as readonly string[]).includes(city);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Falls back to the Stripe homepage when the field is empty, unparseable, or
 * carries a non-web protocol — a raw `javascript:` value must never reach an href.
 */
export function resolveStripeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return DEFAULT_STRIPE_URL;

  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return DEFAULT_STRIPE_URL;
    if (!url.hostname.includes(".")) return DEFAULT_STRIPE_URL;
    return url.toString();
  } catch {
    return DEFAULT_STRIPE_URL;
  }
}

export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  bullets: readonly string[];
};

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  service: string;
  quote: string;
};

export type PricingTier = {
  id: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: readonly string[];
  featured: boolean;
  cta: string;
};

export type SiteContent = {
  city: string;
  region: string;
  slug: string;
  phone: string;
  responseMinutes: number;
  stripeUrl: string;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
  };
  seo: {
    title: string;
    description: string;
    displayUrl: string;
    breadcrumb: string;
    date: string;
  };
  services: readonly Service[];
  testimonials: readonly Testimonial[];
  pricing: readonly PricingTier[];
};

function buildServices(city: string): Service[] {
  return [
    {
      id: "leak-repair",
      name: "Leak Repair",
      tagline: "Traced and sealed in one visit",
      description: `Thermal-imaging leak detection across ${city}. We find the source without tearing up your floors, then fix it on the spot.`,
      price: "from £89",
      bullets: ["Non-invasive leak tracing", "Burst pipe containment", "Insurance-ready reports"],
    },
    {
      id: "boiler-servicing",
      name: "Boiler Servicing",
      tagline: "Gas Safe certified engineers",
      description: `Annual services, breakdowns and full replacements. Every engineer on our ${city} team is Gas Safe registered and DBS checked.`,
      price: "from £75",
      bullets: ["Landlord gas certificates", "Same-day breakdown cover", "All major boiler brands"],
    },
    {
      id: "drain-unblocking",
      name: "Drain Unblocking",
      tagline: "CCTV surveys and high-pressure jetting",
      description: `Blocked drains cleared fast, with a CCTV survey so you can see exactly what caused it and why it will not come back.`,
      price: "from £69",
      bullets: ["CCTV drain surveys", "High-pressure water jetting", "Root ingress removal"],
    },
  ];
}

const TESTIMONIAL_SEEDS = [
  {
    id: "john-d",
    name: "John D.",
    service: "Emergency Leak Repair",
    quote:
      "Pipe burst under the kitchen floor at 2am. Someone picked up on the second ring and an engineer was on the doorstep in forty minutes flat. Water off, leak traced, sorted before sunrise.",
  },
  {
    id: "priya-s",
    name: "Priya S.",
    service: "Boiler Servicing",
    quote:
      "Boiler died the week the cold snap hit and two other firms quoted me a full replacement. This lot diagnosed a failed diverter valve, fixed it same day, and charged a fraction of it.",
  },
  {
    id: "mark-t",
    name: "Mark T.",
    service: "Drain Unblocking",
    quote:
      "They ran a CCTV survey, showed me the root ingress on screen, jetted it clear and sent the footage over by email. No mess, no upsell, no nonsense. I have used them three times since.",
  },
] as const;

function buildTestimonials(city: string, areas: readonly string[]): Testimonial[] {
  return TESTIMONIAL_SEEDS.map((seed, index) => {
    const area = areas[index];
    return {
      id: seed.id,
      name: seed.name,
      location: area ? `${area}, ${city}` : city,
      service: seed.service,
      quote: seed.quote,
    };
  });
}

function buildPricing(city: string): PricingTier[] {
  return [
    {
      id: "starter",
      name: "Starter",
      price: "£49",
      cadence: "/month",
      summary: `One optimised landing page for ${city}, live in 48 hours.`,
      features: [
        "1 city landing page",
        "Google Business Profile setup",
        "Mobile-first responsive build",
        "Monthly ranking report",
      ],
      featured: false,
      cta: "Start with Starter",
    },
    {
      id: "growth",
      name: "Growth",
      price: "£149",
      cadence: "/month",
      summary: `Rank across ${city} and every surrounding town that sends you work.`,
      features: [
        "Up to 10 city landing pages",
        "Local citation building",
        "Review generation funnel",
        "Call tracking and attribution",
        "Priority support",
      ],
      featured: true,
      cta: "Scale with Growth",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      cadence: "",
      summary: "Multi-branch coverage with a dedicated local SEO strategist.",
      features: [
        "Unlimited city pages",
        "Multi-branch location management",
        "Dedicated SEO strategist",
        "Custom CRM integrations",
        "Quarterly strategy reviews",
      ],
      featured: false,
      cta: "Talk to sales",
    },
  ];
}

export function buildContent(rawCity: string, rawStripeUrl: string): SiteContent {
  const city = rawCity.trim() || "Your City";
  const profile = profileFor(city);
  const slug = slugify(city) || "your-city";

  return {
    city,
    region: profile.region,
    slug,
    phone: `${profile.dialCode} 4040 8080`,
    responseMinutes: profile.responseMinutes,
    stripeUrl: resolveStripeUrl(rawStripeUrl),
    hero: {
      badge: `Covering all of ${city} · 24/7/365`,
      headline: `24/7 Emergency Plumbers in ${city}`,
      subheadline: `Burst pipe, dead boiler or blocked drain? A Gas Safe engineer is at your door in ${profile.responseMinutes} minutes or the call-out is free. No hidden fees, no waiting on hold.`,
    },
    seo: {
      title: `24/7 Emergency Plumber ${city} | ${profile.responseMinutes}-Min Response`,
      description: `Emergency plumbing & HVAC in ${city}. Gas Safe engineers on call 24/7 for leak repair, boiler servicing and drain unblocking. No call-out fee.`,
      displayUrl: `https://rapidflow.co.uk/emergency-plumber-${slug}`,
      breadcrumb: `https://rapidflow.co.uk › emergency-plumber-${slug}`,
      date: "16 Jul 2026",
    },
    services: buildServices(city),
    testimonials: buildTestimonials(city, profile.areas),
    pricing: buildPricing(city),
  };
}
