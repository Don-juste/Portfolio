// Tout ce qui décrit Don-juste, à un seul endroit : une valeur à changer = une ligne à changer.

export const NOM_COURT = "Don-juste";
export const NOM_COMPLET = "Don-juste HOUANLOKONON";
export const METIER = "Développeur web & mobile";

export const TITRE_PAGE = "Don-juste HOUANLOKONON — Développeur web et mobile au Bénin";
export const DESCRIPTION =
  "Sites web et applications mobiles sur mesure, référencement Google (SEO) et visibilité sur les IA (GEO). Basé au Bénin, je travaille aussi à distance.";

// Année du build, pour le « © » du pied de page.
export const ANNEE = new Date().getFullYear();

// Message déjà écrit quand on ouvre WhatsApp : le visiteur n'a plus qu'à compléter.
const MESSAGE_WHATSAPP = "Bonjour Don-juste, j’ai un projet de site / d’application…";

export const CONTACT = {
  email: "houanlokonondonjuste@gmail.com",
  emailLien: "mailto:houanlokonondonjuste@gmail.com",
  telephoneAffiche: "+229\u00a001\u00a094\u00a061\u00a033\u00a052", // espaces insécables : le numéro ne se coupe pas
  telephoneLien: "tel:+2290194613352",
  telephoneSchema: "+229 01 94 61 33 52",
  whatsapp: `https://wa.me/2290194613352?text=${encodeURIComponent(MESSAGE_WHATSAPP)}`,
  lieu: "Bénin · travail à distance",
  github: "https://github.com/Don-juste",
  githubAffiche: "github.com/Don-juste",
} as const;

export const RESEAUX = [
  { nom: "LinkedIn", lien: "https://www.linkedin.com/in/don-juste-houanlokonon-8270033b6" },
  { nom: "GitHub", lien: "https://github.com/Don-juste" },
  { nom: "Facebook", lien: "https://www.facebook.com/share/1Y9ZJZGEAK/?mibextid=wwXIfr" },
] as const;

export const LIENS_MENU = [
  { href: "#apropos", texte: "À propos" },
  { href: "#services", texte: "Services" },
  { href: "#projets", texte: "Projets" },
  { href: "#contact", texte: "Contact" },
] as const;

// Adresse publique du site, lue au build (variable SITE_URL sur Vercel).
// Pas un secret : elle sert aux liens absolus (partage, sitemap, Google, llms.txt).
export function urlSite(): URL {
  const brute = process.env.SITE_URL;
  if (!brute) throw new Error("SITE_URL manque : ajoute-la dans .env.local (local) ou dans Vercel (production).");
  if (brute.endsWith("/")) throw new Error("SITE_URL ne doit pas finir par « / ».");
  return new URL(brute);
}

export function urlAbsolue(chemin: string): string {
  return new URL(chemin, urlSite()).toString();
}
