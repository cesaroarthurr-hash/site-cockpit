"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { sectorPicker } from "@/lib/content";
import { sectorList } from "@/lib/sectors";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";
import { VoiceNoteCard } from "./mocks/Mocks";

export default function SectorPicker() {
  const [active, setActive] = useState(0);
  const s = sectorList[active];

  return (
    <section id="solutions" className="bg-brand-50/60 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={sectorPicker.eyebrow}
          headline={sectorPicker.headline}
          highlight={sectorPicker.highlight}
          subheadline={sectorPicker.subheadline}
        />

        <div role="tablist" className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-gray-900/5 sm:grid-cols-3">
          {sectorList.map((sec, i) => (
            <button
              key={sec.key}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`relative flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
                i === active ? "text-white" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {i === active && (
                <motion.span layoutId="sector-pill" className="absolute inset-0 rounded-xl bg-night" transition={{ type: "spring", duration: 0.45 }} />
              )}
              <span
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  i === active ? "bg-[#8DC63F] text-night" : "bg-brand-50 text-brand-600"
                }`}
              >
                <Icon name={sec.icon} className="h-5 w-5" />
              </span>
              <span className="relative">
                <span className="block text-sm font-bold">{sec.label}</span>
                <span className={`block text-[11px] ${i === active ? "text-white/60" : "text-gray-400"}`}>{sec.acronym}</span>
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid items-center gap-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 sm:p-10 lg:grid-cols-2"
          >
            <div>
              <h3 className="font-display text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">{s.tab.title}</h3>
              <p className="mt-4 leading-relaxed text-gray-500">{s.tab.desc}</p>
              <ul className="mt-6 space-y-3">
                {s.tab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm font-medium text-gray-800">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50">
                      <Icon name="check" className="h-3 w-3 text-brand-600" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {[...s.people.team.slice(0, 3), ...s.people.external.slice(0, 3)].map((p, i) => (
                  <span
                    key={p}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      i < 3 ? "bg-brand-50 text-brand-800" : "bg-night text-white"
                    }`}
                  >
                    {p}
                  </span>
                ))}
              </div>
              <Link
                href={`/${s.slug}`}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-night-50"
              >
                Cockpit pour {s.label.toLowerCase()}
                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="relative rounded-2xl bg-gradient-to-br from-brand-100/70 to-brand-50 p-6 sm:p-10">
              <VoiceNoteCard
                title={`CR vocal · ${s.example.author}`}
                meta={s.example.role}
                text={s.example.text}
                tags={s.example.tags}
              />
              <div className="mt-4 grid grid-cols-3 gap-2">
                {["Équipe", "Intervenants", "Proches"].map((w) => (
                  <div key={w} className="flex items-center justify-center gap-1.5 rounded-xl bg-white/80 px-2 py-2 text-[11px] font-semibold text-gray-700">
                    <Icon name="check" className="h-3.5 w-3.5 text-brand-600" />
                    {w}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
