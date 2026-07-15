import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, AlertCircle, CheckCircle2, HeartPulse, ArrowLeft, ArrowRight, Activity, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinical Conflict Resolution Case Study | HR Surgeons',
  description: 'Read the anonymized healthcare and clinical conflict resolution case study detailing objective board-level investigations and regulatory risk mitigation for a medical network.',
};

export default function HealthcareRegulatoryMediationCase() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <HeartPulse className="w-3.5 h-3.5" />
            Case File #103: Clinical Conflict Resolution
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            Board-Level Whistleblower Triage & Clinical Conflict Resolution
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            How HR Surgeons LLC resolved deep executive conflict and protected patient care metrics inside an outpatient medical provider network.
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
              An outpatient clinical network was disrupted by an executive-level whistleblower claim alleging charting non-compliance, billing anomalies, and systemic discrimination by the lead medical director. Under joint-commission audit cycles, immediate resolution was required.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              Clinical Diagnosis
            </span>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
              Internal HR departments lacked the objective authority to investigate their own executive medical directors. Escalation threat levels were critical, and patient satisfaction indexes were actively dropping due to clinic supervisor friction.
            </p>
          </div>
        </div>

        {/* DETAILED WALKTHROUGH */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The Surgical Intervention</h2>
          <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
            <p>
              The network Board retained HR Surgeons to execute our **Sovereign Board-Level Investigation Protocol**. We conducted fully neutral, recorded witness interviews across 14 separate clinicians and administrative personnel to build a complete factual record.
            </p>
            <p>
              Our team compiled clinical credibility matrices, crossed-checked email timelines, and audited patient charting handbooks. We presented outside counsel and the board committee with a certified, unassailable factual evidence packet within 12 days, maintaining absolute privacy standards throughout.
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
              The board committee utilized our certified fact-record to restructure clinical supervisor roles and exit the lead director under mutually agreed, non-litigious terms. This move fully neutralized constructive separation or whistleblowing whistleblower claims.
            </p>
            <p>
              With clinic leadership stabilized, clinician attrition rates dropped to zero, and the network successfully passed its joint-commission review with an exceptional rating score. Board liability was fully contained.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-white font-bold Outfit">Experiencing high-risk executive friction?</h4>
            <p className="text-slate-400 text-sm font-medium">Let us compile the unassailable factual records you need.</p>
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
