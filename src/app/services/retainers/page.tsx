import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { TrendingUp, Check, ShieldCheck, BarChart, PhoneCall, ArrowLeft, ArrowRight, Activity, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Portco EBITDA Protection Retainer | HR Surgeons',
  description: 'Fractional Employee Relations Director retainer at $4,500/month. Standardize risk audits, whistleblowing compliance, and portfolio manager response SLA across your Private Equity assets.',
};

export default function RetainersPage() {
  const pillars = [
    {
      title: "Surgical Policy Risk Audit",
      desc: "Comprehensive review of all employee handbooks, performance guidelines, arbitration clauses, and progressive discipline templates across portfolio companies to ensure absolute compliance with multi-state labor codes."
    },
    {
      title: "Manager Emergency SOS SLA",
      desc: "A direct advisory hotline offering sub-2-hour SLA responses for management when dealing with sensitive active progressive discipline, medical accommodation requests, high-risk separations, or suspected whistleblowing."
    },
    {
      title: "Sovereign Whistleblower Hotlines",
      desc: "Setup and maintenance of fully secure, third-party anonymous report lines that give portco employees a safe mechanism to flag compliance issues before they escalate to EEOC charges or external litigation."
    },
    {
      title: "Active Progressive Discipline Auditing",
      desc: "Weekly audits of ongoing performance improvement plans (PIPs) and warning documents to guarantee that critical evidence is objective, timelines are precise, and the company is fully insulated if a separation occurs."
    }
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16] border-b border-slate-900/60">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <Link 
            href="/services" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5" />
            Private Equity Operating Partner Standard
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            The Portco EBITDA Protection & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Fractional ER Retainer</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            Standardizing employee relations across Private Equity portfolios to manage operational risk, prevent costly compliance gaps, and defend your investment thesis.
          </p>
        </div>
      </section>

      {/* CORE DETAIL VIEW */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: THE OFFER DETAILS */}
        <div className="lg:col-span-8 space-y-12">
          
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">Defending Portfolio Margins with Standardized ER Operations</h2>
            <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
              <p>
                In mid-market Private Equity, human capital is often the single largest operational cost center—and the highest source of regulatory and legal risk. An unexpected executive harassment claim, an unmanaged EEOC charge, or a misclassified worker class-action lawsuit can easily consume hundreds of thousands of dollars, completely eroding portco EBITDA and threatening exit valuations.
              </p>
              <p>
                HR Surgeons LLC provides fractional, board-level Employee Relations Director support on a highly cost-efficient retainer. Instead of hiring a full-time, high-overhead VP of HR at every portco, operating partners leverage our centralized, surgical advisory loop to standardize compliance, progressive discipline, and supervisor feedback across their entire portfolio of investments.
              </p>
            </div>
          </div>

          {/* RETAINER PILLARS */}
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">Centralized Portfolio Protection Pillars</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-colors space-y-3">
                  <div className="p-2 w-fit rounded-lg bg-teal-500/10 text-teal-400 mb-2">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white Outfit">{pillar.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ROI METRIC SHEET */}
          <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold text-white Outfit flex items-center gap-2">
              <BarChart className="w-5 h-5 text-teal-400" />
              Surgical Performance & Value Multiplication
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-center">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-3xl font-black text-teal-400 Outfit">1/4x</div>
                <div className="text-slate-400 text-xs font-bold uppercase mt-1">Cost of Full-Time Executive</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-3xl font-black text-teal-400 Outfit">2-Hour</div>
                <div className="text-slate-400 text-xs font-bold uppercase mt-1">SLA Critical Advisory</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="text-3xl font-black text-teal-400 Outfit">0</div>
                <div className="text-slate-400 text-xs font-bold uppercase mt-1">Unmanaged EEOC Claims</div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PRICING CARD & CTA */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950 border border-teal-500/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            {/* Ambient background light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400 font-bold">Outcome Packaging</span>
                <h3 className="text-2xl font-bold text-white Outfit">EBITDA Retainer</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  Centralized Fractional ER VP advisory loop to protect valuations and minimize people-risk exposure.
                </p>
              </div>

              <div className="border-t border-b border-slate-800 py-4 space-y-1">
                <span className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">MONTHLY PROGRAM RETAINER</span>
                <div className="text-4xl font-extrabold text-white Outfit tracking-tight">
                  $4,500 <span className="text-lg text-slate-500 font-semibold">/ month</span>
                </div>
                <p className="text-slate-500 text-[10px] font-semibold">
                  *Requires 6-month minimum commitment. Scalable tier discounts for multi-portco deployments.
                </p>
              </div>

              <ul className="space-y-3 font-semibold text-xs text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Surgical compliance policy audits</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Sub-2-hour executive manager helpline SLA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Monthly Human-Risk Dashboard reports</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link 
                href="/contact"
                className="w-full py-4 rounded-xl font-bold bg-teal-500 text-white text-center flex items-center justify-center gap-2 hover:bg-teal-600 transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02]"
              >
                Inquire Portco Partnership
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4 text-center">
            <span className="inline-flex items-center gap-1 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Users className="w-4 h-4" />
              Sovereign Board Security
            </span>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              We operate as a trusted partner directly aligned with Operating Partners and General Counsel, ensuring absolute discretion, board-room class compliance, and direct, proactive risk containment.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
