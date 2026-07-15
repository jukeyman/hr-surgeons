import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Zap, Check, GraduationCap, ShieldCheck, Target, MessageSquare, ArrowLeft, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'First-Time SaaS Leader Accountability Sprint | HR Surgeons',
  description: 'A 4-week intensive coaching cohort starting at $12,500. Transition engineering talent and technical founders into high-performing, accountable managers.',
};

export default function CoachingPage() {
  const syllabus = [
    {
      week: "Week 01",
      title: "The Sovereign Performance Framework",
      desc: "Establishing objective expectation benchmarks. We teach leaders how to eliminate subjective, emotion-driven reviews and draft performance scorecards aligned with corporate EBITDA and output milestones."
    },
    {
      week: "Week 02",
      title: "Surgical & Difficult Conversations",
      desc: "Live interactive roleplay bootcamps. We train leaders in the exact linguistic phrasing required to address underperformance, push past defensiveness, and build healthy employee accountability."
    },
    {
      week: "Week 03",
      title: "Legally Defensible Documentation",
      desc: "Drafting bulletproof Performance Improvement Plans (PIPs) and warning letters. Leaders master how to construct objective records that protect the company from wrongful-termination claims."
    },
    {
      week: "Week 04",
      title: "Cultural Alignment & Retention",
      desc: "Creating high-performing environments where key A-players want to perform and scale. Master performance calibrations and structured recognition loops that reduce regrettable churn."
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            High-Velocity SaaS Executive Standard
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight leading-tight">
            First-Time SaaS Leader <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Accountability Sprint</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
            A high-intensity 4-week cohort program designed to transition technical specialists, developers, and first-time founders into elite, risk-aware managers.
          </p>
        </div>
      </section>

      {/* CORE DETAIL VIEW */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: THE OFFER DETAILS */}
        <div className="lg:col-span-8 space-y-12">
          
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The Technical Manager Vulnerability</h2>
            <div className="text-slate-300 space-y-4 leading-relaxed font-medium text-sm md:text-base">
              <p>
                In high-velocity tech startups and modern healthcare systems, the most common promotion path is promoting your highest-performing individual contributor into a supervisor role. But coding or treating patients requires an entirely different cognitive toolkit than leading people.
              </p>
              <p>
                First-time supervisors are frequently conflict-avoidant. They delay addressing performance gaps until a team's productivity degrades, then issue sudden, undocumented, highly subjective PIPs. This delay is a severe legal vulnerability that invites active retaliation lawsuits and tanks Glassdoor ratings, ruining key recruiting advantages.
              </p>
              <p>
                Our **SaaS Leader Accountability Sprint** provides a fast, hands-on path to managerial competency. We do not teach generic academic theory; we equip new supervisors with highly practical, legally-tested feedback systems, documentation templates, and communication matrices.
              </p>
            </div>
          </div>

          {/* SYLLABUS GRID */}
          <div className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white Outfit">The 4-Week Cohort Syllabus</h2>
            <div className="space-y-4">
              {syllabus.map((item, index) => (
                <div key={index} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col sm:flex-row gap-6">
                  <div className="text-2xl font-black text-teal-400 Outfit sm:w-20 shrink-0">
                    {item.week}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white Outfit">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* HIGHLIGHTED BENEFITS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <div className="p-2 w-fit rounded-lg bg-teal-500/10 text-teal-400">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white Outfit">Zero Academic fluff</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                100% focused on immediate application. Managers practice live conflict mitigation, PIP reviews, and objective warning letters with experienced facilitators.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
              <div className="p-2 w-fit rounded-lg bg-teal-500/10 text-teal-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white Outfit">Sovereign Phrasing Matrices</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                We give leaders specific linguistic templates that neutralise defensive employee behaviors and align teams back to outcome metrics.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PRICING CARD & CTA */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950 border border-teal-500/30 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            {/* Ambient background light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400 font-bold">Outcome Packaging</span>
                <h3 className="text-2xl font-bold text-white Outfit">Leadership Sprint</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  A comprehensive 4-week manager capability cohort. Limited to 12 managers per sprint to ensure maximum roleplay time.
                </p>
              </div>

              <div className="border-t border-b border-slate-800 py-4 space-y-1">
                <span className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">FLAT PROGRAM COST</span>
                <div className="text-4xl font-extrabold text-white Outfit tracking-tight">
                  $12,500 <span className="text-lg text-slate-500 font-semibold">/ cohort</span>
                </div>
                <p className="text-slate-500 text-[10px] font-semibold">
                  *All-inclusive flat rate. Includes warning letter templates, digital handouts, and 30-day coaching checkout.
                </p>
              </div>

              <ul className="space-y-3 font-semibold text-xs text-slate-300 font-medium">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>2 Live manager feedback workshops</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Custom Performance warning templates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0" />
                  <span>Founder 1:1 strategic coaching check</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link 
                href="/contact"
                className="w-full py-4 rounded-xl font-bold bg-teal-500 text-white text-center flex items-center justify-center gap-2 hover:bg-teal-600 transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02]"
              >
                Reserve Cohort Sprint
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4 text-center">
            <span className="inline-flex items-center gap-1 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              Complete Legal Alignment
            </span>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              Our training models are built in alignment with multi-state labor standards and EEOC risk protocols, giving you peace of mind as your startup scales.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
