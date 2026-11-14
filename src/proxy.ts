import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Redirige "/" et les URLs sans préfixe vers /fr ou /en (Accept-Language).
export default createMiddleware(routing);

export const config = {
  // Exclut l'API, les fichiers internes de Next et les fichiers statiques.
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
