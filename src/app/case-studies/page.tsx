import React from 'react';
import { Metadata } from 'next';
import CaseStudies from '@/components/case-studies';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Anonymized Clinical Case Files | HR Surgeons',
  description: 'Explore anonymized historical case files of Employee Relations interventions, sexual harassment triages, EBITDA protection, and Start-up manager calibrations.',
};

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-12 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-6 relative z-10 text-center">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Proven Performance</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white Outfit tracking-tight">
            Independent <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Clinical Portfolios</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Explore our factual index of real-world organizational interventions. Each case demonstrates systematic risk elimination, board insulation, and margin protection.
          </p>
        </div>
      </section>

      {/* RENDER THE REUSABLE FILTERABLE CASE-STUDIES GRID */}
      <div className="border-t border-slate-900/60 bg-[#090D16] pb-24">
        <CaseStudies />
      </div>

      {/* DISCLOSURE FOOTER */}
      <section className="py-12 bg-slate-950 border-t border-slate-900 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start gap-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80">
          <ShieldAlert className="w-6 h-6 text-teal-400 shrink-0 mt-1" />
          <div className="space-y-1 font-medium">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider Outfit">Anonymization & Confidentiality Standard</h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              To protect the identity of our sponsors, private equity general partners, and corporate entities, all client names, specific revenue numbers, and physical geographic markers have been fully anonymized or altered. Any resemblance to specific ongoing corporate disputes is purely coincidental.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
