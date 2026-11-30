"use client";

import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cx } from "@/lib/cx";
import { isActive, type NavItem } from "./nav";

/** Menu plein écran sous le header, en dessous du point d'arrêt tablette. */
export function MobileMenu({ items, label }: { items: NavItem[]; label: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="relative grid size-8 place-items-center"
      >
        <span className={cx("absolute h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[3px]")} />
        <span className={cx("absolute h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[3px]")} />
      </button>

      <nav
        id="mobile-menu"
        aria-label={label}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-(--header-h) z-40 bg-bg px-(--gutter) py-8"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            aria-current={isActive(pathname, item.href) ? "page" : undefined}
            className="block py-2 text-[28px] font-semibold tracking-tight"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
