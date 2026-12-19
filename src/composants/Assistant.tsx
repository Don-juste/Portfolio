"use client";

import { ArrowRight, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { PREMIER_MESSAGE, SUGGESTIONS, repondre } from "@/lib/assistant";
import { CONTACT } from "@/lib/site";

type Message = { auteur: "assistant" | "visiteur"; texte: string };

// Assistant par mots-clés : la réponse est choisie dans le navigateur (src/lib/assistant.ts).
export default function Assistant() {
  const [ouvert, setOuvert] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ auteur: "assistant", texte: PREMIER_MESSAGE }]);
  const [whatsapp, setWhatsapp] = useState(false);
  const [saisie, setSaisie] = useState("");
  const zoneMessages = useRef<HTMLDivElement>(null);
  const champ = useRef<HTMLInputElement>(null);

  // Nouveau message : la zone défile jusqu'en bas.
  useEffect(() => {
    const zone = zoneMessages.current;
    if (zone) zone.scrollTop = zone.scrollHeight;
  }, [messages, whatsapp]);

  // Ouverture : le curseur va dans le champ. Échap : la fenêtre se ferme.
  useEffect(() => {
    if (!ouvert) return;
    champ.current?.focus();
    const surTouche = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOuvert(false);
    };
    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, [ouvert]);

  function demander(question: string) {
    const q = question.trim().slice(0, 300);
    if (!q) return;
    const r = repondre(q);
    setMessages((m) => [...m, { auteur: "visiteur", texte: q }, { auteur: "assistant", texte: r.texte }]);
    setWhatsapp(r.whatsapp);
    setSaisie("");
  }

  return (
    <>
      {ouvert && (
        <div className="assistant-fenetre" role="dialog" aria-label="Assistant de Don-juste" id="assistant">
          <div className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_rgba(14,30,63,0.28)]">
            <div className="flex items-center gap-3 bg-nuit px-4 py-3.5 text-white">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange font-titre text-base font-extrabold text-nuit"
                aria-hidden="true"
              >
                DJ
              </span>
              <div className="min-w-0 flex-1">
                <p className="m-0 text-base font-bold">Assistant de Don-juste</p>
                <p className="m-0 text-[13px] text-[#b9c4da]">Répond sur son travail, ses projets et ses contacts</p>
              </div>
              <button
                type="button"
                onClick={() => setOuvert(false)}
                aria-label="Fermer l’assistant"
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-nuit-clair text-white"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              ref={zoneMessages}
              className="flex h-[330px] flex-col gap-2.5 overflow-y-auto bg-creme p-4"
              aria-live="polite"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.auteur === "visiteur" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`m-0 max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-[1.45] whitespace-pre-line ${
                      m.auteur === "visiteur" ? "bg-nuit text-white" : "bg-white text-nuit"
                    }`}
                  >
                    {m.texte}
                  </p>
                </div>
              ))}
              {whatsapp && (
                <div>
                  <a
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-whatsapp px-4 text-sm font-bold text-white no-underline hover:text-white"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    Écrire sur WhatsApp
                  </a>
                </div>
              )}
            </div>

            <div className="defile-sans-barre flex gap-2 overflow-x-auto px-3 pt-2.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s.libelle}
                  type="button"
                  onClick={() => demander(s.question)}
                  className="min-h-9 shrink-0 cursor-pointer rounded-full border-[1.5px] border-bordure bg-white px-3.5 text-sm font-semibold whitespace-nowrap text-nuit"
                >
                  {s.libelle}
                </button>
              ))}
            </div>

            <form
              className="flex gap-2 px-3 pt-2.5 pb-3"
              onSubmit={(e) => {
                e.preventDefault();
                demander(saisie);
              }}
            >
              <input
                ref={champ}
                type="text"
                value={saisie}
                onChange={(e) => setSaisie(e.target.value)}
                maxLength={300}
                placeholder="Posez votre question…"
                aria-label="Votre question"
                className="min-h-11 min-w-0 flex-1 rounded-full border-[1.5px] border-bordure bg-white px-3.5 text-[15px] text-nuit"
              />
              <button
                type="submit"
                aria-label="Envoyer la question"
                className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange text-nuit"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-label="Poser une question à l’assistant de Don-juste"
        className="assistant-bulle inline-flex min-h-[60px] min-w-[60px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-orange px-[18px] text-base font-bold text-nuit shadow-[0_12px_30px_rgba(14,30,63,0.3)]"
      >
        <MessageCircle size={24} aria-hidden="true" />
        <span className="assistant-bulle-texte">Une question ?</span>
      </button>
    </>
  );
}
