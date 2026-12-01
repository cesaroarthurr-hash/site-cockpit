"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { hero } from "@/lib/content";
import DemoButton from "./ui/DemoButton";
import Icon from "./ui/Icon";
import VoiceWaveform from "./ui/VoiceWaveform";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

function useTimer() {
  const [s, setS] = useState(12);
  useEffect(() => {
    const id = setInterval(() => setS((v) => (v >= 55 ? 8 : v + 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return `00:${String(s).padStart(2, "0")}`;
}

export function PhoneRecorder({ person = "Marianne" }: { person?: string }) {
  const timer = useTimer();
  return (
    <div className="relative mx-auto w-[252px] rounded-[2.75rem] border-[9px] border-night bg-night p-1 shadow-2xl shadow-gray-900/30">
      <div className="absolute left-1/2 top-[9px] z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-night" />
      <div className="overflow-hidden rounded-[2.1rem] bg-white">
        <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-medium text-gray-700">
          <span>9:41</span>
          <span className="text-gray-400">●●● 95</span>
        </div>
        <div className="flex items-center gap-2 px-4 pb-3 pt-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8DC63F] text-[10px] font-bold text-white">EL</span>
          <div>
            <p className="text-xs font-semibold text-gray-800">Bonjour Emma 👋</p>
            <p className="text-[10px] text-gray-400">QR code · Logement 12</p>
          </div>
        </div>
        <div className="px-5 pb-5">
          <div className="rounded-xl bg-amber-50 p-3">
            <p className="text-[11px] font-semibold text-amber-700">💡 Pensez à mentionner</p>
            <p className="mt-1 text-[10px] text-amber-600/80">Ce que vous avez fait · L’état général · Les points d’attention</p>
          </div>
          <p className="mt-4 text-center text-[11px] text-gray-500">
            Racontez votre passage auprès de <span className="font-semibold text-gray-700">{person}</span>.
            <br />
            L’IA rédige le compte rendu.
          </p>
          <div className="mt-4 flex flex-col items-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-500">
              <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-red-400" />
              <span className="h-5 w-5 rounded bg-white" />
            </div>
            <VoiceWaveform className="mt-4 w-full" height={34} />
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-gray-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              Enregistrement… {timer}
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-2.5 text-[10px] text-brand-800">
            <span className="font-semibold">🎧 Briefing</span> · Écoutez ce qu’il s’est passé lors des derniers passages
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28 lg:pt-44">
      <div className="absolute inset-0 bg-hero-grid bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-[#8DC63F]/10 blur-3xl" />
      <div className="absolute right-0 top-20 h-[460px] w-[520px] rounded-full bg-brand-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.p variants={item} className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 text-balance font-display text-[2.6rem] font-extrabold leading-[1.02] text-gray-900 sm:text-6xl lg:text-[4.1rem]"
          >
            {hero.headline}
            <br />
            <span className="text-brand-600">{hero.highlight}</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6">
            <VoiceWaveform bars={40} height={36} className="!justify-start" />
          </motion.div>

          <motion.p variants={item} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-gray-500">
            {hero.subheadline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DemoButton withArrow className="px-7 py-3.5 text-base">
              {hero.cta.primary}
            </DemoButton>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 transition-all hover:border-gray-300"
            >
              <Icon name="phone" className="h-4 w-4" />
              {hero.cta.secondary}
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10">
            <p className="text-xs font-semibold text-gray-400">Pour les structures de l’accompagnement :</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {hero.audiences.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:border-[#8DC63F] hover:text-brand-700"
                >
                  {a.label}
                  <Icon name="arrow" className="h-3.5 w-3.5 text-gray-300 transition-all group-hover:translate-x-0.5 group-hover:text-[#8DC63F]" />
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 -z-10 scale-110 rounded-[3rem] bg-gradient-to-tr from-[#8DC63F]/30 to-brand-100 blur-3xl" />
          <PhoneRecorder />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-14 flex items-center gap-2 rounded-2xl border border-gray-100 bg-white px-3.5 py-2.5 shadow-xl shadow-gray-900/10 sm:-right-14"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-50">
              <Icon name="check" className="h-3.5 w-3.5 text-brand-600" />
            </span>
            <span className="text-xs font-semibold leading-tight text-gray-800">
              Partagé à l’équipe
              <br />
              et aux proches
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 -bottom-10 w-60 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl shadow-gray-900/10 sm:-left-20"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8DC63F]">
                <Icon name="play" className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
              </span>
              <div>
                <p className="text-xs font-bold text-gray-900">CR vocal · Mme Martin</p>
                <p className="text-[10px] text-gray-500">Transcrit et partagé automatiquement</p>
              </div>
            </div>
            <VoiceWaveform bars={26} height={20} className="mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
