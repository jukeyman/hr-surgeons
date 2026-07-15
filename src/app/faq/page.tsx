import React from 'react';
import { Metadata } from 'next';
import { HelpCircle, ArrowRight, ShieldCheck, HelpCircle as HelpIcon } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Executive ER Frequently Asked Questions | HR Surgeons',
  description: 'Understand the legal, operational, and structural advantages of independent investigations, fractional ER partners, and first-time manager calibrations.',
};

// FAQ Schema for SGE / AEO / Rich Snippet Optimization
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Why shouldn't internal HR run investigations on C-suite or senior executives?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Internal HR professionals report directly up the chain of command, which means they ultimately report to the executives being accused of wrongdoing. This creates an immediate, structural conflict of interest. Plaintiff attorneys easily exploit this in deposition hearings, arguing that the internal investigation was inherently biased and conflict-avoidant. An independent, sovereign third-party like HR Surgeons LLC insulates the board by compiling an objective, neutral factual record."
      }
    },
    {
      "@type": "Question",
      "name": "How does a Fractional Employee Relations retainer protect portco EBITDA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Human capital risk is a major source of EBITDA erosion. An unexpected harassment claim, EEOC citation, or misclassified-worker class action can consume hundreds of thousands of dollars in litigation fees and distraction. Our Fractional ER Retainer standardizes progressive discipline, audits employee handbooks, maintains secure whistleblower channels, and provides sub-2-hour SLA response times to prevent compliance issues from escalating into expensive court battles."
      }
    },
    {
      "@type": "Question",
      "name": "What is the difference between general compliance consulting and HR Surgeons?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Most general HR consultants focus purely on administrative compliance—running payroll, filing forms, and setting up benefits. HR Surgeons LLC is a specialized, strategic partner. We address high-risk employee relations issues, coach managers to build real progressive accountability, and run objective, board-level workplace investigations to insulate entities from liability before issues turn into public, brand-damaging lawsuits."
      }
    }
  ]
};

export default function FaqPage() {
  const faqs = [
    {
      q: "Why shouldn't our internal HR run investigations on C-suite or senior executives?",
      a: "Internal HR professionals report directly up the chain of command, meaning they ultimately report to the very executives they are investigating. This creates a direct, structural conflict of interest. Plaintiff attorneys readily exploit this in depositions, claiming the investigation was biased, protective, or conflict-avoidant. Retaining an independent, credentialed third-party like HR Surgeons LLC compiles an objective factual record that completely insulates the Board of Directors, general counsel, and PE sponsors from shareowner derivative suits."
    },
    {
      q: "How does a Fractional Employee Relations partner protect portfolio EBITDA?",
      a: "Unmanaged employee relations issues represent a severe vulnerability to portfolio margins. An unexpected sexual harassment claim, an unmanaged EEOC charge, or a misclassified-worker wage-and-hour claim can consume hundreds of thousands of dollars in legal fees and executive distraction. Our Fractional ER Retainer establishes standardized progressive discipline tracks, audits handbook policy gaps across portfolio assets, manages whistleblower reports, and provides sub-2-hour manager emergency SLAs to contain human capital risks before they impact EBIDTA targets or transaction timelines."
    },
    {
      q: "What is the timeline of the Sovereign independent investigation protocol?",
      a: "A typical independent investigation is completed within 14 to 21 days from retainer execution. This includes: Phase 1 (Intake & legal framing/evidence preservation), Phase 2 (Forensic evidence and messaging audits), Phase 3 (Multi-round digitally-recorded witness interviews), and Phase 4 (Filing of a certified factual findings report and a 1-hour board-room executive brief)."
    },
    {
      q: "How does the First-Time SaaS Leader Accountability Sprint work?",
      a: "The Sprint is an intensive, 4-week cohort training program designed specifically for tech startups, healthcare providers, and scaling startups with young, first-time, or highly technical leaders. We transition developers and clinical leads into risk-aware, capable managers. The curriculum focuses on objective goal-setting, mastering difficult progressive discipline conversations, drafting bulletproof performance warnings, and calibration of employee ratings to eliminate subjective liabilities."
    },
    {
      q: "Is HR Surgeons a general compliance outsourcing agency?",
      a: "No. General HR outsourcing agencies focus on administrative, transactional services like payroll, benefits administration, and onboarding templates. HR Surgeons LLC is a boutique strategic advisory practice specializing purely in human risk containment, high-stakes workplace investigations, executive conflict resolution, and manager accountability development. We handle the complex employee relations issues that standard HR agencies are not credentialed or positioned to resolve."
    }
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* FAQ Schema Injector */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HEADER HERO */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Boardroom Answers</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white Outfit tracking-tight">
            Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Strategic Queries</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Understand the structural, operational, and legal logic of independent investigations and fractional Employee Relations partnerships.
          </p>
        </div>
      </section>

      {/* FAQ ACCORDION ACCENT */}
      <section className="py-16 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/80 hover:border-slate-700 transition-colors space-y-3"
            >
              <h3 className="text-lg md:text-xl font-bold text-slate-100 Outfit flex items-start gap-3 leading-snug">
                <HelpIcon className="w-5 h-5 text-teal-400 shrink-0 mt-1" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed pl-8 font-medium">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CONCIERGE */}
      <section className="py-20 border-t border-slate-900 bg-slate-950/40 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Still Have Questions?</span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-white Outfit tracking-tight">
            Connect Directly with our Sovereign <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Concierge Intake</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed font-medium">
            Contact us under complete confidentiality to triage your active corporate challenges or schedule a structured portfolio audit review.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/contact"
              className="px-6 py-3.5 rounded-xl font-bold bg-teal-500 hover:bg-teal-600 text-white transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02]"
            >
              Schedule Confidential Intake
            </Link>
            <a 
              href="tel:972-921-0133"
              className="px-6 py-3.5 rounded-xl font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              Direct Line: 972-921-0133
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
