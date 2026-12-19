import MenuMobile from "@/composants/MenuMobile";
import { CONTACT, LIENS_MENU } from "@/lib/site";

export default function Entete() {
  return (
    <header className="barre">
      <div className="conteneur">
        <div className="verre flex h-16 items-center gap-6 pr-2 pl-6">
          <a
            href="#"
            className="relative font-titre text-[22px] font-extrabold tracking-[-0.02em] text-nuit no-underline"
          >
            Don-juste<span className="text-orange">.</span>
          </a>
          <div className="flex-1" />

          <nav aria-label="Menu principal" className="relative hidden min-[900px]:block">
            <ul className="flex items-center gap-7">
              {LIENS_MENU.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="lien-nav">
                    {l.texte}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener"
            className="bouton bouton-plein relative hidden min-[900px]:inline-flex"
          >
            Me confier un projet
          </a>

          <MenuMobile />
        </div>
      </div>
    </header>
  );
}
