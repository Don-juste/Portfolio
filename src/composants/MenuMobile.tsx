"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CONTACT, LIENS_MENU } from "@/lib/site";

// Menu du téléphone : un bouton rond qui ouvre un panneau avec les 4 liens et WhatsApp.
export default function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);

  // Touche Échap : le panneau se ferme.
  useEffect(() => {
    if (!ouvert) return;
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, [ouvert]);

  return (
    <div className="min-[900px]:hidden">
      <button
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-controls="menu-telephone"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        className="relative flex size-[46px] cursor-pointer items-center justify-center rounded-full bg-nuit text-white"
      >
        {ouvert ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>

      {/* Un flou dans un élément déjà flouté ne marche pas : le panneau est blanc, lisible sur tout. */}
      {ouvert && (
        <nav
          id="menu-telephone"
          aria-label="Menu principal"
          className="absolute top-[calc(100%+10px)] right-0 left-0 rounded-[28px] border border-bordure bg-white p-3 shadow-[0_18px_40px_rgba(14,30,63,0.18)]"
        >
          <ul className="flex flex-col">
            {LIENS_MENU.map((l) => (
              <li key={l.href} className="border-b border-bordure last:border-0">
                <a
                  href={l.href}
                  onClick={() => setOuvert(false)}
                  className="flex min-h-[52px] items-center px-4 text-[17px] font-semibold text-nuit no-underline"
                >
                  {l.texte}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener"
            onClick={() => setOuvert(false)}
            className="bouton bouton-plein mt-3 w-full"
          >
            <MessageCircle size={20} aria-hidden="true" />
            Me confier un projet
          </a>
        </nav>
      )}
    </div>
  );
}
