type Props = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, children, align = "left" }: Props) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? (
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gold sm:tracking-[0.32em]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 font-display text-[2rem] leading-[1.15] text-ink sm:text-4xl md:text-5xl lg:text-[3.4rem]">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-muted md:text-[1.05rem]">{children}</p>
      ) : null}
    </div>
  );
}
