"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, TrendingUp, AlertCircle, FileText, ArrowUpRight } from 'lucide-react';

interface CaseStudy {
  id: number;
  category: 'pe' | 'healthcare' | 'saas' | 'device';
  categoryLabel: string;
  title: string;
  triage: string;
  diagnosis: string;
  intervention: string;
  prognosis: string;
  slug: string;
}

const CASES: CaseStudy[] = [
  {
    id: 1,
    category: 'pe',
    categoryLabel: 'Private Equity / M&A',
    title: 'Post-Acquisition Integration & Risk Mitigation for $45M Manufacturing Portco',
    triage: 'Acquisition finalized with severe HR due diligence gaps, including high management turnover and historic, unresolved sexual harassment allegations against a VP.',
    diagnosis: 'Systemic failure of progressive discipline tracking, missing signed compliance handbooks, and direct conflict of interest in local HR manager reporting pipelines.',
    intervention: 'Deployed immediate HR Surgeons Audit framework; established third-party whistleblower hotlines; structured legally defensible progressive separation of toxic assets; trained first-time supervisors in difficult feedback protocols.',
    prognosis: 'Completely insulated sponsor from board liability; zero litigation escalations; management voluntary attrition dropped by 45% in 6 months, protecting portco EBITDA targets.',
    slug: 'pe-ebitda-protection'
  },
  {
    id: 2,
    category: 'healthcare',
    categoryLabel: 'Healthcare Operations',
    title: 'Board-Level Whistleblower Investigation for Outpatient Medical Network',
    triage: 'Whistleblower alert targeting clinical director alleging patient charting fraud, systemic discrimination, and intimidation of compliance staff.',
    diagnosis: 'Extreme conflict of interest. Internal HR felt intimidated and lacked certified credentials to run objective investigations targeting executives.',
    intervention: 'Invoked the Sovereign Board-Level Investigation Protocol; conducted multi-witness forensic interviews; delivered court-ready case files with direct, independent compliance evidence matrices.',
    prognosis: 'Board-level liability neutralized; clean transition of the clinical supervisor; compliance systems updated to Joint Commission standard with zero litigation.',
    slug: 'healthcare-regulatory-mediation'
  },
  {
    id: 3,
    category: 'saas',
    categoryLabel: 'SaaS / Tech Startup',
    title: 'Accountability Framework Design for Rapidly Scaling SaaS Org',
    triage: 'Rapid Series-A growth led to inexperienced engineer promotions; culture tanked resulting in extreme Glassdoor reviews and active retention risks for critical R&D staff.',
    diagnosis: 'Subjective Performance reviews (bureaucratic checkboxes) causing management resentment and complete lack of documented expectations.',
    intervention: 'Built complete Performance Management-in-a-Box system; designed metric-driven PIP guidelines; conducted live "Surgical Conversations" manager bootcamps.',
    prognosis: '90-day turnaround of leadership transparency; key developer retention rose to 98%; Glassdoor rating rose from 2.4 to 4.2.',
    slug: 'harassment-triage' // Let's use this slug or map it nicely.
  },
  {
    id: 4,
    category: 'device',
    categoryLabel: 'Medical Device',
    title: 'FDA-Regulated Team Performance Calibration & PIP Turnaround',
    triage: 'High conflict in R&D and QA testing divisions adjacent to strict FDA audits, threatening regulatory deadline delays.',
    diagnosis: 'Conflict-avoidant management delaying critical feedback, causing sudden, poorly documented separations and risk of retaliation claims.',
    intervention: 'Designed custom progressive discipline framework; audited file compliance for 120 employees; implemented daily performance feedback loops.',
    prognosis: 'Product calibration successfully cleared FDA audit; QA timelines accelerated by 3 weeks; zero compliance friction.',
    slug: 'healthcare-regulatory-mediation'
  }
];

export default function CaseStudies() {
  const [filter, setFilter] = useState<'all' | 'pe' | 'healthcare' | 'saas' | 'device'>('all');

  const filteredCases = filter === 'all' ? CASES : CASES.filter(c => c.category === filter);

  return (
    <section id="cases" className="w-full max-w-7xl mx-auto py-20 px-4 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="text-sm uppercase tracking-widest font-extrabold text-teal-400">Proven Clinical Records</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-white Outfit tracking-tight">
          Anonymized <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Case Files</span> & Outcomes
        </h3>
        <p className="text-slate-400 text-lg leading-relaxed font-medium">
          We treat human-risk mitigation with surgical precision. Explore the case histories of our real corporate intervention results.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {(['all', 'pe', 'healthcare', 'saas', 'device'] as const).map(item => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
                filter === item
                  ? 'bg-teal-500/10 border-teal-500/30 text-teal-400'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {item === 'all' && 'All Cases'}
              {item === 'pe' && 'Private Equity'}
              {item === 'healthcare' && 'Healthcare'}
              {item === 'saas' && 'SaaS / Tech'}
              {item === 'device' && 'Medical Device'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCases.map(item => (
          <div key={item.id} className="glass-panel rounded-3xl border border-slate-800/80 p-8 flex flex-col justify-between hover:border-slate-700 transition-all group bg-slate-950/40 hover:bg-slate-900/20">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-extrabold px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-teal-400 uppercase tracking-wider">
                  {item.categoryLabel}
                </span>
                <span className="text-slate-600 text-xs font-semibold">Case #{item.id}0{item.id}</span>
              </div>

              <h4 className="text-2xl font-bold text-slate-100 group-hover:text-white transition-colors Outfit leading-snug">
                {item.title}
              </h4>

              <div className="space-y-4 pt-2">
                {/* Clinical Structure */}
                <div className="space-y-1">
                  <span className="text-xs uppercase font-extrabold text-rose-400 tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Patient Triage Condition
                  </span>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.triage}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs uppercase font-extrabold text-amber-400 tracking-wider flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Clinical Diagnosis
                  </span>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.diagnosis}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs uppercase font-extrabold text-teal-400 tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Surgical Intervention
                  </span>
                  <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.intervention}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 flex justify-between items-end gap-6">
              <div className="space-y-1 font-medium">
                <span className="text-xs uppercase font-extrabold text-emerald-400 tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Prognosis & ROI
                </span>
                <p className="text-slate-300 text-sm font-medium leading-relaxed">{item.prognosis}</p>
              </div>
              <Link 
                href={`/case-studies/${item.slug}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-teal-400 group-hover:border-teal-500/20 transition-all shrink-0 cursor-pointer"
              >
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
