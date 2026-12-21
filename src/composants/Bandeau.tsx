import type { ReactNode } from "react";

type Props = {
  cartes: { cle: string; contenu: ReactNode }[];
  sens: "gauche" | "droite";
  etroit?: boolean; // cartes d'applications : un peu plus étroites sur ordinateur
  repetitions?: number; // peu de cartes : on les répète pour remplir l'écran
  libelle: string;
};

// Bandeau qui défile sans fin : la série de cartes est posée deux fois à la suite,
// et l'animation va de 0 à -50 % — on retombe exactement sur le début, sans saut.
// Seule la première copie est lue : les autres portent aria-hidden et inert,
// pour que lecteurs d'écran et touche Tab ne voient chaque projet qu'une fois.
export default function Bandeau({ cartes, sens, etroit, repetitions = 1, libelle }: Props) {
  const classes = ["bandeau", sens === "droite" ? "bandeau-droite" : "", etroit ? "bandeau-apps" : ""].join(" ");
  const copies = Array.from({ length: repetitions * 2 }, (_, i) => i);

  return (
    <div className={classes} role="region" aria-label={libelle} tabIndex={0} data-apparition>
      <div className="bandeau-piste">
        {copies.map((n) => (
          <ul key={n} className="flex" aria-hidden={n > 0 ? true : undefined} inert={n > 0}>
            {cartes.map((c) => (
              <li key={c.cle} className="bandeau-carte">
                {c.contenu}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
