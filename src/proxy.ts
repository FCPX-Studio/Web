import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Redirige "/" et les URLs sans préfixe vers /fr ou /en (Accept-Language).
export default createMiddleware(routing);

export const config = {
  // Exclut l'API, les images de partage (/og/…), les fichiers internes de Next et les fichiers statiques.
  matcher: "/((?!api|og/|_next|_vercel|.*\\..*).*)",
};
