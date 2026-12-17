// Bendera sebagai SVG, karena emoji bendera tidak tampil di Windows (hanya jadi huruf "ID"/"GB").
export default function Flag({ code, className = "" }) {
  const cls = `inline-block w-5 h-[14px] rounded-[2px] ring-1 ring-black/10 dark:ring-white/20 flex-shrink-0 ${className}`;

  if (code === "id") {
    return (
      <svg viewBox="0 0 3 2" className={cls} aria-hidden="true" preserveAspectRatio="none">
        <rect width="3" height="1" fill="#E70011" />
        <rect y="1" width="3" height="1" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 60 30" className={cls} aria-hidden="true" preserveAspectRatio="none">
      <clipPath id="flag-gb-s"><path d="M0,0 v30 h60 v-30 z" /></clipPath>
      <clipPath id="flag-gb-t"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <g clipPath="url(#flag-gb-s)">
        <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#flag-gb-t)" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
      </g>
    </svg>
  );
}
