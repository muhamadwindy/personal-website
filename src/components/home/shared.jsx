"use client";
import Link from "next/link";

// Ikon per bidang keahlian, urutan sama dengan i18n home.expertise:
// dokumen (LOS), grafik skor (SLIK OJK), perisai (GRC), gedung (operasional bank).
export const EXPERTISE_ICONS = [
  "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M9 13h6M9 17h6",
  "M3 3v18h18M7 15l4-4 3 3 5-6",
  "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6",
];

const SOCIALS = [
  {
    href: "https://github.com/muhamadwindy",
    label: "GitHub",
    paths: ["M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"],
  },
  {
    href: "https://www.linkedin.com/in/muhamad-windy-sulistiyo-505653120",
    label: "LinkedIn",
    paths: ["M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"],
    circle: { cx: 4, cy: 4, r: 2 },
  },
  {
    href: "https://medium.com/@muhamadwindy",
    label: "Medium",
    paths: ["M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"],
  },
];

export const pad = (n) => String(n).padStart(2, "0");

export function Socials({ t, withContact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="text-xs text-gray-600 dark:text-gray-400 mr-2">{t.findMeOn}</span>
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-violet-700 dark:hover:text-violet-300 transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {s.paths.map((p, i) => <path key={i} d={p} />)}
            {s.circle && <circle cx={s.circle.cx} cy={s.circle.cy} r={s.circle.r} />}
          </svg>
        </a>
      ))}
      {withContact && (
        <Link href="/contact" className="ml-3 text-sm font-semibold text-gray-700 dark:text-gray-200 underline underline-offset-4 hover:text-violet-700 dark:hover:text-violet-300">
          {t.contact}
        </Link>
      )}
    </div>
  );
}

// Status ketersediaan dengan denyut "sinyal" (diminta pemilik situs).
export function StatusBadge({ t }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-sm font-medium text-emerald-800 dark:text-emerald-300">
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
      </span>
      {t.badge}
    </p>
  );
}


function Dash() {
  return <span className="mt-2.5 h-px w-3 flex-shrink-0 bg-violet-600 dark:bg-violet-400" aria-hidden="true" />;
}

// Daftar layanan bernomor (dipakai beberapa varian).
export function ServiceList({ t }) {
  const services = [t.services.fintech, t.services.app, t.services.ai];
  return (
    <ol className="border-t border-gray-900 dark:border-white/70">
      {services.map((s, i) => (
        <li key={s.title} className="grid sm:grid-cols-[3rem_1fr] gap-x-4 gap-y-2 py-8 border-b border-gray-200 dark:border-white/10">
          <span className="text-sm font-semibold tabular-nums text-gray-500 dark:text-gray-400 pt-1.5">{pad(i + 1)}</span>
          <div>
            {s.badge && <p className="text-sm font-semibold text-violet-700 dark:text-violet-300 mb-1">{s.badge}</p>}
            <h3 className={`${i === 0 ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"} font-bold text-gray-900 dark:text-white mb-3`}>{s.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5 max-w-2xl">{s.desc}</p>
            {i === 0 ? (
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-gray-700 dark:text-gray-200"><Dash />{f}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-700 dark:text-gray-200">{s.features.join(" · ")}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
