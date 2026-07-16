import type { SiteContent } from "@/lib/content";
import { SeoPreview } from "./SeoPreview";
import {
  CheckIcon,
  ClockIcon,
  DownloadIcon,
  MapPinIcon,
  PhoneIcon,
  SERVICE_ICONS,
  ShieldIcon,
  StarIcon,
} from "./icons";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#seo", label: "Search preview" },
  { href: "#reviews", label: "Reviews" },
  { href: "#pricing", label: "Pricing" },
];

function CtaLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400";
  const variants = {
    primary:
      "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 hover:shadow-cyan-500/30",
    secondary: "border border-slate-700 bg-slate-900/70 text-white hover:border-slate-600 hover:bg-slate-800",
    ghost: "border border-slate-800 bg-transparent text-slate-300 hover:border-slate-700 hover:text-white",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

function Navbar({ content }: { content: SiteContent }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 sm:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-black text-slate-950">
            RF
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-white">RapidFlow</span>
            <span className="mt-0.5 text-[11px] text-slate-500">Plumbing &amp; HVAC</span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-400 transition hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${content.phone.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 text-sm font-semibold text-white sm:flex"
          >
            <PhoneIcon className="size-4 text-cyan-400" />
            {content.phone}
          </a>
          <CtaLink href={content.stripeUrl} className="px-4 py-2.5">
            Book an engineer
          </CtaLink>
        </div>
      </nav>
    </header>
  );
}

function Hero({ content }: { content: SiteContent }) {
  const stats = [
    { value: `${content.responseMinutes} min`, label: "Average response" },
    { value: "4.9/5", label: "Across 2,400 reviews" },
    { value: "£0", label: "Call-out fee" },
  ];

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-24 sm:px-10 lg:pt-28">
      {/* Soft ambient glow — deliberately low-contrast so body copy stays legible. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan-400" />
          </span>
          {content.hero.badge}
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
          {content.hero.headline}
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-300">
          {content.hero.subheadline}
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaLink href={content.stripeUrl} className="px-6 py-3.5 text-base">
            Book an engineer now
          </CtaLink>
          <CtaLink href={content.stripeUrl} variant="secondary" className="px-6 py-3.5 text-base">
            <PhoneIcon className="size-4" />
            {content.phone}
          </CtaLink>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldIcon className="size-4 text-cyan-500" />
            Gas Safe registered
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ClockIcon className="size-4 text-cyan-500" />
            Open 24/7/365
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon className="size-4 text-cyan-500" />
            Covering {content.region}
          </span>
        </div>
      </div>

      <dl className="relative mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-5 text-center"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd>
              <span className="block text-2xl font-bold tracking-tight text-white">
                {stat.value}
              </span>
              <span className="mt-1 block text-xs text-slate-500">{stat.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Services({ content }: { content: SiteContent }) {
  return (
    <section id="services" className="border-t border-slate-800/60 px-6 py-20 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            What we fix
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Emergency cover across {content.city}
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-400">
            One team, fully equipped vans, and no subcontractors. If we cannot fix it on the first
            visit, you do not pay for the call-out.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {content.services.map((service) => {
            const ServiceIcon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS];
            return (
              <article
                key={service.id}
                className="group flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition hover:border-slate-700 hover:bg-slate-900"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20 transition group-hover:bg-cyan-500/15">
                  {ServiceIcon ? <ServiceIcon className="size-5" /> : null}
                </span>

                <h3 className="mt-5 text-lg font-semibold text-white">{service.name}</h3>
                <p className="mt-1 text-xs font-medium text-cyan-400">{service.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{service.description}</p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-cyan-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">
                  <span className="text-sm font-semibold text-white">{service.price}</span>
                  <CtaLink href={content.stripeUrl} variant="ghost" className="px-4 py-2 text-xs">
                    Book now
                  </CtaLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ content }: { content: SiteContent }) {
  return (
    <section id="reviews" className="border-t border-slate-800/60 px-6 py-20 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Reviews
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Trusted by homeowners in {content.city}
          </h2>
          <div className="mx-auto mt-1 flex items-center gap-2">
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, index) => (
                <StarIcon key={index} className="size-4 text-amber-400" />
              ))}
            </span>
            <span className="text-sm text-slate-400">4.9 out of 5 · 2,400+ verified reviews</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {content.testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-7"
            >
              <span className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, index) => (
                  <StarIcon key={index} className="size-3.5 text-amber-400" />
                ))}
              </span>

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                “{testimonial.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-slate-800 text-xs font-semibold text-slate-300">
                  {testimonial.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {testimonial.name} from {testimonial.location}
                  </p>
                  <p className="truncate text-xs text-slate-500">{testimonial.service}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing({ content }: { content: SiteContent }) {
  return (
    <section id="pricing" className="border-t border-slate-800/60 px-6 py-20 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-3 text-center">
          <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            Pricing
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Own the map pack in {content.city}
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-400">
            Every plan includes hosting, the full page build and monthly reporting. Cancel any time.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-5 lg:grid-cols-3">
          {content.pricing.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                tier.featured
                  ? "border-cyan-500/40 bg-cyan-500/[0.06] lg:-mt-3 lg:pb-9"
                  : "border-slate-800 bg-slate-900/50"
              }`}
            >
              {tier.featured ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-3 py-1 text-[11px] font-bold tracking-wide text-slate-950 uppercase">
                  Most popular
                </span>
              ) : null}

              <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
                {tier.name}
              </h3>

              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-white">{tier.price}</span>
                {tier.cadence ? (
                  <span className="text-sm text-slate-500">{tier.cadence}</span>
                ) : null}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-400">{tier.summary}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckIcon
                      className={`mt-0.5 size-3.5 shrink-0 ${
                        tier.featured ? "text-cyan-400" : "text-cyan-500"
                      }`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <CtaLink
                href={content.stripeUrl}
                variant={tier.featured ? "primary" : "secondary"}
                className="mt-7 w-full"
              >
                {tier.cta}
              </CtaLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="border-t border-slate-800/60 px-6 py-12 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-xs font-black text-slate-950">
            RF
          </span>
          <div>
            <p className="text-sm font-semibold text-white">RapidFlow Plumbing &amp; HVAC</p>
            <p className="text-xs text-slate-500">
              Serving {content.city} and {content.region}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Gas Safe #558214 · Demo template. Not a real business.
        </p>
      </div>
    </footer>
  );
}

function FloatingDownload({ content }: { content: SiteContent }) {
  return (
    <div className="pointer-events-none sticky bottom-0 z-20 flex justify-end px-6 pb-6 sm:px-10">
      <a
        href={content.stripeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-slate-700 bg-slate-900/90 px-5 py-3.5 text-sm font-semibold text-white shadow-2xl shadow-black/50 backdrop-blur-xl transition hover:border-cyan-500/50 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
      >
        <DownloadIcon className="size-4 text-cyan-400" />
        Download Code Stack
      </a>
    </div>
  );
}

export function LandingPage({ content }: { content: SiteContent }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950">
      <Navbar content={content} />
      <main className="flex-1">
        <Hero content={content} />
        <Services content={content} />
        <SeoPreview content={content} />
        <Testimonials content={content} />
        <Pricing content={content} />
      </main>
      <Footer content={content} />
      <FloatingDownload content={content} />
    </div>
  );
}
