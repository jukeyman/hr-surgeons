import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, AlertCircle, CheckCircle2, Award, ArrowLeft, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Executive Harassment Triage Case File | HR Surgeons',
  description: 'Read the anonymized board-level whistleblower case file detailing immediate harassment triage, evidence preservation, and independent report submission for a scaling startup.',
};

export default function HarassmentTriageCase() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-16 px-4 bg-gradient-to-b from-slate-950 to-[#090D16] border-b border-slate-900/60">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <Link 
            href="/case-studies" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5" />
            Case File #102: Sovereign Triage
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            Sovereign Executive Harassment Triage & Whistleblower Mitigation
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            How HR Surgeons LLC neutralised immediate liability, audited communication trails, and preserved executive board integrity under intense shareholder scrutiny.
          </p>
        </div>
      </section>

      {/* CASE CONTENT */}
      <section className="py-20 px-4 max-w-4xl mx-auto space-y-12">
        
        {/* TRIAGE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              Patient Condition (Triage)
            </span>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
              An early-stage, VC-backed SaaS start-up received a detailed, anonymous whistleblower complaint alleging severe, systemic sexual harassment and active retaliation by the newly appointed Chief Product Officer. The company was actively preparing for a $20M Series B close in 45 days.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              Clinical Diagnosis
            </span>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
              Internal HR report structures had failed; the local HR generalist reported directly to the executive being accused, causing intense fear of workplace retaliation. Incomplete handbooks and missing arbitration forms created major exposure.
            </p>
          </div>
        </div>

        {/* DETAILED WALKTHROUGH */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The Surgical Intervention</h2>
          <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
            <p>
              HR Surgeons immediately invoked **The Sovereign Independent Investigation Protocol**, placing the Chief Product Officer on paid administrative suspension within 24 hours of retainer execution. This move completely insulated the junior complainant from potential workplace retaliation and preserved critical digital evidence.
            </p>
            <p>
              Over a 14-day intensive sprint, our team conducted forensic reviews of all Slack, email, and meeting attendance records. We ran three rounds of recorded, objective witness interviews using certified credibility metrics. Our independent investigation verified multiple direct, documented violations of workplace policy and progressive standards.
            </p>
          </div>
        </div>

        {/* PROGNOSIS SECTION */}
        <div className="p-8 rounded-3xl bg-slate-900/50 border border-teal-500/20 space-y-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-teal-400" />
            <h4 className="font-bold text-white text-lg Outfit uppercase tracking-wider">Prognosis & Business Value Retained</h4>
          </div>
          <div className="space-y-4 text-slate-300 text-sm md:text-base font-medium leading-relaxed">
            <p>
              By leveraging our certified, objective factual report, the Board successfully separated the accused executive with zero legal backlash or severance demands. The complaining employee felt completely heard and protected, neutralizing any constructive dismissal litigation risk.
            </p>
            <p>
              Most importantly, the independent standing of our protocol gave the incoming Series B lead investor absolute confidence that the toxic culture had been surgically excised. The funding round successfully closed on schedule with zero valuation adjustments.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-white font-bold Outfit">Faced with a high-risk employee relations issue?</h4>
            <p className="text-slate-400 text-sm font-medium">Let us run an independent protocol to protect your organization.</p>
          </div>
          <Link 
            href="/contact"
            className="px-6 py-3 rounded-xl font-bold bg-teal-500 hover:bg-teal-600 text-white flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            Initiate Sovereign Protocol
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

    </div>
  );
}
