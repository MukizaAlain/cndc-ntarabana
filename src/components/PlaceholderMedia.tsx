import React from 'react';
import { Camera } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type MediaVariant =
  | 'campus'
  | 'science'
  | 'library'
  | 'boarding'
  | 'chapel'
  | 'sports'
  | 'students';

interface PlaceholderMediaProps {
  variant: MediaVariant;
  imageSrc?: string;
  imageAlt?: string;
  label?: string;
  aspectClass?: string;
  showBadge?: boolean;
}

const VARIANT_PALETTES: Record<
  MediaVariant,
  { bg: string; accent: string; title: { en: string; rw: string } }
> = {
  campus: {
    bg: 'from-[#0F2942] via-[#163A5F] to-[#1E6B52]',
    accent: '#D9A73E',
    title: { en: 'Campus Photo Coming Soon', rw: 'Ifoto y’Ikigo Iri Hafi' },
  },
  science: {
    bg: 'from-[#0F2942] via-[#134E4A] to-[#1E6B52]',
    accent: '#5EEAD4',
    title: { en: 'Science Lab Photo Coming Soon', rw: 'Ifoto ya Laboratwari Iri Hafi' },
  },
  library: {
    bg: 'from-[#1E293B] via-[#0F2942] to-[#334155]',
    accent: '#FBBF24',
    title: { en: 'Study Hall Photo Coming Soon', rw: 'Ifoto y’Icyumba cyo Gusomeramo' },
  },
  boarding: {
    bg: 'from-[#163A5F] via-[#0F2942] to-[#1E4B7A]',
    accent: '#FDE68A',
    title: { en: 'Dormitories Photo Coming Soon', rw: 'Ifoto y’Amacumbi Iri Hafi' },
  },
  chapel: {
    bg: 'from-[#2A1B3D] via-[#0F2942] to-[#163A5F]',
    accent: '#D9A73E',
    title: { en: 'Chapel & Faith Photo Coming Soon', rw: 'Ifoto ya Kiliziya / Isengesho' },
  },
  sports: {
    bg: 'from-[#1E6B52] via-[#163A5F] to-[#0F2942]',
    accent: '#FDE68A',
    title: { en: 'Sports Grounds Photo Coming Soon', rw: 'Ifoto ya Siporo Iri Hafi' },
  },
  students: {
    bg: 'from-[#0F2942] via-[#1E4B7A] to-[#1E6B52]',
    accent: '#D9A73E',
    title: { en: 'Student Life Photo Coming Soon', rw: 'Ifoto y’Abanyeshuri' },
  },
};

export const PlaceholderMedia: React.FC<PlaceholderMediaProps> = ({
  variant,
  imageSrc,
  imageAlt,
  label,
  aspectClass = 'aspect-[16/10]',
  showBadge = true,
}) => {
  const { t } = useLanguage();
  const palette = VARIANT_PALETTES[variant];

  if (imageSrc) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${aspectClass}`}>
        <img
          src={imageSrc}
          alt={imageAlt ?? t(palette.title)}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {label && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-4 py-3">
            <span className="text-xs font-medium text-white/95 drop-shadow-xs">{label}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette.bg} ${aspectClass} flex items-center justify-center select-none`}
    >
      <svg
        viewBox="0 0 400 240"
        className="absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="330" cy="52" r="46" stroke={palette.accent} strokeWidth="1.5" fill="none" />
        <circle cx="330" cy="52" r="24" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        <path
          d="M0 190 Q 100 150 200 185 T 400 175 L 400 240 L 0 240 Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        {variant === 'chapel' && (
          <g stroke={palette.accent} strokeWidth="2.2" fill="none">
            <path d="M120 55V155M90 88H150" />
            <path d="M70 170V110L120 75L170 110V170" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        )}
        {variant === 'boarding' && (
          <g stroke="#FFFFFF" strokeWidth="1.5" fill="none">
            <rect x="65" y="105" width="170" height="75" rx="3" />
            <path d="M55 105L150 60L245 105" />
            <rect x="90" y="125" width="22" height="28" />
            <rect x="139" y="125" width="22" height="55" />
            <rect x="188" y="125" width="22" height="28" />
          </g>
        )}
      </svg>

      {showBadge && (
        <div className="relative z-10 flex flex-col items-center text-center px-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 backdrop-blur-sm border border-white/20 px-3 py-1 text-xs font-medium text-white/90">
            <Camera className="w-3.5 h-3.5 text-[#D9A73E]" />
            {label ?? t(palette.title)}
          </span>
        </div>
      )}
    </div>
  );
};
