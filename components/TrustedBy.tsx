"use client";

import Image from "next/image";
import { trustedBy } from "@/lib/content";

export default function TrustedBy() {
  const logos = [...trustedBy.logos, ...trustedBy.logos, ...trustedBy.logos];

  return (
    <section className="border-y border-gray-100 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <p className="shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{trustedBy.headline}</p>
        <div className="mask-fade-x relative w-full overflow-hidden">
          <div className="pause-on-hover flex w-max animate-marquee items-center gap-14">
            {logos.map((logo, i) => (
              <div
                key={`${logo.name}-${i}`}
                className="relative h-11 w-32 shrink-0 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
              >
                <Image src={logo.src} alt={logo.name} fill className="object-contain" sizes="128px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
