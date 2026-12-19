// Assistant par mots-clés : tout se passe dans le navigateur, sans IA, sans serveur, sans frais.
// Pour ajouter un sujet : un objet de plus dans SUJETS. L'ordre compte : le premier qui correspond gagne.

export type Reponse = { texte: string; whatsapp: boolean };

type Sujet = Reponse & {
  id: string;
  // Mots écrits « nettoyés » : minuscules, sans accents, apostrophe droite.
  motsCles: string[];
};

export const PREMIER_MESSAGE =
  "Bonjour\u00a0! Vous avez un projet de site ou d’application\u00a0? Parlez-m’en, ou posez vos questions sur le travail de Don-juste.";

const TEXTE_REALISATIONS =
  "Côté web\u00a0: SujetBox, Le Prestige, AKOBA, Mami Saveurs et le site ENERGEO.\nCôté mobile\u00a0: ENERGEO, PROXI et WOVI.\nVous les trouvez dans la section «\u00a0Mes projets\u00a0».";

const SUJETS: Sujet[] = [
  {
    // « tes projets », « ses projets » : il parle des réalisations de Don-juste, pas du sien.
    id: "realisations-explicite",
    motsCles: ["tes projets", "ses projets", "vos projets", "tes realisations", "ses realisations", "portfolio"],
    texte: TEXTE_REALISATIONS,
    whatsapp: false,
  },
  {
    // Juste après : le visiteur vient d’abord pour SON projet.
    id: "projet",
    motsCles: [
      "je veux", "je voudrais", "j'aimerais", "j'ai besoin", "besoin d", "mon projet", "un projet", "notre projet",
      "un site pour", "une application pour", "une appli", "creer", "faire un site", "faire une app", "boutique",
      "e-commerce", "devis", "refaire", "refonte", "mon site", "mon entreprise", "ma societe",
    ],
    texte:
      "Avec plaisir\u00a0! Décrivez votre projet à Don-juste sur WhatsApp\u00a0: votre activité, ce dont vous avez besoin et votre délai. Il vous répond et vous fait une proposition.",
    whatsapp: true,
  },
  {
    id: "tarifs",
    motsCles: ["prix", "tarif", "cout", "combien", "budget", "payer", "cher"],
    texte: "Les tarifs dépendent de chaque projet. Écrivez directement à Don-juste sur WhatsApp, il vous répondra.",
    whatsapp: true,
  },
  {
    id: "contact",
    motsCles: ["contact", "joindre", "whatsapp", "mail", "numero", "telephone", "appeler", "ecrire"],
    texte:
      "WhatsApp\u00a0: +229\u00a001\u00a094\u00a061\u00a033\u00a052\nE-mail\u00a0: houanlokonondonjuste@gmail.com\nIl est basé au Bénin et travaille aussi à distance.",
    whatsapp: true,
  },
  {
    id: "seo",
    motsCles: ["seo", "geo", "google", "referencement", "chatgpt", "visib"],
    texte:
      "Le SEO rend votre site visible sur Google. Le GEO l’aide à être cité par les IA comme ChatGPT. Don-juste intègre les deux dans ses sites.",
    whatsapp: false,
  },
  {
    id: "realisations",
    motsCles: [
      "projets", "realisation", "exemple", "travaux", "energeo", "proxi", "wovi", "sujetbox", "akoba", "prestige", "mami",
    ],
    texte: TEXTE_REALISATIONS,
    whatsapp: false,
  },
  {
    id: "outils",
    motsCles: [
      "outil", "techno", "langage", "flutter", "react", "next", "python", "fastapi", "javascript", "typescript",
      "html", "css", "stack",
    ],
    texte: "Mobile\u00a0: Flutter.\nWeb\u00a0: Next.js, React, TypeScript, JavaScript, HTML et CSS.\nBackend\u00a0: FastAPI (Python).",
    whatsapp: false,
  },
  {
    id: "services",
    motsCles: ["service", "propose", "faire", "fais", "site", "application", "appli", " app ", "mobile", "web"],
    texte:
      "Don-juste crée des sites web et des applications mobiles (Android et iPhone) sur mesure. Il travaille aussi le référencement\u00a0: SEO pour Google, et GEO pour apparaître dans les réponses de ChatGPT et des autres IA.",
    whatsapp: false,
  },
  {
    id: "lieu",
    motsCles: [" ou ", "ville", "habite", "base", "benin", "pays", "distance"],
    texte: "Don-juste est basé au Bénin. Il travaille avec des clients partout, à distance.",
    whatsapp: false,
  },
  {
    id: "salut",
    motsCles: ["bonjour", "salut", "bonsoir", "hello", "coucou"],
    texte: "Bonjour\u00a0! Vous avez un projet, ou une question sur le travail de Don-juste\u00a0?",
    whatsapp: false,
  },
];

const INCONNU: Reponse = {
  texte: "Je n’ai pas cette information. Le mieux est de demander directement à Don-juste sur WhatsApp.",
  whatsapp: true,
};

// « Combien ça COÛTE ? » → « combien ca coute ? » : une seule forme à comparer.
// Les espaces autour permettent de chercher un mot entier (« ou », « app »).
function nettoyer(texte: string): string {
  const propre = texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’`]/g, "'")
    .replace(/[?!.,;:]/g, " ");
  return ` ${propre} `;
}

export function repondre(question: string): Reponse {
  const q = nettoyer(question);
  const trouve = SUJETS.find((s) => s.motsCles.some((mot) => q.includes(mot)));
  return trouve ?? INCONNU;
}

// Les 5 suggestions : chacune envoie sa question par le même chemin qu'une question tapée.
export const SUGGESTIONS = [
  { libelle: "J’ai un projet", question: "J’ai un projet" },
  { libelle: "Ses services", question: "Quels services proposes-tu ?" },
  { libelle: "Ses projets", question: "Montre-moi ses projets" },
  { libelle: "Tarifs", question: "Quels sont ses tarifs ?" },
  { libelle: "Le contacter", question: "Comment le contacter ?" },
] as const;
