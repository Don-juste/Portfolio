import Image from "next/image";
import { ExternalLink } from "lucide-react";

import { LIBELLE_STATUT, type ProjetApp, type ProjetSite, type Statut } from "@/lib/projets";

function Etiquette({ statut }: { statut: Statut }) {
  const couleurs = statut === "reel" ? "bg-orange-pale text-[#9a3b00]" : "bg-[#ece7df] text-[#4a4136]";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-[5px] text-[13px] font-bold ${couleurs}`}>
      {LIBELLE_STATUT[statut]}
    </span>
  );
}

// Image, étiquette, nom, description (3 lignes max), outils, lien collé en bas : même ordre pour toutes les cartes.
function Contenu({ projet }: { projet: ProjetSite | ProjetApp }) {
  return (
    <div className="flex flex-1 flex-col gap-2.5 px-1.5 pb-1">
      <div>
        <Etiquette statut={projet.statut} />
      </div>
      <h4 className="m-0 font-titre text-[21px] leading-[1.2] font-bold">{projet.nom}</h4>
      <p className="description-courte m-0 text-[15px] leading-[1.55] text-gris">{projet.description}</p>
      <ul className="flex flex-wrap gap-1.5" aria-label="Outils utilisés">
        {projet.outils.map((o) => (
          <li key={o} className="rounded-full border border-bordure px-2.5 py-1 text-xs font-semibold text-gris">
            {o}
          </li>
        ))}
      </ul>
      {projet.lien && (
        <a
          href={projet.lien}
          target="_blank"
          rel="noopener"
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-bold text-nuit"
        >
          Voir le site <ExternalLink size={18} aria-hidden="true" />
          <span className="sr-only">{projet.nom} (nouvel onglet)</span>
        </a>
      )}
    </div>
  );
}

const STYLE_CARTE =
  "flex h-full flex-col gap-4 rounded-[22px] border border-bordure bg-white p-4 shadow-[0_10px_30px_rgba(14,30,63,0.06)]";

export function CarteSite({ projet }: { projet: ProjetSite }) {
  return (
    <article className={STYLE_CARTE}>
      {/* Petit cadre de navigateur : 3 points de couleur et l'adresse du site. */}
      <div className="overflow-hidden rounded-[14px] border border-bordure bg-white">
        <div className="flex h-[34px] items-center gap-1.5 border-b border-bordure bg-[#f1ece4] px-3" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#e5a89a]" />
          <span className="size-2.5 rounded-full bg-[#e9cc8e]" />
          <span className="size-2.5 rounded-full bg-[#a9cfa3]" />
          <span className="ml-2.5 flex h-5 flex-1 items-center overflow-hidden rounded-md bg-white px-2 text-[11px] whitespace-nowrap text-gris">
            {projet.adresse}
          </span>
        </div>
        <Image
          src={projet.image}
          alt={`Page d’accueil du site ${projet.adresse}`}
          sizes="(min-width: 900px) 350px, 270px"
          className="block aspect-[1200/505] h-auto w-full object-cover object-top"
        />
      </div>
      <Contenu projet={projet} />
    </article>
  );
}

export function CarteApp({ projet }: { projet: ProjetApp }) {
  return (
    <article className={STYLE_CARTE}>
      {/* Deux écrans dans des cadres de téléphone, le second décalé vers le bas. */}
      <div className="flex justify-center gap-3 rounded-2xl bg-[#f3eee6] px-3 pt-[22px] pb-7">
        {projet.ecrans.map((ecran, i) => (
          <div
            key={i}
            className={`aspect-[9/19] w-[44%] overflow-hidden rounded-[26px] border-[6px] border-nuit bg-nuit shadow-[0_12px_28px_rgba(14,30,63,0.18)] ${i === 1 ? "translate-y-[18px]" : ""}`}
          >
            <Image
              src={ecran}
              alt={i === 0 ? `Écran d’accueil de l’application ${projet.nom}` : `Second écran de l’application ${projet.nom}`}
              sizes="140px"
              className="block size-full rounded-[20px] object-cover object-top"
            />
          </div>
        ))}
      </div>
      <Contenu projet={projet} />
    </article>
  );
}
