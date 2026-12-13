import { cn } from "@/lib/utils";

interface SantaHatProps {
  className?: string;
}

/**
 * Dekorative Weihnachtsmütze als SVG-Overlay (nur saisonal einsetzen).
 * Wird absolut positioniert – der umgebende Container braucht `relative`.
 */
const SantaHat = ({ className }: SantaHatProps) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 120 110"
    className={cn("pointer-events-none absolute z-20 select-none drop-shadow-lg", className)}
  >
    {/* Mützenkörper */}
    <path
      d="M12 84 C 14 46, 46 14, 92 20 C 84 30, 90 44, 106 82 C 70 72, 40 74, 12 84 Z"
      fill="#d71920"
    />
    {/* Schattierung */}
    <path
      d="M60 22 C 78 28, 88 50, 106 82 C 92 78, 80 76, 70 75 C 74 56, 70 38, 60 22 Z"
      fill="#a80f16"
      opacity="0.55"
    />
    {/* Fellrand */}
    <rect x="4" y="76" width="112" height="26" rx="13" fill="#ffffff" />
    <rect x="4" y="92" width="112" height="10" rx="5" fill="#e8e8e8" opacity="0.7" />
    {/* Bommel */}
    <circle cx="96" cy="18" r="13" fill="#ffffff" />
    <circle cx="100" cy="22" r="7" fill="#e8e8e8" opacity="0.7" />
  </svg>
);

export default SantaHat;
