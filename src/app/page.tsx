import type { CSSProperties, ReactNode } from "react";
import {
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Server,
  Smartphone,
  Sparkles,
  Code2,
  type LucideIcon,
} from "lucide-react";

import Apparitions from "@/composants/Apparitions";
import Assistant from "@/composants/Assistant";
import Bandeau from "@/composants/Bandeau";
import { CarteApp, CarteSite } from "@/composants/CartesProjets";
import Entete from "@/composants/Entete";
import Hero from "@/composants/Hero";
import { LogoOutil, type NomOutil } from "@/composants/LogosOutils";
import Pied from "@/composants/Pied";
import { APPS, SITES } from "@/lib/projets";
import { enJsonSur, jsonLdPersonne } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

const SERVICES: { Icone: LucideIcon; titre: string; texte: string }[] = [
  {
    Icone: Globe,
    titre: "Sites web sur mesure",
    texte: "Sites vitrines, réservation, commande : rapides, adaptés au téléphone, faciles à mettre à jour.",
  },
  {
    Icone: Smartphone,
    titre: "Applications mobiles",
    texte: "Applications Android et iPhone avec Flutter, du développement jusqu’à la publication sur les stores.",
  },
  {
    Icone: Search,
    titre: "Référencement Google (SEO)",
    texte: "Pour que vos clients vous trouvent quand ils cherchent ce que vous proposez.",
  },
  {
    Icone: Sparkles,
    titre: "Visibilité sur les IA (GEO)",
    texte: "Pour que ChatGPT et les autres assistants citent votre entreprise dans leurs réponses.",
  },
];

type Outil = { nom: string; detail?: string; logo?: NomOutil; Icone?: LucideIcon };

const COMPETENCES: { Icone: LucideIcon; titre: string; outils: Outil[] }[] = [
  { Icone: Smartphone, titre: "Mobile", outils: [{ nom: "Flutter", detail: "Applications Android et iPhone", logo: "Flutter" }] },
  {
    Icone: Globe,
    titre: "Web",
    outils: [
      { nom: "Next.js", logo: "Next.js" },
      { nom: "React", logo: "React" },
      { nom: "TypeScript", logo: "TypeScript" },
      { nom: "JavaScript", logo: "JavaScript" },
      { nom: "HTML", logo: "HTML" },
      { nom: "CSS", logo: "CSS" },
    ],
  },
  { Icone: Server, titre: "Backend", outils: [{ nom: "FastAPI", detail: "Python, API et serveur", logo: "FastAPI" }] },
  {
    Icone: Search,
    titre: "Visibilité",
    outils: [
      { nom: "SEO", detail: "Référencement Google", Icone: Search },
      { nom: "GEO", detail: "Visibilité sur les IA", Icone: Sparkles },
    ],
  },
];

const ETAPES = [
  {
    titre: "On échange",
    texte: "Vous m’expliquez votre projet sur WhatsApp ou par e-mail : votre activité, vos clients, ce dont vous avez besoin.",
  },
  {
    titre: "Je vous fais une proposition",
    texte: "Je vous envoie ce que je propose de faire, le délai et le prix, avant de commencer.",
  },
  {
    titre: "Je développe",
    texte: "Je construis votre site ou votre application et je vous montre l’avancement à chaque étape.",
  },
  {
    titre: "Mise en ligne",
    texte: "Je publie le site ou l’application sur les stores, puis je travaille sa visibilité sur Google et les IA.",
  },
];

// Dans une grille, chaque carte apparaît 90 ms après la précédente.
function delai(i: number): CSSProperties {
  return { "--delai": `${i * 90}ms` } as CSSProperties;
}

function EnTeteSection({ surTitre, titre, id }: { surTitre: string; titre: ReactNode; id: string }) {
  return (
    <div className="flex flex-col gap-3" data-apparition>
      <p className="sur-titre m-0">{surTitre}</p>
      <h2 id={id} className="titre-2">
        {titre}
      </h2>
    </div>
  );
}

