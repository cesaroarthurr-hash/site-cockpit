import { Reveal } from "./Reveal";

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] ${
        dark ? "bg-[#8DC63F]/15 text-[#a8d660]" : "bg-[#8DC63F] text-night"
      }`}
    >
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  headline,
  highlight,
  subheadline,
  align = "center",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  headline: string;
  highlight?: string;
  subheadline?: string;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-5 text-balance font-display text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        {headline}
        {highlight && (
          <>
            {" "}
            <span className={dark ? "text-[#a8d660]" : "text-brand-600"}>{highlight}</span>
          </>
        )}
      </h2>
      {subheadline && (
        <p className={`mt-4 text-pretty text-lg leading-relaxed ${dark ? "text-white/60" : "text-gray-500"} ${center ? "mx-auto max-w-2xl" : ""}`}>
          {subheadline}
        </p>
      )}
    </Reveal>
  );
}
