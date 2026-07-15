"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, ChevronDown, Check, Menu, X, Calendar, Phone, HelpCircle, Users, ExternalLink, ArrowRight, Award } from 'lucide-react';
import JsonLd from '@/components/json-ld';
import HrRiskScorecard from '@/components/hr-risk-scorecard';
import ServicePackages from '@/components/service-packages';
import CaseStudies from '@/components/case-studies';
import Logo from '@/components/logo';

export default function MainPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "When should a company hire an independent external investigator?",
      a: "A company should hire an independent external investigator in four critical scenarios: (1) Executive Misconduct: When allegations target a C-suite executive, board member, or senior leader. (2) Conflict of Interest: When the internal HR department has close ties to the accused or accuser. (3) Complex Whistleblower Claims: High-stakes fraud, regulatory, or safety violations. (4) Litigation Threat: When a lawsuit is imminent and the Board of Directors needs a legally defensible, objective record."
    },
    {
      q: "How does employee relations consulting protect private equity EBITDA?",
      a: "Employee relations consulting protects private equity portfolio company EBITDA by: (1) Preventing Litigation Losses: Avoiding high-ticket ($100k+) wrongful termination, retaliation, and harassment settlements. (2) Reducing Attrition Costs: Retaining key engineering, medical, or executive talent during stressful integration phases. (3) Accelerating Accountability: Moving underperforming employees through structured, legal-defensible PIP cycles to hit execution targets faster."
    },
    {
      q: "How do you write a legally defensible Performance Improvement Plan (PIP)?",
      a: "To ensure a Performance Improvement Plan (PIP) is legally defensible, companies must follow five rules: (1) Objective Metrics: Focus on measurable, documented underperformance (not subjective attitudes). (2) Clear Support: Detail the exact support and resources the company will provide to help the employee improve. (3) Reasonable Timeline: Provide a fair window (typically 30, 60, or 90 days) for improvement. (4) Consequences Warning: Explicitly state that failure to meet targets may result in termination of employment. (5) No Retaliation Proof: Verify that the PIP is not adjacent to a whistleblower event or medical leave request."
    },
    {
      q: "What is your hourly rate for specialized employee relations consulting?",
      a: "Our rate for specialized Employee Relations consulting ranges from $250 to $350 per hour. However, for maximum predictability and alignment of objectives, we strongly recommend our outcome-based project models, such as our flat-fee Workplace Investigations starting at $9,500, or our monthly Portfolio EBITDA Retainer starting at $4,500/month."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(prev => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] font-sans antialiased selection:bg-teal-500 selection:text-white">
      <JsonLd />

      {/* FIXED NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo variant="text-only" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
            <a href="#scorecard" className="hover:text-teal-400 transition-colors">Risk Scorecard</a>
            <a href="#services" className="hover:text-teal-400 transition-colors">Services</a>
            <a href="#founder" className="hover:text-teal-400 transition-colors">Meet the Founder</a>
            <a href="#cases" className="hover:text-teal-400 transition-colors">Case Files</a>
            <a href="#faq" className="hover:text-teal-400 transition-colors">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors flex items-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Book Diagnostic
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-slate-800/80 px-6 py-8 space-y-6 flex flex-col absolute top-20 left-0 right-0 bg-[#090D16]/95">
            <a
              href="#scorecard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              Risk Scorecard
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#founder"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              Meet the Founder
            </a>
            <a
              href="#cases"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              Case Files
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-bold text-slate-300 hover:text-white transition-colors"
            >
              FAQ
            </a>
            <a
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="py-3.5 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors text-center border border-teal-400/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Book Diagnostic
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-20 px-4 md:px-8 overflow-hidden bg-radial-gradient">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest">
            <Shield className="w-4 h-4" />
            Surgical Human-Risk Mitigation
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] Outfit max-w-5xl mx-auto">
            Surgical Employee Relations & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 glow-text-teal">Workplace Investigations</span>
          </h1>

          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl mx-auto">
            We diagnose and fix the critical human-risk liabilities hiding in your portfolio acquisitions and corporate infrastructure—protecting your EBITDA, reducing voluntary attrition, and insulating sponsors from liability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#scorecard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white transition-colors flex items-center justify-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10 cursor-pointer"
            >
              Analyze Your HR Risk
              <ChevronDown className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Core Services
            </a>
          </div>

          {/* Differentiators list */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-16 text-left">
            {[
              { title: "20+ Years Experience", desc: "Corporate HR & ER Leadership" },
              { title: "Board-Level Defensible", desc: "Sovereign investigation reports" },
              { title: "Outcome-Driven Tiers", desc: "Flat-fees, zero billing-leakages" },
              { title: "PE-Backed Specialists", desc: "EBITDA & deal margin protection" }
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-950/40 border border-slate-800/80 space-y-1 hover:border-slate-700 transition-colors">
                <div className="text-teal-400 font-extrabold text-lg flex items-center gap-1.5 Outfit">
                  <Check className="w-4 h-4 text-emerald-500" />
                  {item.title}
                </div>
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCORECARD INTERACTIVE FORM */}
      <section id="scorecard" className="py-20 border-t border-slate-900/60 bg-slate-950/20">
        <HrRiskScorecard />
      </section>

      {/* CORE OUTCOME SERVICES */}
      <section id="services" className="py-20 border-t border-slate-900/60">
        <ServicePackages />
      </section>

      {/* NEW SECTION: MEET THE FOUNDER */}
      <section id="founder" className="py-24 border-t border-slate-900/60 bg-slate-950/30 relative overflow-hidden scroll-mt-24">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Biography visual left block */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative group mx-auto max-w-sm lg:max-w-none">
                {/* Glowing border accent */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl blur-md opacity-25 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Sage Green styled visual representation */}
                <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 overflow-hidden flex flex-col items-center justify-center min-h-[380px]">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#9ec3be]/10 rounded-full blur-3xl pointer-events-none" />
                  
                  {/* Founder Visual Badge / Monogram format matching serif brand */}
                  <div className="w-32 h-32 rounded-full bg-[#9ec3be] flex items-center justify-center mb-6 shadow-xl border-4 border-slate-950">
                    <span className="Cormorant text-5xl font-normal text-[#2a5c5d] select-none">
                      NS
                    </span>
                  </div>
                  
                  <Logo variant="sage-block" className="scale-90 opacity-90 hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="mt-6 text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5" />
                      20+ Year Veteran
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Biography text right block */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-sm uppercase tracking-widest font-extrabold text-teal-400">Principal Specialist</span>
                <h3 className="text-4xl md:text-5xl font-extrabold text-white Outfit tracking-tight">
                  Nichelle Shillingford
                </h3>
                <p className="text-slate-400 text-lg font-semibold border-l-2 border-teal-500 pl-4 italic">
                  Founder & Principal, Human Resource Surgeons LLC
                </p>
              </div>

              <div className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base">
                <p>
                  Most HR consultants focus primarily on basic administrative compliance. At Human Resource Surgeons LLC, we take a fundamentally different approach. We believe that critical workforce issues should be addressed strategically and decisively before they turn into costly legal battles.
                </p>
                
                {/* Verbatim differentiator statement in a beautiful callout */}
                <div className="p-6 rounded-2xl bg-[#9ec3be]/5 border border-[#9ec3be]/10 text-slate-200">
                  <p className="font-semibold text-teal-400 text-xs uppercase tracking-wider mb-2">How We Differ:</p>
                  <p className="italic font-medium text-slate-300">
                    &ldquo;Most HR consultants focus on compliance. I help leaders address employee relations issues before they become legal issues, coach managers to improve performance and accountability, and create cultures where employees want to stay and perform at their best. I possess 20+ years of HR leadership, employee relations, performance management, and engagement experience and can often quickly diagnose and provide effective solutions.&rdquo;
                  </p>
                </div>

                <p>
                  Our work is tailored specifically for Board-level directors, Private Equity operating partners, and clinical executives who require high-precision diagnostics, independent neutral workplace investigation reports, and scalable manager accountability sprints.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="tel:+19729210133"
                  className="px-6 py-3 rounded-xl font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  Direct line: 972-921-0133
                </a>
                <a
                  href="https://linkinbio.rickjefferson.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-all flex items-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10"
                >
                  Book 1:1 Diagnostic Call
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CLINICAL CASE STUDIES */}
      <section id="cases" className="py-20 border-t border-slate-900/60 bg-slate-950/20">
        <CaseStudies />
      </section>

      {/* FAQ SECTION (AEO KEYWORD TARGETING) */}
      <section id="faq" className="w-full max-w-4xl mx-auto py-20 px-4 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm uppercase tracking-widest font-extrabold text-teal-400">Search FAQ Directory</h2>
          <h3 className="text-4xl font-extrabold text-white Outfit tracking-tight">
            Answer Engine <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Optimizations</span>
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our responses are structured to provide immediate, definitive, and authoritative value to corporate partners and crawlers alike.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex justify-between items-center text-left font-bold text-lg md:text-xl text-slate-100 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 Outfit">
                  <HelpCircle className="w-5 h-5 text-teal-400 shrink-0" />
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 transition-transform duration-300 shrink-0 ${
                    activeFaq === i ? 'rotate-180 text-teal-400' : ''
                  }`}
                />
              </button>
              {activeFaq === i && (
                <p className="mt-4 text-slate-400 text-sm md:text-base leading-relaxed pl-8 border-l-2 border-teal-500/20 transition-all duration-300">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER & CTA */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-slate-800 pb-12 mb-12">
          
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <Logo variant="text-only" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Helping leaders build accountability, engagement, and high-performing teams with certified corporate-risk mitigation and strategic diagnostic assessments.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-slate-500 text-sm font-semibold">
              <a href="tel:+19729210133" className="hover:text-white flex items-center gap-1.5 transition-colors">
                <Phone className="w-4 h-4 text-teal-400" />
                972-921-0133
              </a>
              <span className="hidden sm:inline">•</span>
              <a
                href="https://www.linkedin.com/company/104843947/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white flex items-center gap-1.5 transition-colors"
              >
                LinkedIn Page
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h5 className="font-bold text-white text-sm uppercase tracking-wider">Service Sectors</h5>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#cases" className="hover:text-white transition-colors">Private Equity Portfolios</a></li>
              <li><a href="#cases" className="hover:text-white transition-colors">Healthcare & Clinical Networks</a></li>
              <li><a href="#cases" className="hover:text-white transition-colors">Medical Device Companies</a></li>
              <li><a href="#cases" className="hover:text-white transition-colors">SaaS & Technology Startups</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h5 className="font-bold text-white text-sm uppercase tracking-wider">Strategic Solutions</h5>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">Board workplace investigations</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Portco EBITDA retainer services</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Leadership accountability coaching</a></li>
              <li><a href="#scorecard" className="hover:text-white transition-colors">Workplace HR Risk scorecard</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-semibold">
          <p>© 2026 HR Surgeons. All Rights Reserved. Branded for Rick Jefferson | RJ Business Solutions.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/compliance" className="hover:text-white transition-colors">Regulatory & HIPAA Compliance</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
