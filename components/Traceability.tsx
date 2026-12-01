"use client";

import { motion } from "framer-motion";
import { tracability as t } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import { Reveal } from "./ui/Reveal";

const sourceStyle: Record<string, string> = {
  "CR vocal": "bg-night text-[#a8d660]",
};

export default function Traceability() {
  const c = t.card;
  return (
    <section id={t.id} className="relative overflow-hidden bg-night py-24 text-white">
      <div className="absolute inset-x-0 h-[500px] bg-night-grid bg-grid opacity-40" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading dark eyebrow={t.eyebrow} headline={t.headline} highlight={t.highlight} subheadline={t.subheadline} />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal>
            <div className="overflow-hidden rounded-3xl bg-white text-gray-900 shadow-2xl shadow-black/40">
              <div className="grid md:grid-cols-[1fr_220px]">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8DC63F] text-sm font-bold text-night">{c.initials}</span>
                    <div>
                      <p className="font-display text-lg font-bold">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.meta}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.filters.map((f, i) => (
                      <span key={f} className={`rounded-full px-3 py-1 text-[11px] font-semibold ${i === 0 ? "bg-night text-white" : "bg-gray-100 text-gray-500"}`}>
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 divide-y divide-gray-100">
                    {c.rows.map((r, i) => (
                      <motion.div
                        key={r.when}
                        initial={{ opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.12 }}
                        className="grid gap-1 py-3 sm:grid-cols-[120px_1fr] sm:gap-4"
                      >
                        <p className="text-xs font-semibold text-gray-400">{r.when}</p>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${sourceStyle[r.source] ?? "bg-brand-50 text-brand-800"}`}>{r.source}</span>
                            <span className="text-[11px] text-gray-400">{r.who}</span>
                            {r.vigilance && (
                              <span className="rounded-full px-2 py-0.5 text-[10px] font-bold text-brand-700 ring-1 ring-[#8DC63F]">Vigilance</span>
                            )}
                          </div>
                          <p className="mt-1 text-sm font-semibold text-gray-800">{r.text}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-gray-100 bg-gray-50/70 p-5 md:border-l md:border-t-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Vigilance ouverte</p>
                  <div className="mt-2 rounded-xl border border-[#8DC63F]/50 bg-white p-3">
                    <p className="text-sm font-bold">{c.vigilance.title}</p>
                    <p className="mt-1 text-xs text-gray-500">{c.vigilance.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            {t.bullets.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1} direction="left">
                <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]/15">
                    <Icon name="check" className="h-4 w-4 text-[#a8d660]" />
                  </span>
                  <div>
                    <p className="font-display font-bold">{b.title}</p>
                    <p className="mt-1 text-sm text-white/55">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
