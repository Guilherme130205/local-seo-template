"use client";

import { useMemo, useState } from "react";

import { ConfigPanel } from "@/components/ConfigPanel";
import { LandingPage } from "@/components/LandingPage";
import { buildContent } from "@/lib/content";

export default function DashboardPage() {
  const [city, setCity] = useState<string>("London");
  const [stripeInput, setStripeInput] = useState<string>("");

  const content = useMemo(() => buildContent(city, stripeInput), [city, stripeInput]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 lg:flex-row">
      <ConfigPanel
        city={city}
        onCityChange={setCity}
        stripeInput={stripeInput}
        onStripeChange={setStripeInput}
        resolvedStripeUrl={content.stripeUrl}
      />
      <div className="min-w-0 flex-1">
        <LandingPage content={content} />
      </div>
    </div>
  );
}
