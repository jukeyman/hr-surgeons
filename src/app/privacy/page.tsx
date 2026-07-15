"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield, Lock, Calendar } from 'lucide-react';
import Logo from '@/components/logo';

export default function PrivacyPage() {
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
            <Lock className="w-4 h-4" />
            Sovereign Trust & Data Isolation
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white Outfit">
            Privacy & Information Protection Policy
          </h1>
          <p className="text-slate-400 text-sm md:text-base font-semibold uppercase tracking-wider">
            Last Updated: July 15, 2026 | Human Resource Surgeons LLC
          </p>
        </div>
      </section>

      {/* CONTENT AREA */}
      <section className="py-8 pb-24 px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl border border-slate-800/80 p-8 md:p-12 space-y-8 bg-slate-950/60 text-slate-300 leading-relaxed text-sm md:text-base">
          
          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              1. Our Unwavering Commitment to Privacy
            </h2>
            <p>
              At Human Resource Surgeons LLC, we understand that employee relations disputes, board-level executive misconduct reports, and regulatory compliance audits are matters of extreme corporate and personal sensitivity. We treat the transmission of all client, whistleblower, and witness information with sovereign, enterprise-grade security protocols. 
            </p>
            <p>
              This Privacy & Information Protection Policy outlines how we collect, safeguard, isolate, and manage digital evidence, personal identifiers, and corporate records received on HRSurgeons.com and during our active professional consultation engagements.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              2. Whistleblower Anonymity & Witness Shield Guidelines
            </h2>
            <p className="font-semibold text-teal-400">
              Our Primary Operational Rule: We never disclose the identity of anonymous whistleblower submissions or confidential witness interview testimonies unless required by strict judicial subpoena or explicitly authorized in writing by the reporting individual.
            </p>
            <p>
              Whistleblower and witness records are kept on isolated, encrypted storage units completely separate from client administration databases. During independent, third-party investigations, we implement secure multi-round witness interview protocols with military-grade encryption keys (AES-256) to ensure complete digital containment of interview recordings, transcription transcripts, and evidence logs.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              3. Data Collected on Our Platform
            </h2>
            <p>
              When utilizing our digital diagnostics (such as the Workplace HR Risk Scorecard) or scheduling diagnostic consultations, we collect:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>Executive & Organization Metadata</strong>: Name, title, corporate email address, telephone contact number, industry type, and general employee volume scale.</li>
              <li><strong>Diagnostic HR Risk Inputs</strong>: Your responses to the 15 compliance, manager effectiveness, and culture diagnostic indicators. These values are processed dynamically on the edge to calculate estimated litigation liabilities and areas of systemic friction.</li>
              <li><strong>Log Files & Web Analytics</strong>: IP address, general geographic region, browser configuration, and session referral logs to optimize our Answer Engine Optimization (AEO) indexing.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              4. Complete Data Isolation & Non-Share Guarantee
            </h2>
            <p>
              Unlike standard software-as-a-service platforms, Human Resource Surgeons LLC does not sell, trade, monetize, or lease your organizational HR diagnostic profiles, employee counts, or contact data to third-party ad networks, marketing brokers, or external agencies.
            </p>
            <p>
              The inputs entered into our Workplace HR Risk Scorecard are stored securely to prepare specialized diagnostic briefs for your 1:1 call with Nichelle Shillingford and are never shared with external databases.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              5. HIPAA & Healthcare Portfolio Safeguards
            </h2>
            <p>
              For clients in our **Healthcare Operations** and **Medical Device** service tracks, our information protocols align strictly with the Health Insurance Portability and Accountability Act of 1996 (HIPAA) standards. Any investigation or consulting record containing Protected Health Information (PHI) is isolated under strict HIPAA compliance rules, including restricted team-access gates, encrypted file transmissions, and automatic access logging.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              6. Digital Evidence Retention & Purge Protocols
            </h2>
            <p>
              Following the conclusion and delivery of a certified independent investigation report or the termination of a monthly Private Equity Portfolio Retainer, all raw evidence records, witness recording sessions, and employee file directories are archived under strict retention rules.
            </p>
            <p>
              Upon written instruction from a client's General Counsel or pursuant to pre-negotiated SOW conditions, we execute certified **Sovereign Purge Protocols** to completely overwrite and destroy electronic witness tapes and raw investigative assets across all primary servers and secure backup vaults.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-white Outfit border-b border-slate-800 pb-2">
              7. Security Audits & Technical Controls
            </h2>
            <p>
              Our web services employ advanced Secure Socket Layer (SSL/TLS) encryption, strict firewall rules (Cloudflare WAF + DDoS shielding), rate-limiting safeguards, and token-based OAuth gates. We regularly run vulnerability scans to guarantee absolute defense against malicious penetration attempts.
            </p>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row gap-6 items-center justify-between">
            <div className="text-slate-400 text-xs text-center sm:text-left">
              <p>Human Resource Surgeons LLC</p>
              <p>Email: privacy@hrsurgeons.com | Tel: 972-921-0133</p>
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
