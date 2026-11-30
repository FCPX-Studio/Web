"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { isActive, type NavItem } from "./nav";

export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <div className="hidden gap-8 text-[13px] sm:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(pathname, item.href) ? "page" : undefined}
          className="opacity-80 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
