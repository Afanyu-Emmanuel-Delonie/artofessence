interface SectionHeadingProps {
  label?: string;
  title: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({ label, title, align = "left", dark = false }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2 className={`font-serif italic text-4xl md:text-5xl ${dark ? "text-ivory" : "text-espresso"}`}>{title}</h2>
      {label && (
        <p className={`text-[11px] uppercase tracking-[0.3em] mt-2 ${dark ? "text-champagne" : "text-stone"}`}>
          {label}
        </p>
      )}
    </div>
  );
}
