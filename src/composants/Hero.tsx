import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { CSSProperties } from "react";

import { LogoOutil, type NomOutil } from "@/composants/LogosOutils";
import { CONTACT } from "@/lib/site";
import photo from "@/images/photo-don-juste.webp";

// 8 logos espacés de 45°, dans cet ordre, autour de la tête.
const OUTILS_ORBITE: NomOutil[] = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Flutter", "FastAPI"];

const CHIFFRES = [
  { valeur: "3", libelle: "applications mobiles" },
  { valeur: "5", libelle: "sites web" },
  { valeur: "SEO + GEO", libelle: "visibilité Google et IA" },
];

export default function Hero() {
  return (
    <section className="section section-hero overflow-hidden !pb-0">
      <div className="conteneur">
        <div className="grille-hero">
          <div className="hero-texte flex flex-col gap-[22px] pb-6">
            <h1 className="titre-1">
              Développeur
              <br />
              <span className="text-orange">web &amp; mobile.</span>
            </h1>
            <p className="m-0 max-w-[520px] text-[19px] leading-[1.6]">
              Je conçois des sites et des applications sur mesure qui rendent votre entreprise visible, sur Google
              comme sur ChatGPT.
            </p>
            {/* Téléphone : deux boutons pleine largeur, l’un sous l’autre. Ordinateur : côte à côte. */}
            <div className="mt-1.5 flex flex-col gap-3 min-[900px]:flex-row min-[900px]:flex-wrap">
              <a href="#projets" className="bouton bouton-plein w-full min-[900px]:w-auto">
                <ArrowRight size={20} aria-hidden="true" />
                Voir mes projets
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="bouton bouton-contour w-full min-[900px]:w-auto">
                <MessageCircle size={20} aria-hidden="true" />
                Me contacter sur WhatsApp
              </a>
            </div>
            <dl className="mt-2.5 flex flex-wrap gap-7">
              {CHIFFRES.map((c) => (
                <div key={c.libelle} className="flex flex-col-reverse">
                  <dt className="text-sm font-semibold text-gris">{c.libelle}</dt>
                  <dd className="m-0 font-titre text-[30px] font-extrabold">{c.valeur}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex items-end justify-center">
            <div className="photo">
              <ul className="orbite" aria-label="Outils maîtrisés">
                <li className="orbite-tour">
                  <ul>
                    {OUTILS_ORBITE.map((nom, i) => (
                      <li key={nom} className="orbite-logo" style={{ "--angle": `${i * 45}deg` } as CSSProperties}>
                        <span className="pastille" tabIndex={0} role="img" aria-label={nom}>
                          <LogoOutil nom={nom} />
                          <span className="bulle-nom" aria-hidden="true">
                            {nom}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
              {/* Au-dessus des logos (z-index 1), mais transparente au survol : les logos restent cliquables. */}
              <Image
                src={photo}
                alt="Don-juste HOUANLOKONON"
                priority
                sizes="(min-width: 900px) 420px, 78vw"
                className="pointer-events-none relative z-[1] block h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
