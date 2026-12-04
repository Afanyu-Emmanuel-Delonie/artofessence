interface SectionHeadingProps {
  label?: string;
  title: string;
  align?: "left" | "center";
}

export function SectionHeading({ label, title, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      {label && (
        <p className="text-[11px] uppercase tracking-[0.3em] text-stone mb-3">
          {label}
        </p>
      )}
      <h2 className="font-serif italic text-4xl md:text-5xl text-espresso">{title}</h2>
    </div>
  );
}
