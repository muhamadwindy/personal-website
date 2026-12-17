// Animasi hero: kiri = alur kerja (aktor + status; kredit, GRC, KPI bergiliran), kanan = 4 kartu dashboard.
// Satu siklus 9 detik yang saling terhubung: berkas di Nasabah -> formulir terisi; berkas di Analis ->
// skor naik dan peta risiko menandai sel; berkas di Pemutus -> KPI tumbuh dan stempel disetujui muncul.
// SVG + CSS keyframes saja (tanpa library/JS); hanya transform, opacity, dan stroke-dashoffset.
// Mati otomatis bila prefers-reduced-motion (lihat globals.css, prefiks .xa).
import { useLanguage } from "@/components/LanguageProvider";

const card = "fill-white dark:fill-gray-900 stroke-gray-200 dark:stroke-white/15";
const line = "fill-gray-200 dark:fill-white/15";
const accent = "fill-violet-700 dark:fill-violet-400";

const HEAT = [
  ["fill-emerald-200", "fill-emerald-200", "fill-amber-200", "fill-amber-300"],
  ["fill-emerald-200", "fill-amber-200", "fill-amber-300", "fill-rose-300"],
  ["fill-amber-200", "fill-amber-300", "fill-rose-300", "fill-rose-400"],
];

// Tiga skenario bergiliran (kredit, GRC, KPI), satu per putaran 9 detik; gerakannya sama, hanya teks yang berganti.
const SCENARIOS = {
  en: [
    { title: "Loan application", actors: ["Applicant", "Credit analyst", "Approver"], steps: ["Submit", "Review", "Approved"] },
    { title: "Risk assessment (GRC)", actors: ["Risk owner", "Risk function", "Committee"], steps: ["Identify", "Assess", "Mitigate"] },
    { title: "Performance appraisal (KPI)", actors: ["Employee", "Manager", "HR"], steps: ["Fill KPI", "Review", "Final"] },
  ],
  id: [
    { title: "Pengajuan kredit", actors: ["Nasabah", "Analis kredit", "Pemutus"], steps: ["Ajukan", "Review", "Disetujui"] },
    { title: "Kajian risiko (GRC)", actors: ["Pemilik risiko", "Fungsi risiko", "Komite"], steps: ["Identifikasi", "Penilaian", "Mitigasi"] },
    { title: "Penilaian kinerja (KPI)", actors: ["Pegawai", "Atasan", "HR"], steps: ["Isi KPI", "Review", "Final"] },
  ],
};

// Pusat horizontal tiap aktor/tahap di panel kiri (koordinat lokal panel).
const COL = [70, 200, 330];

// Tiga varian teks di posisi yang sama; CSS (xa-sc-0..2) menampilkan satu per putaran.
function Swap({ texts, ...props }) {
  return texts.map((s, i) => (
    <text key={i} {...props} className={`${props.className ?? ""} xa-sc xa-sc-${i}`}>
      {s}
    </text>
  ));
}

