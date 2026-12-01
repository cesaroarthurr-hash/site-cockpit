"use client";

import Image from "next/image";
import { security } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon, { type IconName } from "./ui/Icon";
import { Reveal } from "./ui/Reveal";

export default function Security() {
  return (
    <section id={security.id} className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow={security.eyebrow}
              headline={security.headline}
              highlight={security.highlight}
              subheadline={security.subheadline}
            />
            <Reveal className="mt-8 flex items-center gap-6">
              {[
                { src: "/logos/logo-hds.png", alt: "Hébergeur de Données de Santé" },
                { src: "/logos/logo-rgpd.png", alt: "RGPD" },
              ].map((l) => (
                <div key={l.src} className="relative h-14 w-24">
                  <Image src={l.src} alt={l.alt} fill className="object-contain" sizes="96px" />
                </div>
              ))}
            </Reveal>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {security.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8DC63F]">
                    <Icon name={it.icon as IconName} className="h-5 w-5 text-night" />
                  </span>
                  <p className="mt-4 font-display text-lg font-bold text-gray-900">{it.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-500">{it.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
