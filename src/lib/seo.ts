import { APPS, SITES } from "@/lib/projets";
import { CONTACT, DESCRIPTION, NOM_COMPLET, RESEAUX, urlAbsolue } from "@/lib/site";

// Données structurées (JSON-LD) : elles disent à Google et aux IA qui est Don-juste,
// ce qu'il sait faire et ce qu'il a réalisé, dans un format qu'ils lisent sans deviner.
export function jsonLdPersonne() {
  const urlAccueil = urlAbsolue("/");
  const projets = [...SITES, ...APPS].map((p) => ({
    "@type": "CreativeWork",
    name: p.nom,
    description: p.description,
    ...(p.lien ? { url: p.lien } : {}),
    keywords: p.outils.join(", "),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${urlAccueil}#personne`,
        name: NOM_COMPLET,
        jobTitle: "Développeur web et mobile",
        description: DESCRIPTION,
        url: urlAccueil,
        image: urlAbsolue("/opengraph-image.png"),
        email: `mailto:${CONTACT.email}`,
        telephone: CONTACT.telephoneSchema,
        address: { "@type": "PostalAddress", addressCountry: "BJ" },
        nationality: { "@type": "Country", name: "Bénin" },
        sameAs: RESEAUX.map((r) => r.lien),
        knowsAbout: [
          "Développement web",
          "Applications mobiles",
          "Flutter",
          "Next.js",
          "React",
          "TypeScript",
          "JavaScript",
          "HTML",
          "CSS",
          "FastAPI",
          "Python",
          "Référencement naturel (SEO)",
          "Visibilité sur les IA (GEO)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${urlAccueil}#site`,
        url: urlAccueil,
        name: NOM_COMPLET,
        inLanguage: "fr",
        author: { "@id": `${urlAccueil}#personne` },
      },
      {
        "@type": "ItemList",
        name: "Projets de Don-juste HOUANLOKONON",
        itemListElement: projets.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
      },
    ],
  };
}

// « < » échappé : un texte ne peut pas fermer la balise <script> par erreur.
export function enJsonSur(donnees: unknown): string {
  return JSON.stringify(donnees).replace(/</g, "\\u003c");
}
