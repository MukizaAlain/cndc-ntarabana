import React from 'react';

interface PageHeaderProps {
  imageSrc: string;
  imageAlt: string;
  imagePositionClass?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  containerClassName?: string;
  sectionClassName?: string;
  titleClassName?: string;
  children?: React.ReactNode;
}

/**
 * Shared top banner for inner pages using a full-bleed thematic campus photo
 * with a dark readable gradient scrim instead of a plain solid color.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  imageSrc,
  imageAlt,
  imagePositionClass = 'object-center',
  eyebrow,
  title,
  subtitle,
  containerClassName = 'max-w-7xl',
  sectionClassName = 'min-h-[360px] sm:min-h-[420px] lg:min-h-[460px] flex items-center py-16 sm:py-24',
  titleClassName = 'text-3xl sm:text-5xl font-extrabold text-white',
  children,
}) => {
  return (
    <section className={`relative overflow-hidden bg-[#091B2C] text-white ${sectionClassName}`}>
      <img
        src={imageSrc}
        alt={imageAlt}
        loading="eager"
        decoding="async"
        className={`absolute inset-0 w-full h-full object-cover brightness-105 contrast-[1.03] ${imagePositionClass}`}
      />
      {/* Directional scrim: preserves contrast behind left-aligned text while keeping the photo bright and clear */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-slate-950/72 via-slate-950/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className={`relative z-10 w-full ${containerClassName} mx-auto px-4 sm:px-6 lg:px-8 space-y-3`}>
        {children}
        {eyebrow && (
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FDE68A] drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            {eyebrow}
          </span>
        )}
        <h1 className={`${titleClassName} drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]`}>{title}</h1>
        {subtitle && (
          <p className="text-white/95 max-w-2xl text-base sm:text-lg leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
