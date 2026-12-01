"use client";

import { onboarding } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import { Reveal } from "./ui/Reveal";

export default function Onboarding({ note = onboarding.note }: { note?: string }) {
  return (
    <section id={onboarding.id} className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={onboarding.eyebrow}
          headline={onboarding.headline}
          highlight={onboarding.highlight}
          subheadline={onboarding.subheadline}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {onboarding.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.12}>
              <div className="relative h-full">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-900">
                  <span className="text-brand-600">{s.n}</span>&nbsp;&nbsp;{s.title}
                </p>
                <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg shadow-gray-900/5">
                  <div className="flex gap-1.5 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-gray-200" />
                    <span className="h-2 w-2 rounded-full bg-gray-200" />
                    <span className="h-2 w-2 rounded-full bg-gray-200" />
                  </div>
                  <div className="space-y-2 p-4">
                    {s.checklist.map((c) => (
                      <div key={c} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                        <span className="flex items-center gap-2 text-sm text-gray-700">
                          <Icon name="check" className="h-4 w-4 text-brand-600" />
                          {c}
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-end pt-1">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${i === 2 ? "bg-[#8DC63F] text-night" : "bg-brand-50 text-brand-700"}`}>
                        {s.status}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-500">{s.desc}</p>
                {i < 2 && (
                  <Icon name="arrow" className="absolute -right-5 top-[45%] hidden h-5 w-5 text-[#8DC63F] md:block" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-12 max-w-2xl rounded-full bg-brand-50 px-6 py-4 text-center text-sm font-bold text-gray-900">
          {note}
        </Reveal>
      </div>
    </section>
  );
}
