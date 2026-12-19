import { ANNEE, CONTACT, METIER, NOM_COMPLET, RESEAUX } from "@/lib/site";

export default function Pied() {
  return (
    <footer className="bg-nuit pt-14 pb-7 text-white">
      <div className="conteneur">
        <div className="grille-pied">
          <div className="flex flex-col gap-2.5">
            <p className="m-0 font-titre text-2xl font-extrabold">
              Don-juste<span className="text-orange">.</span>
            </p>
            <p className="m-0 text-base text-[#b9c4da]">
              {NOM_COMPLET} · {METIER}
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            <h2 className="m-0 text-[15px] font-bold text-orange">Réseaux</h2>
            <ul className="flex flex-col gap-2.5">
              {RESEAUX.map((r) => (
                <li key={r.nom}>
                  <a href={r.lien} target="_blank" rel="noopener" className="text-base text-white underline">
                    {r.nom}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2.5">
            <h2 className="m-0 text-[15px] font-bold text-orange">Contact</h2>
            <a href={CONTACT.telephoneLien} className="text-base text-white underline">
              {CONTACT.telephoneAffiche}
            </a>
            <a href={CONTACT.emailLien} className="text-base break-all text-white underline">
              {CONTACT.email}
            </a>
          </div>
        </div>
        <p className="mt-10 mb-0 border-t border-[#2d4680] pt-5 text-sm text-[#b9c4da]">
          © {ANNEE} {NOM_COMPLET}
        </p>
      </div>
    </footer>
  );
}
