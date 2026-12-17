// Ilustrasi hero: gedung bank, lembar persetujuan bertingkat, grafik skor, dan stempel "disetujui".
// Menggambarkan bidang kerja pemilik (LOS, GRC, KPI) tanpa gambar stok. Warna violet + netral (DESIGN.md),
// mengikuti tema terang/gelap lewat kelas Tailwind.
const card = "fill-white dark:fill-gray-900 stroke-gray-200 dark:stroke-white/15";
const line = "fill-gray-200 dark:fill-white/15";
const soft = "fill-violet-100 dark:fill-violet-500/20";
const accent = "fill-violet-700 dark:fill-violet-400";

export default function BankIllustration({ className = "" }) {
  return (
    <svg viewBox="0 0 480 400" className={className} role="img" aria-label="Ilustrasi alur persetujuan di bank">
      {/* Latar: bidang lembut di belakang semua kartu */}
      <rect x="40" y="40" width="400" height="320" rx="28" className={soft} />

      {/* Gedung bank */}
      <g transform="translate(70 70)">
        <path d="M0 60 L80 16 L160 60 Z" className="fill-violet-200 dark:fill-violet-500/30" />
        <rect x="8" y="60" width="144" height="10" className={accent} />
        {[22, 56, 90, 124].map((x) => (
          <rect key={x} x={x} y="76" width="14" height="74" rx="3" className="fill-white dark:fill-gray-800" />
        ))}
        <rect x="0" y="152" width="160" height="12" rx="3" className={accent} />
        <circle cx="80" cy="44" r="7" className="fill-white dark:fill-gray-900" />
      </g>

      {/* Lembar penilaian / pengajuan dengan tiga baris yang sudah dicentang */}
      <g transform="translate(210 112)">
        <rect width="200" height="200" rx="16" className={card} strokeWidth="2" />
        <rect x="20" y="22" width="90" height="10" rx="5" className="fill-gray-800 dark:fill-white/80" />
        <rect x="20" y="40" width="130" height="7" rx="3.5" className={line} />
        {[72, 110, 148].map((y, i) => (
          <g key={y} transform={`translate(20 ${y})`}>
            <rect width="160" height="28" rx="8" className="fill-gray-50 dark:fill-white/5" />
            <circle cx="16" cy="14" r="8" className={i < 2 ? accent : "fill-gray-300 dark:fill-white/20"} />
            {i < 2 && <path d="M12 14 l3 3 l5 -6" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
            <rect x="32" y="10" width={i === 1 ? 70 : 90} height="8" rx="4" className={line} />
            <rect x="128" y="9" width="22" height="10" rx="5" className={i < 2 ? soft : line} />
          </g>
        ))}
      </g>

      {/* Kartu grafik skor */}
      <g transform="translate(96 252)">
        <rect width="150" height="92" rx="14" className={card} strokeWidth="2" />
        <rect x="16" y="16" width="56" height="8" rx="4" className={line} />
        {[
          [18, 36],
          [44, 24],
          [70, 46],
          [96, 30],
          [122, 52],
        ].map(([x, h], i) => (
          <rect key={x} x={x} y={78 - h} width="14" height={h} rx="3" className={i === 4 ? accent : "fill-violet-300 dark:fill-violet-500/40"} />
        ))}
      </g>

      {/* Stempel persetujuan */}
      <g transform="translate(372 92)">
        <circle r="34" className="fill-white dark:fill-gray-900 stroke-violet-700 dark:stroke-violet-400" strokeWidth="3" />
        <circle r="25" fill="none" className="stroke-violet-700/40 dark:stroke-violet-400/40" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M-11 0 l7 8 l15 -17" fill="none" className="stroke-violet-700 dark:stroke-violet-400" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Jalur alur dari gedung ke lembar ke stempel */}
      <path d="M190 150 C 200 130, 205 120, 210 120 M 410 150 C 420 140, 400 132, 392 124" fill="none" className="stroke-violet-400 dark:stroke-violet-400/60" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" />
    </svg>
  );
}
