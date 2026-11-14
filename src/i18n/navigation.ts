import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Liens et redirections localisés : utiliser ceux-ci à la place de next/link.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
