import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cx } from "@/lib/cx";

type Variant = "primary" | "secondary";
type Size = "md" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border-accent text-accent hover:bg-accent hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-[17px]",
  sm: "px-4 py-1.5 text-sm",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cx(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent",
    "font-medium leading-tight transition-colors duration-200",
    "aria-busy:pointer-events-none aria-busy:opacity-60 disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type AsLink = Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/** Bouton pilule. Avec `href` : lien localisé ; sinon : <button>. */
export function Button(props: AsLink | AsButton) {
  if (props.href !== undefined) {
    const { variant, size, className, children, ...rest } = props;
    return (
      <Link {...rest} className={buttonClass(variant, size, className)}>
        {children}
      </Link>
    );
  }
  const { variant, size, className, children, ...rest } = props;
  return (
    <button type="button" {...rest} className={buttonClass(variant, size, className)}>
      {children}
    </button>
  );
}
