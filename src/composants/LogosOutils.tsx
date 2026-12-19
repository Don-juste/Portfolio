import type { ReactElement } from "react";

// Logos des outils, dessinés en SVG (pas d'image à charger, nets à toutes les tailles).
// aria-hidden : le nom de l'outil est toujours écrit à côté, ou donné par aria-label.

export type NomOutil = "HTML" | "CSS" | "JavaScript" | "TypeScript" | "React" | "Next.js" | "Flutter" | "FastAPI";

const LOGOS: Record<NomOutil, ReactElement> = {
  HTML: (
    <>
      <path d="M4 2h16l-1.5 17.5L12 22l-6.5-2.5z" fill="#E34F26" />
      <path d="M12 4v16l5-1.6L18.2 4z" fill="#F06529" />
      <path d="M8 7h8.2l-.3 2.3H10.4l.2 2.3h5.2l-.5 5L12 17.6l-3.3-1-.2-2.5h2.2l.1 1 1.2.4 1.3-.4.1-1.7H8.6z" fill="#FFFFFF" />
    </>
  ),
  CSS: (
    <>
      <path d="M4 2h16l-1.5 17.5L12 22l-6.5-2.5z" fill="#1572B6" />
      <path d="M12 4v16l5-1.6L18.2 4z" fill="#33A9DC" />
      <path d="M8 7h8.2l-.3 2.3H10.6l.2 2.2h5.2l-.5 5.1L12 17.6l-3.3-1-.2-2.5h2.2l.1 1 1.2.4 1.3-.4.1-1.7H8.6z" fill="#FFFFFF" />
    </>
  ),
  JavaScript: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
      <text x="19.5" y="19" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="9.5" fill="#1A1A1A">
        JS
      </text>
    </>
  ),
  TypeScript: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
      <text x="19.5" y="19" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="9.5" fill="#FFFFFF">
        TS
      </text>
    </>
  ),
  React: (
    <>
      <g fill="none" stroke="#149ECA" strokeWidth="1.3">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2" fill="#149ECA" />
    </>
  ),
  "Next.js": (
    <>
      <circle cx="12" cy="12" r="10.5" fill="#000000" />
      <path d="M9 7.5v9M9 7.5l7 9.5M15 7.5v5.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </>
  ),
  Flutter: (
    <>
      <path d="M14.3 2 4.6 11.7l3 3L20.3 2z" fill="#54C5F8" />
      <path d="M14.3 11.1 9.1 16.3l3 3 2.2-2.2h6L17.3 14l3-2.9z" fill="#01579B" />
      <path d="M12.1 19.3 14.3 22h6l-3-3z" fill="#29B6F6" />
      <path d="M9.1 16.3l3-3 3 3-3 3z" fill="#29B6F6" />
    </>
  ),
  FastAPI: (
    <>
      <circle cx="12" cy="12" r="10.5" fill="#009688" />
      <path d="M13 4.5 7.5 13.2h4.2L10.6 19.5l6-9.2h-4.3z" fill="#FFFFFF" />
    </>
  ),
};

export function LogoOutil({ nom, taille }: { nom: NomOutil; taille?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={taille} height={taille} aria-hidden="true">
      {LOGOS[nom]}
    </svg>
  );
}
