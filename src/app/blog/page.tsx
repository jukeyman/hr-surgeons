import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'ER Case Files & Insights | HR Surgeons',
  description: 'Read high-stakes employee relations articles, board-room compliance guidebooks, EBITDA risk mitigations, and progressive discipline advice from HR Surgeons.',
};

export default function BlogPage() {
  const posts = [
    {
      title: "Why Generalist HR Consultants Fail at Board-Level Investigations",
      desc: "Relying on administrative compliance providers or in-house generalists when investigating C-suite misconduct creates critical structural conflicts. Discover why true third-party neutrality is non-negotiable.",
      date: "Jul 15, 2026",
      readTime: "6 min read",
      category: "Investigations Protocol",
      slug: "investigation-neutrality"
    },
    {
      title: "EBITDA Protection: Managing Human Capital Liability Post-Acquisition",
      desc: "PE sponsors often inherit severe, invisible labor code non-compliance during control transactions. This strategic briefing explores auditing and standardising ER lines across new acquisitions.",
      date: "Jul 10, 2026",
      readTime: "8 min read",
      category: "Private Equity",
      slug: "ebitda-protection"
    },
    {
      title: "Surgical Progressive Discipline: How to Terminate Underperforming Assets Legally",
      desc: "Conflict-avoidant supervisors delay addressing performance gaps until a crisis occurs. We break down the exact documented templates and timeline scorecards required to execute defensible separations.",
      date: "Jun 28, 2026",
      readTime: "5 min read",
      category: "Manager Accountability",
      slug: "progressive-discipline"
    },
    {
      title: "The Whistleblower Checklist: Board Room Guidelines for Multi-State Compliance",
      desc: "How general counsels can design, launch, and manage secure anonymous whistleblower channels that satisfy Joint Commission, federal, and state regulatory guidelines without disrupting daily care.",
      date: "Jun 14, 2026",
      readTime: "7 min read",
      category: "Regulatory Standards",
      slug: "whistleblower-checklist"
    }
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">ER Case Files</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white Outfit tracking-tight">
            Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Boardroom Briefings</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Read expert research briefings on human risk mitigation, compliance audits, progressive discipline frameworks, and boardroom governance.
          </p>
        </div>
      </section>

      {/* POSTS GRID */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post, index) => (
            <div 
              key={index}
              className="p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="text-teal-400 uppercase tracking-wider font-extrabold">{post.category}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-100 group-hover:text-white transition-colors Outfit leading-snug">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                  {post.desc}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80">
                <Link 
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-400 hover:text-teal-300 transition-colors uppercase tracking-wider"
                >
                  Request Briefing Copies
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPLIANCE DISCLOSURE */}
      <section className="py-20 border-t border-slate-900 bg-slate-950/40 text-center px-4">
        <div className="max-w-3xl mx-auto space-y-6 p-8 rounded-3xl bg-slate-900/40 border border-slate-800/60 flex flex-col items-center">
          <BookOpen className="w-10 h-10 text-teal-400 mb-2" />
          <h2 className="text-xl md:text-2xl font-bold text-white Outfit">
            Want to Subscribe to our Private Executive Briefings?
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl font-medium">
            Get monthly anonymized Employee Relations briefings, regulatory updates, and case file breakdowns sent directly to your corporate inbox.
          </p>
          <div className="pt-4">
            <Link 
              href="/contact"
              className="px-6 py-3 rounded-xl font-bold bg-teal-500 hover:bg-teal-600 text-white transition-colors border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.01]"
            >
              Request Briefing Enrolment
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
