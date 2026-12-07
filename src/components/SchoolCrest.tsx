import React from 'react';

interface SchoolCrestProps {
  className?: string;
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({ className = 'w-12 h-14' }) => {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl bg-white p-1 shadow-xs border border-slate-200/80 overflow-hidden ${className}`}
    >
      <img
        src="/images/logo.png"
        alt="Collège Notre Dame Consolatrice de Ntarabana Official Logo — Surge Illuminare"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
