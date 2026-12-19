import type { StaticImageData } from "next/image";

import imgSujetbox from "@/images/projets/site-sujetbox.webp";
import imgPrestige from "@/images/projets/site-prestige.webp";
import imgAkoba from "@/images/projets/site-akoba.webp";
import imgMami from "@/images/projets/site-mami.webp";
import imgEnergeoSite from "@/images/projets/site-energeo-site.webp";
import imgEnergeo1 from "@/images/projets/app-energeo-1.webp";
import imgEnergeo2 from "@/images/projets/app-energeo-2.webp";
import imgProxi1 from "@/images/projets/app-proxi-1.webp";
import imgProxi2 from "@/images/projets/app-proxi-2.webp";
import imgWovi1 from "@/images/projets/app-wovi-1.webp";
import imgWovi2 from "@/images/projets/app-wovi-2.webp";

// « reel » : projet réel, bientôt en ligne. « concept » : projet de démonstration.
export type Statut = "reel" | "concept";

type Commun = {
  nom: string;
  statut: Statut;
  description: string;
  outils: string[];
  lien: string | null;
};

export type ProjetSite = Commun & { image: StaticImageData; adresse: string };
export type ProjetApp = Commun & { ecrans: [StaticImageData, StaticImageData] };

export const SITES: ProjetSite[] = [
  {
    nom: "SujetBox",
    statut: "concept",
    description:
      "Les anciens sujets d’examen de l’ENEAM, classés par filière, matière, semestre et année, à consulter en ligne.",
    outils: ["Next.js", "TypeScript", "FastAPI"],
    lien: "https://sujetbox-etudiant-v2.netlify.app",
    adresse: "sujetbox-etudiant-v2.netlify.app",
    image: imgSujetbox,
  },
  {
    nom: "Le Prestige",
    statut: "concept",
    description: "Salon de coiffure pour hommes à Porto-Novo : réservation d’un rendez-vous en une minute.",
    outils: ["React", "TypeScript", "daisyUI", "Lucide", "FastAPI"],
    lien: "https://baber-hop.netlify.app",
    adresse: "baber-hop.netlify.app",
    image: imgPrestige,
  },
  {
    nom: "AKOBA",
    statut: "concept",
    description: "Espace de coworking à Cotonou : bureaux privés, postes partagés et salle de réunion.",
    outils: ["HTML", "CSS", "JavaScript"],
    lien: "https://akoba-coworking.netlify.app",
    adresse: "akoba-coworking.netlify.app",
    image: imgAkoba,
  },
  {
    nom: "Mami Saveurs",
    statut: "concept",
    description: "Plats béninois livrés à Porto-Novo : un menu de 12 plats et la commande par rappel.",
    outils: ["HTML", "CSS", "JavaScript"],
    lien: "https://mami-saveur.netlify.app",
    adresse: "mami-saveur.netlify.app",
    image: imgMami,
  },
  {
    nom: "ENERGEO — site",
    statut: "reel",
    description: "Le site de l’application ENERGEO : présentation, abonnement et liens de téléchargement.",
    outils: ["Next.js", "TypeScript"],
    lien: "https://energeo-web.vercel.app",
    adresse: "energeo-web.vercel.app",
    image: imgEnergeoSite,
  },
];

export const APPS: ProjetApp[] = [
  {
    nom: "ENERGEO",
    statut: "reel",
    description:
      "Trouver une station-service qui a de l’essence, du gasoil ou du gaz, même en pénurie. Le stock est mis à jour par les stations.",
    outils: ["Flutter", "FastAPI"],
    lien: "https://energeo-web.vercel.app",
    ecrans: [imgEnergeo1, imgEnergeo2],
  },
  {
    nom: "PROXI",
    statut: "reel",
    description:
      "Repérer les pharmacies, restaurants et autres services autour de soi, dans un rayon de 1 à 20 km.",
    outils: ["Flutter", "FastAPI"],
    lien: null,
    ecrans: [imgProxi1, imgProxi2],
  },
  {
    nom: "WOVI",
    statut: "concept",
    description: "Portefeuille numérique au Bénin : dépôt, retrait, transfert et solde, protégés par un code PIN.",
    outils: ["Flutter", "FastAPI"],
    lien: null,
    ecrans: [imgWovi1, imgWovi2],
  },
];

export const LIBELLE_STATUT: Record<Statut, string> = {
  reel: "Projet réel · bientôt en ligne",
  concept: "Projet concept",
};
