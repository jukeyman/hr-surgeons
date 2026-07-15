"use client";

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'sage-block' | 'text-only' | 'icon-only';
}

export default function Logo({ className = '', variant = 'text-only' }: LogoProps) {
  if (variant === 'sage-block') {
    return (
      <div className={`inline-flex flex-col items-center justify-center p-6 bg-[#9ec3be] rounded-2xl border border-[#9ec3be]/30 select-none ${className}`}>
        <span className="Cormorant text-5xl font-normal text-[#2a5c5d] tracking-normal leading-none select-none">
          HRS
        </span>
        <span className="Cormorant text-[7.5px] font-semibold text-[#2a5c5d] tracking-[0.25em] uppercase leading-none mt-2.5 select-none">
          HUMAN RESOURCE SURGEONS LLC
        </span>
      </div>
    );
  }

  if (variant === 'icon-only') {
    return (
      <div className={`w-10 h-10 flex items-center justify-center bg-[#9ec3be] rounded-xl font-bold select-none ${className}`}>
        <span className="Cormorant text-2xl font-normal text-[#2a5c5d] leading-none select-none">
          HRS
        </span>
      </div>
    );
  }

  // default variant: 'text-only' suitable for dark header layouts
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 group-hover:bg-teal-500/15 transition-all">
        <span className="Cormorant text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
          HRS
        </span>
      </div>
      <div className="flex flex-col text-left">
        <span className="Cormorant text-lg font-bold tracking-[0.1em] text-white leading-none">
          HR SURGEONS
        </span>
        <span className="Cormorant text-[6px] font-extrabold tracking-[0.35em] text-[#9ec3be] uppercase leading-none mt-1">
          HUMAN RESOURCE SURGEONS LLC
        </span>
      </div>
    </div>
  );
}