// compact: hanya panel alur kerja (untuk layar kecil), supaya teks tidak mengecil terlalu jauh.
export default function ExpertiseAnimation({ className = "", compact = false }) {
  const { lang } = useLanguage();
  const sc = SCENARIOS[lang] ?? SCENARIOS.en;
  const pick = (fn) => sc.map(fn);

  return (
    <svg
      viewBox={compact ? "24 24 420 392" : "0 0 880 440"}
      className={`xa ${className}`}
      role="img"
      aria-label="Animasi alur kerja pengajuan kredit, kajian risiko, dan penilaian kinerja, dengan dashboard skor, risiko, dan KPI">
      {compact ? (
        <rect x="24" y="24" width="420" height="392" rx="24" className="fill-violet-100 dark:fill-violet-500/20" />
      ) : (
        <rect x="10" y="10" width="860" height="420" rx="28" className="fill-violet-100 dark:fill-violet-500/20" />
      )}

      {/* Panel kiri: alur kerja */}
      <g transform="translate(34 34)">
        <rect width="400" height="372" rx="16" className={card} strokeWidth="2" />
        <Swap texts={pick((s) => s.title)} x="24" y="38" fontSize="15" fontWeight="700" className="fill-gray-800 dark:fill-white/90" />
        <rect x="24" y="50" width="120" height="6" rx="3" className={line} />

        {/* Garis penghubung antar aktor */}
        <path
          d={`M${COL[0] + 40} 140 H${COL[1] - 40} M${COL[1] + 40} 140 H${COL[2] - 40}`}
          className="stroke-violet-300 dark:stroke-violet-400/40"
          strokeWidth="2"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />

        {/* Aktor */}
        {COL.map((_, i) => (
          <g key={i} transform={`translate(${COL[i]} 140)`}>
            <circle r="34" className="fill-violet-50 dark:fill-white/5 stroke-gray-200 dark:stroke-white/15" strokeWidth="2" />
            <circle r="34" fill="none" className={`xa-act xa-act-${i} stroke-violet-600 dark:stroke-violet-400`} strokeWidth="3" />
            <circle cy="-8" r="9" className="fill-violet-400 dark:fill-violet-300" />
            <path d="M-16 18 C-16 4, 16 4, 16 18 Z" className="fill-violet-400 dark:fill-violet-300" />
            <Swap texts={pick((s) => s.actors[i])} y="56" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-gray-600 dark:fill-gray-300" />
          </g>
        ))}

        {/* Berkas yang berpindah antar aktor */}
        <g className="xa-doc">
          <rect x="-13" y="-17" width="26" height="34" rx="4" className="fill-white dark:fill-gray-800 stroke-violet-600 dark:stroke-violet-400" strokeWidth="2" />
          <rect x="-7" y="-9" width="14" height="3" rx="1.5" className="fill-violet-300" />
          <rect x="-7" y="-2" width="14" height="3" rx="1.5" className="fill-violet-300" />
          <rect x="-7" y="5" width="9" height="3" rx="1.5" className="fill-violet-300" />
        </g>

        {/* Stempel disetujui di atas Pemutus */}
        <g transform={`translate(${COL[2] + 30} 96)`}>
          <g className="xa-stamp">
            <circle r="20" className="fill-white dark:fill-gray-900 stroke-violet-700 dark:stroke-violet-400" strokeWidth="2.5" />
            <path d="M-7 0 l4.5 5 l10 -11" fill="none" className="stroke-violet-700 dark:stroke-violet-400" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* Status */}
        {COL.map((col, i) => (
          <g key={i} transform={`translate(${col - 55} 236)`}>
            <rect width="110" height="30" rx="15" className="fill-gray-100 dark:fill-white/5" />
            <Swap texts={pick((s) => s.steps[i])} x="55" y="19.5" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-gray-500 dark:fill-gray-400" />
            <g className={`xa-step xa-step-${i}`}>
              <rect width="110" height="30" rx="15" className={accent} />
              <Swap texts={pick((s) => s.steps[i])} x="55" y="19.5" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-white" />
            </g>
          </g>
        ))}

        {/* Log aktivitas: satu baris per tahap */}
        {[0, 1, 2].map((i) => (
          <g key={i} className={`xa-log xa-log-${i}`} transform={`translate(24 ${296 + i * 22})`}>
            <circle cx="5" cy="5" r="4" className={accent} />
            <rect x="18" y="2" width={[150, 190, 120][i]} height="6" rx="3" className={line} />
            <rect x="300" y="2" width="52" height="6" rx="3" className="fill-gray-100 dark:fill-white/10" />
          </g>
        ))}

        <g className="xa-cursor">
          <path
            d="M0 0 L0 16 L4.5 12 L7.5 19 L10 18 L7 11 L12.5 11 Z"
            className="fill-gray-900 dark:fill-white stroke-white dark:stroke-gray-900"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Kanan atas-kiri: formulir pengajuan */}
      <g transform="translate(456 34)">
        <rect width="187" height="178" rx="16" className={card} strokeWidth="2" />
        <g transform="translate(8 14)">
          <rect x="16" y="10" width="70" height="9" rx="4.5" className="fill-gray-800 dark:fill-white/80" />
          <rect x="16" y="26" width="110" height="6" rx="3" className={line} />
          {[54, 84, 114].map((y, i) => (
            <g key={y} transform={`translate(16 ${y})`}>
              <rect width="138" height="20" rx="6" className="fill-gray-50 dark:fill-white/5" />
              <rect x="8" y="7" width={[96, 70, 110][i]} height="6" rx="3" className={`xa-fill xa-fill-${i} fill-violet-300 dark:fill-violet-400/60`} />
            </g>
          ))}
        </g>
      </g>

      {/* Kanan atas-kanan: gauge skor kredit */}
      <g transform="translate(659 34)">
        <rect width="187" height="178" rx="16" className={card} strokeWidth="2" />
        <rect x="20" y="22" width="56" height="7" rx="3.5" className={line} />
        <g transform="translate(16 30)">
          <path d="M24 104 A54 54 0 0 1 132 104" fill="none" className="stroke-gray-200 dark:stroke-white/10" strokeWidth="12" strokeLinecap="round" />
          <path d="M24 104 A54 54 0 0 1 132 104" fill="none" className="xa-arc stroke-violet-600 dark:stroke-violet-400" strokeWidth="12" strokeLinecap="round" strokeDasharray="170" />
          <g transform="translate(78 104)">
            <g className="xa-needle">
              <rect x="-2" y="-44" width="4" height="44" rx="2" className="fill-gray-800 dark:fill-white/80" />
            </g>
            <circle r="6" className="fill-gray-800 dark:fill-white/80" />
          </g>
        </g>
      </g>

      {/* Kanan bawah-kiri: peta risiko (GRC) */}
      <g transform="translate(456 228)">
        <rect width="187" height="178" rx="16" className={card} strokeWidth="2" />
        <rect x="20" y="22" width="50" height="7" rx="3.5" className={line} />
        <g transform="translate(10 40)">
          {HEAT.map((row, r) =>
            row.map((c, k) => (
              <rect key={`${r}-${k}`} x={8 + k * 40} y={8 + r * 34} width="32" height="26" rx="5" className={`${c} dark:opacity-70`} />
            ))
          )}
          <rect x={8 + 3 * 40 - 3} y={8 + 34 - 3} width="38" height="32" rx="7" fill="none" className="xa-ring stroke-violet-700 dark:stroke-violet-300" strokeWidth="2.5" />
        </g>
      </g>

      {/* Kanan bawah-kanan: KPI */}
      <g transform="translate(659 228)">
        <rect width="187" height="178" rx="16" className={card} strokeWidth="2" />
        <rect x="20" y="22" width="40" height="7" rx="3.5" className={line} />
        {[
          [26, 58],
          [64, 84],
          [102, 70],
          [140, 108],
        ].map(([x, h], i) => (
          <rect
            key={x}
            x={x}
            y={156 - h}
            width="24"
            height={h}
            rx="4"
            className={`xa-bar xa-bar-${i} ${i === 3 ? accent : "fill-violet-300 dark:fill-violet-500/40"}`}
          />
        ))}
      </g>
    </svg>
  );
}
