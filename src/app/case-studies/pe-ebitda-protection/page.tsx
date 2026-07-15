import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, AlertCircle, CheckCircle2, TrendingUp, ArrowLeft, ArrowRight, Activity, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'PE EBITDA Protection Case File | HR Surgeons',
  description: 'Read the anonymized Private Equity portfolio case study detailing post-acquisition integration, compliance audits, and progressive discipline overhaul that protected portco EBITDA targets.',
};

export default function PeEbitdaProtectionCase() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            <Activity className="w-3.5 h-3.5" />
            Case File #101: PE Portfolio Alignment
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            EBITDA Protection & Post-Acquisition Risk Containment for $45M Portco
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            How HR Surgeons LLC audited, standardized, and restructured Employee Relations across a multi-state workforce, protecting the investment thesis for a major sponsor.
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
              Immediately following a $45M control acquisition, the Private Equity sponsor discovered severe labor code non-compliance across three manufacturing facilities. Missing signed handbooks, unmanaged performance timelines, and key leader attrition threatened initial EBITDA targets.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              Clinical Diagnosis
            </span>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
              The portfolio company lacked a professional, objective progressive-discipline framework. Supervisors were conflict-avoidant, leading to sudden, poorly documented separations and creating active retaliation liabilities.
            </p>
          </div>
        </div>

        {/* DETAILED WALKTHROUGH */}
        <div className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The Surgical Intervention</h2>
          <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
            <p>
              The sponsor deployed our **Portco EBITDA Protection Retainer** across the asset. HR Surgeons immediately completed an intensive Employee Relations Risk Audit of all policies, job descriptions, and arbitration filings, identifying 14 critical multi-state compliance vulnerabilities.
            </p>
            <p>
              We established a secure, anonymous third-party whistleblower portal and initiated sub-2-hour emergency advisory SLA response times for first-line supervisors. Our team audited and calibrated every active Performance Improvement Plan (PIP), ensuring objective metrics, and ran custom progressive-discipline workshops for 18 managers.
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
              Within 6 months of deploy, human capital risk dropped to zero unmanaged claims. Supervisor voluntary attrition decreased by 45%, saving estimated recruiting costs of $180,000. Five high-risk employee separations were successfully and legally executed with zero subsequent administrative or court actions.
            </p>
            <p>
              Our monthly Portfolio Risk Scorecard reports provided the PE operating partner with clear, board-ready evidence that human risk was fully containerized, protecting portco margins and directly defending the exit valuation thesis.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-white font-bold Outfit">Looking to protect portfolio asset margins?</h4>
            <p className="text-slate-400 text-sm font-medium">Partner with our experienced, board-room class team.</p>
          </div>
          <Link 
            href="/contact"
            className="px-6 py-3 rounded-xl font-bold bg-teal-500 hover:bg-teal-600 text-white flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            Inquire Portco Partnership
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </section>

    </div>
  );
}
