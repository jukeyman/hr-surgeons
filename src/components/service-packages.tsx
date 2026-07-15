"use client";

import React from 'react';
import { Check, Shield, TrendingUp, Zap, Star, ArrowRight } from 'lucide-react';

export default function ServicePackages() {
  return (
    <section id="services" className="w-full max-w-7xl mx-auto py-20 px-4 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 className="text-sm uppercase tracking-widest font-extrabold text-teal-400">Premium Surgical Tiers</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-white Outfit tracking-tight">
          Outcome-Based <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Consulting Solutions</span>
        </h3>
        <p className="text-slate-400 text-lg leading-relaxed">
          Forget basic hourly billing. We provide high-impact, board-ready packaging with transparent outcomes that align with your organizational goals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Tier 1 */}
        <div className="glass-panel rounded-3xl border border-slate-800 p-8 flex flex-col justify-between hover:border-slate-700 transition-all bg-slate-950/40">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">Investigation Protocol</h4>
                <p className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">Independent Sovereign Model</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              Fully independent, third-party workplace investigation protocol to insulate the Board, General Counsel, and PE Sponsors from liability during serious employee claims.
            </p>

            <div className="border-t border-b border-slate-800 py-4 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">$9,500</span>
              <span className="text-slate-500 font-semibold text-sm">/ starting flat fee</span>
            </div>

            <ul className="space-y-3.5">
              {[
                'Digital communications & evidence audit',
                'Multi-round witness recorded interviews',
                'Certified factual findings matrix',
                'Independent legally defensible report',
                '1-hour board-level executive briefing',
                'Remediation & post-investigation timeline'
              ].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8">
            <a
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-xl font-bold bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 border border-slate-800"
            >
              Order Protocol Service
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Tier 2 */}
        <div className="glass-panel-teal rounded-3xl border border-teal-500/30 p-8 flex flex-col justify-between hover:border-teal-500/50 transition-all bg-teal-950/10 relative">
          <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-teal-500 text-white font-bold text-xs uppercase tracking-widest border border-teal-400/20">
            Recommended
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">EBITDA Retainer</h4>
                <p className="text-teal-400 text-xs uppercase font-extrabold tracking-wider">Strategic Portfolio Partner</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              Ongoing fractional Employee Relations Director support for Private Equity firms looking to protect deal margins and manage human risk in multi-state portfolios.
            </p>

            <div className="border-t border-b border-teal-500/20 py-4 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">$4,500</span>
              <span className="text-slate-400 font-semibold text-sm">/ month retainer</span>
            </div>

            <ul className="space-y-3.5">
              {[
                'Surgical ER Risk Audit of policies',
                'Manager SOS emergency advisory SLA',
                'Active progressive discipline audit',
                'Secure anonymous whistleblower hotline',
                'Monthly Portfolio Risk Scorecards',
                'Up to 12 consultation hours/month'
              ].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8">
            <a
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10"
            >
              Partner with Us
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Tier 3 */}
        <div className="glass-panel rounded-3xl border border-slate-800 p-8 flex flex-col justify-between hover:border-slate-700 transition-all bg-slate-950/40">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg">Leadership Sprint</h4>
                <p className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">Accountability Cohort</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed">
              A highly-intensive 4-week cohort sprint designed for SaaS founders and healthcare systems with young, first-time, or technical leaders.
            </p>

            <div className="border-t border-b border-slate-800 py-4 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-white tracking-tight">$12,500</span>
              <span className="text-slate-500 font-semibold text-sm">/ flat program fee</span>
            </div>

            <ul className="space-y-3.5">
              {[
                'Standard progressive discipline framework',
                '2 Live manager feedback workshops',
                'Custom performance Warning letter templates',
                'Founder 1:1 strategic advisory coaching',
                'Calibration of rating review scorecards',
                '30-day post-training implementation check'
              ].map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8">
            <a
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-xl font-bold bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 border border-slate-800"
            >
              Deploy Cohort Sprint
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
