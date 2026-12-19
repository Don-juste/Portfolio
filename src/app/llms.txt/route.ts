import { APPS, SITES } from "@/lib/projets";
import { CONTACT, DESCRIPTION, NOM_COMPLET, RESEAUX, urlAbsolue } from "@/lib/site";

// /llms.txt : un résumé en texte simple, pensé pour les IA (ChatGPT, Claude, Perplexity…).
// Généré au build à partir des mêmes données que la page : il reste toujours à jour.
export const dynamic = "force-static";

export function GET() {
  const ligne = (p: { nom: string; description: string; outils: string[]; lien: string | null }) =>
    `- ${p.nom} : ${p.description} Outils : ${p.outils.join(", ")}.${p.lien ? ` ${p.lien}` : ""}`;

  const texte = `# ${NOM_COMPLET}

> ${DESCRIPTION}

Développeur web et mobile basé au Bénin. Il crée des sites web et des applications mobiles (Android et iPhone) sur mesure, et travaille leur visibilité sur Google (SEO) et dans les réponses des IA (GEO).

## Outils
- Mobile : Flutter
- Web : Next.js, React, TypeScript, JavaScript, HTML, CSS
- Backend : FastAPI (Python)

## Sites web
${SITES.map(ligne).join("\n")}

## Applications mobiles
${APPS.map(ligne).join("\n")}

## Contact
- WhatsApp : ${CONTACT.telephoneSchema}
- E-mail : ${CONTACT.email}
- Lieu : Bénin, travail à distance
${RESEAUX.map((r) => `- ${r.nom} : ${r.lien}`).join("\n")}

## Site
- ${urlAbsolue("/")}
`;

  return new Response(texte, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
