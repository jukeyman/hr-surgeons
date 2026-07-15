"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, HeartPulse, FileText, CheckCircle, Calendar } from 'lucide-react';
import Logo from '@/components/logo';

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] font-sans antialiased selection:bg-teal-500 selection:text-white">
      {/* FIXED NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link href="/">
            <Logo variant="text-only" />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-12 px-4 md:px-8 overflow-hidden bg-radial-gradient">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest">
            <HeartPulse className="w-4 h-4" />
            Healthcare, Joint Commission & HIPAA Hardened
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white Outfit">
            Regulatory & HIPAA Compliance Mandate
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-semibold uppercase tracking-wider">
            Sovereign Standards for Healthcare Systems, PE Portfolios & Clinical Operations
          </p>
        </div>
      </section>

      {/* CONTENT AREA */}
      <section className="py-8 pb-24 px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-slate-800/80 p-8 md:p-12 space-y-12 bg-slate-950/60 text-slate-300 leading-relaxed text-sm md:text-base">
          
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2 flex items-center gap-3">
              <Shield className="w-6 h-6 text-teal-400" />
              1. Boutique Compliance Operations & Advisory
            </h2>
            <p>
              In specialized, high-stakes sectors like healthcare clinical systems, medical device operations, pharmaceuticals, and multi-state SaaS organizations, HR compliance is not simply about keeping policies in a binder. It is a critical risk layer that directly impacts valuation, Joint Commission accreditation, and federal licensing.
            </p>
            <p>
              Under the veteran leadership of **Nichelle Shillingford**, Human Resource Surgeons LLC provides specialized HR regulatory reviews, audit mitigations, and compliance scaffolding to identify vulnerability spikes before they trigger EEOC charges, Department of Labor audits, or whistleblower lawsuits.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2 flex items-center gap-3">
              <HeartPulse className="w-6 h-6 text-rose-400" />
              2. Healthcare Specialty & HIPAA Alignment
            </h2>
            <p>
              Healthcare institutions operate in an incredibly complex human resources web—balancing clinician fatigue, shift differentials, strict nursing ratios, state licensing validations, and patient care standards. We specialize in managing clinical employee relations conflicts with high-precision expertise:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Patient-Clinician Boundary Investigations</strong>: Handling highly sensitive clinician code-of-conduct or patient safety complaint reviews with meticulous, objective precision.</li>
              <li><strong>HIPAA Safe-Harbor Information Protection</strong>: Our workplace investigation tools, transcription databases, and audit repositories fully align with the Health Insurance Portability and Accountability Act (HIPAA). When investigating complaints that touch patient-care files or clinician schedules, we operate under active Business Associate Agreements (BAAs) to guarantee absolute PHI isolation.</li>
              <li><strong>Joint Commission (TJC) Human Resource Readiness</strong>: We align clinical performance appraisal models, medical-staff boundary reviews, and credential verification procedures with active Joint Commission guidelines.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2 flex items-center gap-3">
              <FileText className="w-6 h-6 text-cyan-400" />
              3. Core Employment Regulations Addressed
            </h2>
            <p>
              We harden client organizations against systemic risks stemming from core federal, state, and local employment law frameworks:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                <h3 className="font-bold text-white mb-1.5 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400" /> FLSA Audit Shielding
                </h3>
                <p className="text-xs text-slate-400">Reviewing clinician shift rotations, misclassification hazards (exempt vs. non-exempt), dynamic overtime calculations, and multi-facility wage adjustments.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                <h3 className="font-bold text-white mb-1.5 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400" /> Title VII & Harassment Defense
                </h3>
                <p className="text-xs text-slate-400">Conducting independent, objective investigations of senior management behavior to insulate the board and establish solid defenses against liability.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                <h3 className="font-bold text-white mb-1.5 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400" /> FMLA & ADA Administration
                </h3>
                <p className="text-xs text-slate-400">Calibrating complex medical leave requests, interactive ADA accommodation frameworks, and mitigating wrongful termination risks for leave-eligible workers.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800">
                <h3 className="font-bold text-white mb-1.5 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-400" /> EEOC Charge Navigation
                </h3>
                <p className="text-xs text-slate-400">Assisting in compiling thorough investigation logs, factual timeline summaries, and positional statements to support corporate legal defense counselors.</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2 flex items-center gap-3">
              <Shield className="w-6 h-6 text-teal-400" />
              4. Proactive & Strategic Risk Management
            </h2>
            <p>
              Our primary objective is to address organizational conflicts *before* they turn into costly legal battles. By utilizing the proprietary analytical models of the Workplace HR Risk Scorecard, we perform early-stage, proactive risk scans of performance appraisal structures, manager accountability gaps, and employee relations complaints.
            </p>
            <p>
              This proactive approach gives executive leadership, Private Equity sponsors, and operations directors a clear, analytical visualization of systemic risks—enabling them to take quick corrective actions before external regulatory agencies intervene.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row gap-6 items-center justify-between">
            <div className="text-slate-400 text-xs text-center sm:text-left">
              <p>Human Resource Surgeons LLC</p>
              <p>Email: compliance@hrsurgeons.com | Tel: 972-921-0133</p>
            </div>
            <Link
              href="https://linkinbio.rickjefferson.com/"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors flex items-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10"
            >
              <Calendar className="w-4 h-4" />
              Book Diagnostic Call
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 px-4 text-center text-xs text-slate-500 font-semibold">
        <p>© 2026 HR Surgeons. All Rights Reserved. Branded for Rick Jefferson | RJ Business Solutions.</p>
      </footer>
    </div>
  );
}
