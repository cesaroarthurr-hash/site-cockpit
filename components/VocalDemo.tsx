"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { vocal } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon, { type IconName } from "./ui/Icon";
import VoiceWaveform from "./ui/VoiceWaveform";

const STEP_MS = 4200;

function Panel({ step }: { step: number }) {
  const d = vocal.demo;

  if (step === 0) {
    return (
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-gray-900/10">
          <Icon name="qr" className="h-28 w-28 text-night" strokeWidth={1.4} />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gray-500">QR code · Domicile de {d.person}</p>
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-700 shadow-sm">
          <Icon name="check" className="h-4 w-4 text-brand-600" /> Aucune application à installer
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-red-500">
            <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-red-400" />
            <Icon name="mic" className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">{d.author}</p>
            <p className="text-xs text-gray-500">Enregistrement en cours…</p>
          </div>
        </div>
        <VoiceWaveform bars={34} height={44} className="mt-5" />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="mt-5 rounded-2xl bg-white p-4 text-sm italic leading-relaxed text-gray-600 shadow-sm"
        >
          {d.transcript}
        </motion.p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl shadow-gray-900/10">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-xs font-bold text-brand-700">
            <Icon name="sparkles" className="h-4 w-4" /> Compte rendu structuré
          </p>
          <p className="text-[11px] text-gray-400">{d.time}</p>
        </div>
        <p className="mt-2 font-display text-lg font-bold text-gray-900">{d.person}</p>
        <div className="mt-3 space-y-2">
          {d.summary.map((s, i) => (
            <motion.div
              key={s.text}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.2 }}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm ${
                s.vigilance ? "bg-amber-50 font-semibold text-amber-800" : "bg-gray-50 text-gray-700"
              }`}
            >
              <Icon name={s.icon as IconName} className="h-4 w-4 shrink-0" />
              {s.text}
            </motion.div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {d.tags.map((t) => (
            <span key={t} className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm space-y-2.5">
      {d.shared.map((s, i) => (
        <motion.div
          key={s.who}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.22 }}
          className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg shadow-gray-900/5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8DC63F]">
            <Icon name={i === 2 ? "family" : i === 0 ? "bell" : "users"} className="h-5 w-5 text-white" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900">{s.who}</p>
            <p className="text-xs text-gray-500">{s.what}</p>
          </div>
          <Icon name="check" className="h-5 w-5 text-brand-600" />
        </motion.div>
      ))}
    </div>
  );
}

export default function VocalDemo() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });

  useEffect(() => {
    if (!auto || !inView) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % vocal.steps.length), STEP_MS);
    return () => clearTimeout(id);
  }, [step, auto, inView]);

  return (
    <section id={vocal.id} className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={vocal.eyebrow}
          headline={vocal.headline}
          highlight={vocal.highlight}
          subheadline={vocal.subheadline}
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {vocal.qualities.map((q) => (
            <div key={q.title} className="flex items-start gap-3 rounded-2xl bg-brand-50/70 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]">
                <Icon name={q.icon as IconName} className="h-4 w-4 text-night" />
              </span>
              <div>
                <p className="font-display font-bold text-gray-900">{q.title}</p>
                <p className="text-sm text-gray-500">{q.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div ref={ref} className="mt-10 grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ol className="space-y-3">
            {vocal.steps.map((s, i) => (
              <li key={s.n}>
                <button
                  onClick={() => {
                    setStep(i);
                    setAuto(false);
                  }}
                  className={`relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all ${
                    i === step ? "border-[#8DC63F] bg-white shadow-lg shadow-[#8DC63F]/10" : "border-gray-100 bg-white hover:border-gray-200"
                  }`}
                >
                  <div className="flex gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        i === step ? "bg-[#8DC63F] text-night" : "bg-brand-50 text-brand-700"
                      }`}
                    >
                      {s.n}
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold text-gray-900">{s.title}</p>
                      <p className={`text-sm leading-relaxed text-gray-500 ${i === step ? "" : "hidden sm:block"}`}>{s.desc}</p>
                    </div>
                  </div>
                  {i === step && auto && inView && (
                    <motion.span
                      key={`bar-${step}`}
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-0.5 bg-[#8DC63F]"
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>

          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 via-brand-50 to-white p-8">
            <div className="absolute inset-0 bg-hero-grid bg-grid opacity-60" />
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="relative flex w-full justify-center"
              >
                <Panel step={step} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
