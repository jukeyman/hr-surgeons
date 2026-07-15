import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, Check, Calendar, Phone, ArrowLeft, ArrowRight, ShieldCheck, Scale, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sovereign Workplace Investigations Protocol | HR Surgeons',
  description: 'Independent, board-level third-party investigations starting at $9,500. Insulate your Board, General Counsel, and PE Sponsors from shareowner liability during toxic employee claims.',
};

export default function InvestigationsPage() {
  const steps = [
    {
      num: "01",
      title: "Intake & Legal Framing",
      desc: "Initial triage and scope calibration. We establish clear boundaries of investigations, define the target assets, and set strict protocols to preserve evidence and legal privilege under direction of outside counsel if necessary."
    },
    {
      num: "02",
      title: "Forensic Evidence Audit",
      desc: "Comprehensive review of electronic communications, messaging logs, system access tables, and security entries. We construct an unassailable chronological timeline of events prior to conducting any interviews."
    },
    {
      num: "03",
      title: "Neutral Witness Interviews",
      desc: "Structured, digitally-recorded interviews conducted by 20+ year HR veterans. We deploy clinical interrogation methods to separate hearsay from verifiable factual admissions, securing signed statement reviews."
    },
    {
      num: "04",
      title: "Factual Findings & Board Brief",
      desc: "Delivery of a comprehensive, legally defensible written report containing complete credibility assessments and evidence matrices. This includes a 1-hour live board-level briefing on findings and recommended remediation plans."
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-widest">
            <Scale className="w-3.5 h-3.5" />
            Board & Board Committee Standard
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            The Sovereign Board-Level <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Workplace Investigation</span> Protocol
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            Independent, third-party investigations to insulate Directors, General Counsel, and Private Equity Sponsors from wrongful-termination, whistleblowing, or executive misconduct liability.
          </p>
        </div>
      </section>

      {/* CORE DETAIL VIEW */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: THE OFFER DETAILS */}
        <div className="lg:col-span-8 space-y-12">
          
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">Why External Independence is Non-Negotiable</h2>
            <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
              <p>
                When allegations of harassment, discrimination, or fraud target a corporate officer or C-suite executive, relying on internal HR teams represents a severe vulnerability. Internal HR professionals report up the chain of command, creating direct, structural conflicts of interest that plaintiff attorneys readily exploit in deposition hearings.
              </p>
              <p>
                HR Surgeons LLC operates as an independent, sovereign fact-finder. We insulate organizations by running fully credentialed, neutral investigation pipelines. Our reports establish an objective, court-ready record that shields boards and private equity general partners from shareholder derivative suits.
              </p>
            </div>
          </div>

          {/* THE STEP MATRIX */}
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The 4-Phase Surgical Process</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-colors space-y-3">
                  <span className="text-xs font-black tracking-widest text-teal-400 uppercase bg-teal-500/10 px-2.5 py-1 rounded-md">
                    Phase {step.num}
                  </span>
                  <h4 className="text-lg font-bold text-white Outfit pt-2">{step.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* STANDARDS CALLOUT */}
          <div className="p-8 rounded-3xl bg-[#9ec3be]/5 border border-[#9ec3be]/15 space-y-4">
            <h3 className="text-xl font-bold text-teal-400 Outfit flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-400" />
              Legally Defensible Factual Integrity
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
              We compile certified credibility matrices based on standard EEOC and EEOC-adjacent investigation guidelines, evaluating demeanor, logical consistency, corroborated logs, and corroborating witnesses. We deliver unassailable factual documents designed to stand up in any subsequent litigation or arbitration setting.
            </p>
          </div>

        </div>

        {/* RIGHT COLUMN: PRICING CARD & CTA */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950 border border-teal-500/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            {/* Ambient background light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400">Outcome Packaging</span>
                <h3 className="text-2xl font-bold text-white Outfit">Investigations Protocol</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  Complete independent, board-ready third-party investigations with predictable outcome terms.
                </p>
              </div>

              <div className="border-t border-b border-slate-800 py-4 space-y-1">
                <span className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">PREDETERMINED RATE</span>
                <div className="text-4xl font-extrabold text-white Outfit tracking-tight">
                  $9,500 <span className="text-lg text-slate-500 font-semibold">/ starting flat fee</span>
                </div>
                <p className="text-slate-500 text-[10px] font-semibold">
                  *Varies by witness counts and documentation complexity. Delivered under fixed-bid SLA contract.
                </p>
              </div>

              <ul className="space-y-3 font-semibold text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Sovereign, neutral third-party standing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Comprehensive credibility audits</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Unassailable factual records reports</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link 
                href="/contact"
                className="w-full py-4 rounded-xl font-bold bg-teal-500 text-white text-center flex items-center justify-center gap-2 hover:bg-teal-600 transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02]"
              >
                Initiate Protocol Intake
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4 text-center">
            <span className="inline-flex items-center gap-1 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              20+ Year Principal Leader
            </span>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Every critical protocol is personally orchestrated and triaged by our Principal, **Nichelle Shillingford**, ensuring absolute professional standards and executive boardroom integrity.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
