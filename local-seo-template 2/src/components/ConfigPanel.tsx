"use client";

import { DEFAULT_STRIPE_URL, PRESET_CITIES, isPresetCity } from "@/lib/content";
import { CheckIcon, LinkIcon, MapPinIcon } from "./icons";

type ConfigPanelProps = {
  city: string;
  onCityChange: (city: string) => void;
  stripeInput: string;
  onStripeChange: (value: string) => void;
  resolvedStripeUrl: string;
};

export function ConfigPanel({
  city,
  onCityChange,
  stripeInput,
  onStripeChange,
  resolvedStripeUrl,
}: ConfigPanelProps) {
  const usingDefaultStripe = resolvedStripeUrl === DEFAULT_STRIPE_URL;
  const stripeWasCorrected = stripeInput.trim() !== "" && usingDefaultStripe;
  const customCity = isPresetCity(city) ? "" : city;

  return (
    <aside className="border-b border-slate-800 bg-slate-900/60 lg:sticky lg:top-0 lg:h-screen lg:w-[360px] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0">
      <div className="flex flex-col gap-8 p-6 lg:p-7">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/25">
              <MapPinIcon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Local SEO Builder</p>
              <p className="text-xs text-slate-500">Emergency Plumbing &amp; HVAC</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Pick a target city and drop in your checkout link. The preview rebuilds itself as you
            type.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Target city
            </h2>
            <span className="text-xs text-slate-500">{PRESET_CITIES.length} presets</span>
          </div>

          <div className="grid gap-2">
            {PRESET_CITIES.map((preset) => {
              const active = city === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onCityChange(preset)}
                  aria-pressed={active}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "border-cyan-500/50 bg-cyan-500/10 text-white"
                      : "border-slate-800 bg-slate-950/40 text-slate-300 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  {preset}
                  {active ? (
                    <CheckIcon className="size-4 text-cyan-400" />
                  ) : (
                    <span className="size-4 rounded-full border border-slate-700" />
                  )}
                </button>
              );
            })}
          </div>

          <label className="mt-1 flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400">Or type a custom city</span>
            <input
              type="text"
              value={customCity}
              onChange={(event) => onCityChange(event.target.value)}
              placeholder="e.g. Leeds, Bristol, Glasgow"
              className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none"
            />
          </label>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            Checkout link
          </h2>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium text-slate-400">
              Stripe URL used by every call-to-action
            </span>
            <input
              type="url"
              inputMode="url"
              value={stripeInput}
              onChange={(event) => onStripeChange(event.target.value)}
              placeholder={DEFAULT_STRIPE_URL}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20 focus:outline-none"
            />
          </label>

          <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/40 px-3.5 py-3">
            <LinkIcon className="mt-0.5 size-3.5 shrink-0 text-slate-500" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-400">Resolving to</p>
              <p className="mt-0.5 truncate font-mono text-xs text-cyan-400" title={resolvedStripeUrl}>
                {resolvedStripeUrl}
              </p>
              {stripeWasCorrected ? (
                <p className="mt-1.5 text-xs text-amber-400/90">
                  That is not a valid http(s) URL, so the default is being used.
                </p>
              ) : usingDefaultStripe ? (
                <p className="mt-1.5 text-xs text-slate-500">
                  Default. Paste a Payment Link to override.
                </p>
              ) : null}
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            What updates live
          </h2>
          <ul className="flex flex-col gap-2 text-sm text-slate-400">
            {[
              "Hero headline and sub-copy",
              "Google search result preview",
              "Localised testimonials",
              "Pricing copy and CTA links",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <CheckIcon className="size-3.5 shrink-0 text-cyan-500" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
