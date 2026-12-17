// Latar grid tipis di bagian atas halaman, memudar ke bawah dan pinggir.
// Induknya harus `relative isolate` supaya -z-10 tetap di belakang konten tapi di atas latar halaman.
const MASK = "radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)";

export default function HeroGrid({ className = "inset-x-0 top-0 h-[560px]" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 text-violet-600/[0.07] dark:text-white/[0.05] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        maskImage: MASK,
        WebkitMaskImage: MASK,
      }}
    />
  );
}