function PastilleRonde({ Icone, taille = 36 }: { Icone: LucideIcon; taille?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-nuit text-white"
      style={{ width: taille, height: taille }}
      aria-hidden="true"
    >
      <Icone size={taille / 2} />
    </span>
  );
}

export default function Accueil() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: enJsonSur(jsonLdPersonne()) }} />
      <Entete />

      <main>
        <Hero />

        <section id="apropos" className="section" aria-labelledby="titre-apropos">
          {/* Titre au-dessus, puis les deux paragraphes côte à côte : pas de vide à côté du titre. */}
          <div className="conteneur flex flex-col gap-8">
            <EnTeteSection
              surTitre="À propos"
              id="titre-apropos"
              titre={
                <>
                  Je suis <span className="whitespace-nowrap">Don-juste.</span>
                </>
              }
            />
            <div className="grille-2 items-start" data-apparition>
              <p className="m-0 text-xl leading-[1.6]">
                Développeur web et mobile basé au Bénin, j’aide les entreprises à bâtir leur présence en ligne grâce
                à des sites et des applications modernes, conçus sur mesure. Je travaille avec des clients partout, à
                distance.
              </p>
              <p className="m-0 text-lg leading-[1.6] text-gris">
                Je m’occupe aussi de leur visibilité : sur Google (SEO) et dans les réponses des intelligences
                artificielles comme ChatGPT (GEO).
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="section !pt-0" aria-labelledby="titre-services">
          <div className="conteneur flex flex-col gap-8">
            <EnTeteSection surTitre="Services" id="titre-services" titre="Ce que je fais pour vous" />
            <ul className="grille-4">
              {SERVICES.map(({ Icone, titre, texte }, i) => (
                <li key={titre} className="carte flex flex-col gap-3.5 p-[26px]" data-apparition style={delai(i)}>
                  <span
                    className="flex size-[52px] items-center justify-center rounded-2xl bg-orange-pale text-orange-fonce"
                    aria-hidden="true"
                  >
                    <Icone size={26} />
                  </span>
                  <h3 className="m-0 font-titre text-xl font-bold">{titre}</h3>
                  <p className="m-0 text-base leading-[1.6] text-gris">{texte}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="competences" className="section !pt-0" aria-labelledby="titre-competences">
          <div className="conteneur flex flex-col gap-8">
            <EnTeteSection surTitre="Compétences" id="titre-competences" titre="Mes outils" />
            <div className="grille-2">
              {COMPETENCES.map(({ Icone, titre, outils }, i) => (
                <div key={titre} className="carte flex flex-col gap-4 !rounded-[22px] p-[22px]" data-apparition style={delai(i)}>
                  <h3 className="m-0 flex items-center gap-2.5 font-titre text-xl font-bold">
                    <PastilleRonde Icone={Icone} />
                    {titre}
                  </h3>
                  {/* Grille de 2 colonnes égales : des pastilles alignées, sans trous.
                      Un outil seul, ou avec une description (sur téléphone), prend toute la largeur. */}
                  <ul className="grid grid-cols-2 gap-2.5">
                    {outils.map((o) => (
                      <li
                        key={o.nom}
                        className={`flex min-w-0 items-center gap-2.5 rounded-[14px] border border-bordure bg-white py-2 pr-3 pl-2 ${outils.length === 1 ? "col-span-2" : o.detail ? "col-span-2 min-[900px]:col-span-1" : ""}`}
                      >
                        <span
                          className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-creme text-orange-fonce min-[900px]:size-[42px] min-[900px]:rounded-xl"
                          aria-hidden="true"
                        >
                          {o.logo ? <LogoOutil nom={o.logo} taille={24} /> : o.Icone && <o.Icone size={20} />}
                        </span>
                        <span className="flex min-w-0 flex-col gap-0.5">
                          <span className="text-[15px] font-bold min-[900px]:text-base">{o.nom}</span>
                          {o.detail && <span className="text-[13px] leading-snug text-gris">{o.detail}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projets"
          className="section flex flex-col gap-[22px] border-y border-bordure bg-beige"
          aria-labelledby="titre-projets"
        >
          <div className="conteneur mb-2 w-full">
            <EnTeteSection surTitre="Projets" id="titre-projets" titre="Mes projets" />
          </div>

          <div className="conteneur flex w-full items-center gap-2.5" data-apparition>
            <PastilleRonde Icone={Globe} taille={40} />
            <h3 className="m-0 font-titre text-[22px] font-bold">
              Sites web <span className="font-semibold text-gris">({SITES.length})</span>
            </h3>
          </div>
          <Bandeau
            libelle="Sites web"
            sens="gauche"
            cartes={SITES.map((p) => ({ cle: p.nom, contenu: <CarteSite projet={p} /> }))}
          />

          <div className="conteneur mt-4 flex w-full items-center gap-2.5" data-apparition>
            <PastilleRonde Icone={Smartphone} taille={40} />
            <h3 className="m-0 font-titre text-[22px] font-bold">
              Applications mobiles <span className="font-semibold text-gris">({APPS.length})</span>
            </h3>
          </div>
          <Bandeau
            libelle="Applications mobiles"
            sens="droite"
            etroit
            repetitions={2}
            cartes={APPS.map((p) => ({ cle: p.nom, contenu: <CarteApp projet={p} /> }))}
          />
        </section>

        <section id="methode" className="section" aria-labelledby="titre-methode">
          <div className="conteneur flex flex-col gap-8">
            <EnTeteSection surTitre="Méthode" id="titre-methode" titre="Comment on travaille ensemble" />
            <ol className="grille-4">
              {ETAPES.map((e, i) => (
                <li key={e.titre} className="carte flex flex-col gap-3 p-6" data-apparition style={delai(i)}>
                  <span className="font-titre text-[34px] leading-none font-extrabold text-orange" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 font-titre text-xl font-bold">{e.titre}</h3>
                  <p className="m-0 text-base leading-[1.6] text-gris">{e.texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section !pt-0" aria-labelledby="titre-contact">
          <div className="conteneur">
            <div className="flex flex-col items-center gap-4 rounded-[28px] bg-orange px-7 py-11 text-center" data-apparition>
              <h2 id="titre-contact" className="titre-2">
                Un projet de site ou d’application ?
              </h2>
              <p className="m-0 text-[19px] leading-[1.6]">Parlons-en sur WhatsApp ou par e-mail.</p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="bouton bouton-plein">
                  <MessageCircle size={20} aria-hidden="true" />
                  Écrire sur WhatsApp
                </a>
                <a href={CONTACT.emailLien} className="bouton bouton-blanc">
                  <Mail size={20} aria-hidden="true" />
                  M’envoyer un e-mail
                </a>
              </div>
              <ul className="mt-3.5 flex flex-col items-center gap-x-7 gap-y-2.5 border-t border-nuit/20 pt-[18px] text-base font-semibold sm:flex-row sm:flex-wrap sm:justify-center">
                <li className="flex items-center gap-2">
                  <Phone size={18} aria-hidden="true" />
                  <a href={CONTACT.telephoneLien} className="whitespace-nowrap text-nuit underline">
                    {CONTACT.telephoneAffiche}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={18} aria-hidden="true" />
                  {/* L'e-mail ne se coupe jamais : la taille s'adapte à l'écran. */}
                  <a href={CONTACT.emailLien} className="text-[clamp(14px,3.8vw,16px)] whitespace-nowrap text-nuit underline">
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={18} aria-hidden="true" />
                  {CONTACT.lieu}
                </li>
                <li className="flex items-center gap-2">
                  <Code2 size={18} aria-hidden="true" />
                  <a href={CONTACT.github} target="_blank" rel="noopener" className="whitespace-nowrap text-nuit underline">
                    {CONTACT.githubAffiche}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Pied />
      <Assistant />
      <Apparitions />
    </>
  );
}
