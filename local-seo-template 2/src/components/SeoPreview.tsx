import type { SiteContent } from "@/lib/content";
import { SearchIcon } from "./icons";

const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 160;

function truncate(value: string, limit: number): string {
  return value.length <= limit ? value : `${value.slice(0, limit - 1).trimEnd()}…`;
}

function MeterRow({ label, length, limit }: { label: string; length: number; limit: number }) {
  const over = length > limit;
  const pct = Math.min(100, Math.round((length / limit) * 100));

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-medium text-slate-400">{label}</span>
        <span className={over ? "font-medium text-amber-400" : "text-slate-500"}>
          {length}/{limit}
        </span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            over ? "bg-amber-400" : "bg-cyan-500"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function SeoPreview({ content }: { content: SiteContent }) {
  const { seo, city } = content;

  return (
    <section id="seo" className="border-t border-slate-800/60 px-6 py-20 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-3 text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-400">
            <SearchIcon className="size-3.5 text-cyan-400" />
            Search appearance
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            This is how you show up in {city}
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-400">
            Every page ships with metadata written for the city it targets, not a generic template
            with the name swapped out.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-white p-6 shadow-2xl shadow-black/40 sm:p-7">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5">
                  <SearchIcon className="size-3.5 text-slate-400" />
                  <span className="text-xs text-slate-600">
                    emergency plumber {city.toLowerCase()}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">About 2,140,000 results</span>
              </div>

              <div className="pt-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">
                    RF
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] leading-tight font-medium text-slate-800">
                      RapidFlow Plumbing &amp; HVAC
                    </p>
                    <p className="truncate text-[12px] leading-tight text-slate-500">
                      {seo.breadcrumb}
                    </p>
                  </div>
                </div>

                <h3 className="mt-2.5 text-xl leading-snug text-[#1a0dab] hover:underline">
                  {truncate(seo.title, TITLE_LIMIT)}
                </h3>

                <p className="mt-1.5 text-[14px] leading-relaxed text-slate-600">
                  <span className="text-slate-500">{seo.date} — </span>
                  {truncate(seo.description, DESCRIPTION_LIMIT)}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-[#1a0dab]">
                  <span className="hover:underline">Leak Repair</span>
                  <span className="hover:underline">Boiler Servicing</span>
                  <span className="hover:underline">Drain Unblocking</span>
                  <span className="hover:underline">Pricing</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex h-full flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
              <div>
                <h3 className="text-sm font-semibold text-white">Metadata health</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Google truncates past these limits. Both fields stay inside them for every city.
                </p>
              </div>

              <MeterRow label="Title tag" length={seo.title.length} limit={TITLE_LIMIT} />
              <MeterRow
                label="Meta description"
                length={seo.description.length}
                limit={DESCRIPTION_LIMIT}
              />

              <div className="mt-auto flex flex-col gap-2 border-t border-slate-800 pt-5">
                <p className="text-xs font-medium text-slate-400">Canonical URL</p>
                <p className="font-mono text-xs break-all text-cyan-400">{seo.displayUrl}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
