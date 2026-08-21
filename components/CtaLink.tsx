import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light" | "ghost" | "gold";
  className?: string;
  external?: boolean;
};

export function CtaLink({
  href,
  children,
  variant = "dark",
  className = "",
  external,
}: Props) {
  const styles = {
    dark: "border border-ink bg-ink text-ivory hover:bg-teal hover:border-teal",
    light:
      "border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink",
    ghost: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
    gold: "border border-gold bg-gold text-ink hover:bg-ink hover:border-ink hover:text-ivory",
  }[variant];

  const cls = `inline-flex min-h-12 w-full items-center justify-center px-5 py-3 text-center text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors duration-500 sm:w-auto sm:min-h-11 sm:px-6 sm:text-[0.72rem] sm:tracking-[0.2em] ${styles} ${className}`;

  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={cls}
        {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
