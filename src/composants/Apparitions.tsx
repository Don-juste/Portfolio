"use client";

import { useEffect } from "react";

// Apparition au défilement : les éléments marqués data-apparition glissent et apparaissent
// quand ils entrent dans l'écran, une seule fois.
// - Sans JavaScript, ou pour Google, tout reste visible : le masquage n'est ajouté que par ce script.
// - Ce qui est déjà à l'écran au chargement n'est jamais masqué (pas de clignotement).
// - Réglage « réduire les animations » du téléphone : rien ne bouge, tout est visible.
export default function Apparitions() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-apparition]"));
    const aMasquer = elements.filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    if (aMasquer.length === 0) return;

    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const entree of entrees) {
          if (!entree.isIntersecting) continue;
          entree.target.classList.add("apparu");
          observateur.unobserve(entree.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    for (const el of aMasquer) {
      el.classList.add("a-apparaitre");
      observateur.observe(el);
    }
    return () => observateur.disconnect();
  }, []);

  return null;
}
