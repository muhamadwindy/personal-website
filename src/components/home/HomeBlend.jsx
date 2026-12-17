"use client";
import Link from "next/link";
import TypewriterRole from "@/components/TypewriterRole";
import FlagshipProjects from "@/components/FlagshipProjects";
import BankIllustration from "./BankIllustration";
import ButtonIcon from "@/components/ButtonIcon";
import { EXPERTISE_ICONS, pad, Socials, StatusBadge, ServiceList } from "./shared";

// Warna per bidang keahlian (diminta pemilik situs): latar lembut + ikon berwarna penuh.
// Urutan: LOS (violet), SLIK OJK (biru), GRC (hijau), operasional bank (amber).
const CARD_TONES = [
  { card: "bg-violet-50 border-violet-100 dark:bg-violet-500/10 dark:border-violet-400/20", icon: "bg-violet-600 text-white" },
  { card: "bg-sky-50 border-sky-100 dark:bg-sky-500/10 dark:border-sky-400/20", icon: "bg-sky-600 text-white" },
  { card: "bg-emerald-50 border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-400/20", icon: "bg-emerald-600 text-white" },
  { card: "bg-amber-50 border-amber-100 dark:bg-amber-500/10 dark:border-amber-400/20", icon: "bg-amber-500 text-white" },
];

// Varian 8: isi & urutan dari varian 1 (dokumen), tampilan dari varian 6 (rail):
// judul sans tebal rapat, ilustrasi di hero, keahlian sebagai rel geser, angka dalam panel.
export default function HomeBlend({ t }) {
  return (
    <div className="pt-24 lg:pt-28">
      <section className="relative isolate px-5 sm:px-8 lg:px-12 pb-16">
        {/* Grid kertas kerja: warna garis lewat currentColor, memudar ke bawah dan pinggir. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-28 bottom-0 -z-10 text-violet-600/[0.07] dark:text-white/[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)",
          }}
        />
        <div className="flex items-center justify-between gap-8">
          <h1
            className="text-[14vw] sm:text-[10vw] lg:text-[7.5vw] font-extrabold leading-[0.88] tracking-[-0.04em] text-gray-900 dark:text-white"
            style={{ fontFamily: "inherit" }}>
            Windy<span className="text-violet-700 dark:text-violet-300">.</span>
            <br />
            <span className="text-gray-400 dark:text-gray-500">Sulistiyo</span>
          </h1>
          <BankIllustration className="hidden md:block w-[36vw] max-w-[480px] flex-shrink-0" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 mt-10">
          <div className="lg:col-span-5">
            <p className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white leading-snug mb-4">{t.lead}</p>
            <TypewriterRole roles={t.roles} />
            <div className="mt-6 space-y-2">
              <StatusBadge t={t} />
              <Socials t={t} />
            </div>
          </div>
          <div className="lg:col-span-4">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{t.desc1}</p>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact" className="btn-primary justify-center gap-2"><ButtonIcon name="hire" />{t.hireMe}</Link>
            <Link href="/portfolio" className="btn-outline justify-center gap-2"><ButtonIcon name="portfolio" />{t.viewPortfolio}</Link>
            <Link href="/contact" className="btn-outline justify-center gap-2"><ButtonIcon name="contact" />{t.contact}</Link>
          </div>
        </div>
      </section>

      {/* Keahlian: empat kolom seperti varian 1, sebagai kartu sederhana dengan ikon lebih besar */}
      <section className="px-5 sm:px-8 lg:px-12 pb-20">
        <div className="flex items-baseline justify-between gap-4 pb-3 mb-6 border-b border-gray-200 dark:border-white/10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.expertiseTitle}</h2>
          <span className="text-sm text-gray-500 dark:text-gray-400 tabular-nums">01–{pad(t.expertise.length)}</span>
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.expertise.map((e, i) => (
            <li key={e.title} className={`rounded-xl border p-6 ${CARD_TONES[i % CARD_TONES.length].card}`}>
              <div className="flex items-start justify-between mb-8">
                <span className={`w-14 h-14 rounded-xl flex items-center justify-center ${CARD_TONES[i % CARD_TONES.length].icon}`}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={EXPERTISE_ICONS[i]} />
                  </svg>
                </span>
                <span className="text-sm font-semibold tabular-nums text-gray-500 dark:text-gray-400">{pad(i + 1)}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{e.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{e.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Karya unggulan: latar violet sangat lembut (bukan blok gelap) agar nyaman dilihat. */}
      <div className="py-20 lg:py-24 bg-gradient-to-b from-violet-50/70 to-white dark:from-violet-500/[0.06] dark:to-transparent border-y border-violet-100 dark:border-white/5">
        <div className="px-5 sm:px-8 lg:px-12">
          <FlagshipProjects />
        </div>
      </div>

      <dl className="mx-5 sm:mx-8 lg:mx-12 my-20 grid grid-cols-2 lg:grid-cols-4 rounded-xl border border-gray-200 dark:border-white/10 divide-x divide-y lg:divide-y-0 divide-gray-200 dark:divide-white/10 tabular-nums overflow-hidden">
        {t.stats.map((stat) => (
          <div key={stat.label} className="p-6">
            <dd className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">{stat.value}</dd>
            <dt className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <section className="px-5 sm:px-8 lg:px-12 pb-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-violet-700 dark:text-violet-300 mb-3">{t.whatIOffer}</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">{t.howIHelp} {t.howIHelpHighlight}</h2>
            </div>
          </div>
          <div className="lg:col-span-8"><ServiceList t={t} /></div>
        </div>
      </section>
    </div>
  );
}
