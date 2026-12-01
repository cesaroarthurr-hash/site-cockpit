"use client";

import { keyFacts } from "@/lib/content";
import { Reveal } from "./ui/Reveal";

export default function KeyFacts() {
  const [featured, ...rest] = keyFacts.items;
  return (
    <section className="px-3 sm:px-4">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#8DC63F] px-6 py-14 sm:px-12">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
        <Reveal className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-night/60">{keyFacts.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-night sm:text-4xl">
            {keyFacts.headline} <span className="text-white">{keyFacts.highlight}</span>
          </h2>
        </Reveal>
        <div className="relative mt-10 grid gap-3 lg:grid-cols-[1.1fr_2fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-center rounded-2xl bg-night p-7 text-white">
              <p className="font-display text-6xl font-extrabold text-[#a8d660] sm:text-7xl">{featured.value}</p>
              <p className="mt-2 text-base text-white/75">{featured.label}</p>
            </div>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-3">
            {rest.map((f, i) => (
              <Reveal key={f.label} delay={(i + 1) * 0.08}>
                <div className="h-full rounded-2xl bg-white/90 p-6">
                  <p className="font-display text-4xl font-extrabold text-night">{f.value}</p>
                  <p className="mt-2 text-sm text-gray-600">{f.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
