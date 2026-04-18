import React from 'react';

export function PageHero({ label, title, subtitle }) {
  return (
    <div className="hero-banner mb-8 animate-fade-in relative overflow-hidden">
      {/* Decorative pulse element */}
      <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
        <div className="w-32 h-32 rounded-full border border-teal-500/30 animate-pulse"></div>
      </div>
      
      <div className="relative z-10">
        {label && (
          <span className="text-[#0D9488] font-semibold text-xs tracking-[0.2em] uppercase mb-3 block hero-label">
            {label}
          </span>
        )}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight hero-heading">
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-300 text-sm md:text-lg max-w-2xl leading-relaxed hero-subtitle">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
