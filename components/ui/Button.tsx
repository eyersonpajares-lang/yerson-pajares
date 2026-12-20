import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { withArrowNudge } from "./ArrowGlyph";

type Variant = "primary" | "secondary" | "ghost" | "secondaryOnDark" | "ghostOnDark";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-paper border border-accent shadow-[0_8px_24px_-12px_rgb(156_74_36/0.7)] hover:bg-accent-bright hover:border-accent-bright",
  secondary:
    "border border-ink text-ink hover:bg-ink hover:text-paper",
  ghost: "text-ink underline decoration-line underline-offset-4 hover:decoration-accent",
  secondaryOnDark:
    "border border-on-deep/40 text-on-deep hover:bg-on-deep hover:text-deep",
  ghostOnDark:
    "text-on-deep underline decoration-on-deep/30 underline-offset-4 hover:decoration-accent-bright",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  external,
  ...props
}: ButtonProps) {
  const base =
    variant === "ghost" || variant === "ghostOnDark"
      ? "group inline-flex items-center gap-2 text-sm font-medium transition-colors"
      : "group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium tracking-wide transition-colors";

  const classes = cn(base, variants[variant], className);
  const content = withArrowNudge(children);

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
