"use client";

import { motion } from "framer-motion";
import { proof } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export default function ProofTimeline() {
  return (
    <section id={proof.id} className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={proof.eyebrow} headline={proof.headline} highlight={proof.highlight} subheadline={proof.subheadline} />

        {/* Frise horizontale (desktop) : 3 rangées — cartes du haut, ligne, cartes du bas */}
        <div className="relative mt-16 hidden md:block">
          <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#8DC63F]" />
          <div className="relative grid grid-cols-5 gap-4">
            {proof.events.map((e, i) => {
              const up = i % 2 === 0;
              const card = (
                <div className="w-full rounded-2xl bg-brand-50 p-4">
                  <p className="text-sm font-bold text-brand-700">{e.when}</p>
                  <p className="mt-1 text-sm text-gray-800">{e.what}</p>
                </div>
              );
              return (
                <motion.div
                  key={e.when}
                  initial={{ opacity: 0, y: up ? -16 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="grid grid-rows-[130px_28px_130px] justify-items-center"
                >
                  <div className="flex w-full flex-col items-center justify-end">
                    {up && (
                      <>
                        {card}
                        <span className="h-4 w-0.5 bg-[#8DC63F]" />
                      </>
                    )}
                  </div>
                  <span className="z-10 h-5 w-5 self-center rounded-full bg-brand-700 ring-4 ring-white" />
                  <div className="flex w-full flex-col items-center justify-start">
                    {!up && (
                      <>
                        <span className="h-4 w-0.5 bg-[#8DC63F]" />
                        {card}
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Frise verticale (mobile) */}
        <ol className="relative mt-12 space-y-4 border-l-4 border-[#8DC63F] pl-6 md:hidden">
          {proof.events.map((e) => (
            <li key={e.when} className="relative">
              <span className="absolute -left-[34px] top-4 h-4 w-4 rounded-full bg-brand-700 ring-4 ring-white" />
              <div className="rounded-2xl bg-brand-50 p-4">
                <p className="text-sm font-bold text-brand-700">{e.when}</p>
                <p className="mt-1 text-sm text-gray-800">{e.what}</p>
              </div>
            </li>
          ))}
        </ol>

        <Reveal className="mx-auto mt-12 max-w-2xl rounded-full bg-brand-50 px-6 py-4 text-center font-display font-bold text-brand-800">
          {proof.note}
        </Reveal>
      </div>
    </section>
  );
}
