import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, TrendingUp, Zap, Check, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import Logo from '@/components/logo';

export const metadata: Metadata = {
  title: 'Strategic HR Protocols & Solutions | HR Surgeons',
  description: 'Outcome-based consulting models designed to mitigate risk and insulate boards from liability. Explore independent investigations, PE EBITDA retainers, and SaaS leadership sprints.',
};

export default function ServicesPage() {
  const protocols = [
    {
      title: "Sovereign Board-Level Investigations",
      tagline: "The Independent Investigator Protocol",
      description: "When allegations target a C-suite executive, board member, or senior leader, external independent neutrality is your single most important legal safeguard. We deliver complete, objective factual matrices.",
      href: "/services/investigations",
      icon: <Shield className="w-10 h-10 text-teal-400" />,
      pricing: "Starting at $9,500 flat fee",
      features: [
        "Digital communications & forensic audit",
        "Multi-round witness recorded interviews",
        "Certified independent fact reports",
        "Insulates Boards and Sponsors from direct liability",
        "1-hour executive board-room briefing"
      ],
      color: "from-teal-500/10 to-cyan-500/10 border-teal-500/20"
    },
    {
      title: "Fractional EBITDA Protection Retainers",
      tagline: "The Private Equity Operating Partner Retainer",
      description: "Fractional Employee Relations Director advisory specifically formulated for Private Equity operating partners looking to secure human capital risk, optimize deal margins, and protect portco EBITDA targets.",
      href: "/services/retainers",
      icon: <TrendingUp className="w-10 h-10 text-emerald-400" />,
      pricing: "Starting at $4,500/month retainer",
      features: [
        "Surgical ER Risk Audit of compliance policies",
        "Manager emergency advisory SLA response times",
        "Sovereign anonymous whistleblower hotline",
        "Active progressive discipline tracking & auditing",
        "Monthly Portfolio Human-Risk Scorecard reports"
      ],
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20"
    },
    {
      title: "SaaS Leader Accountability Sprints",
      tagline: "The Hyper-Growth Founder Management Cohort",
      description: "An intensive 4-week cohort sprint for SaaS and tech startups with young, first-time, or highly technical leaders. We transition engineering talent into highly capable, accountable team managers.",
      href: "/services/coaching",
      icon: <Zap className="w-10 h-10 text-cyan-400" />,
      pricing: "$12,500 flat program fee",
      features: [
        "Standard progressive discipline documentation",
        "Live interactive manager feedback workshops",
        "Custom Performance Warning and PIP templates",
        "Founder 1:1 strategic alignment coaching",
        "Calibration of performance review scorecards"
      ],
      color: "from-cyan-500/10 to-blue-500/10 border-cyan-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-6xl mx-auto text-center space-y-6 relative z-10">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Consulting Frameworks</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white Outfit tracking-tight">
            Our Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Surgical Protocols</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Forget standard billing models. We operate on predictable, high-impact flat-fee and retainer tiers engineered for serious private equity, healthcare, and enterprise sponsors.
          </p>
        </div>
      </section>

      {/* DETAILED SERVICE LISTINGS */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="space-y-12">
          {protocols.map((protocol, index) => (
            <div 
              key={index}
              className={`p-8 md:p-12 rounded-3xl bg-slate-900/30 border ${protocol.color} flex flex-col lg:flex-row gap-8 items-start justify-between hover:bg-slate-900/45 transition-colors group relative overflow-hidden`}
            >
              {/* Abstract decorative accent */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />
              
              <div className="space-y-6 lg:max-w-2xl">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
                    {protocol.icon}
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-teal-400 font-extrabold">{protocol.tagline}</span>
                    <h2 className="text-3xl font-extrabold text-white Outfit mt-1 group-hover:text-teal-300 transition-colors">
                      {protocol.title}
                    </h2>
                  </div>
                </div>

                <p className="text-slate-400 text-base md:text-lg leading-relaxed font-medium">
                  {protocol.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {protocol.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300 font-medium">
                      <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-80 lg:shrink-0 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between relative z-10 mt-6 lg:mt-0">
                <div className="space-y-2">
                  <span className="text-slate-500 text-xs uppercase font-extrabold tracking-widest">Pricing Structure</span>
                  <div className="text-2xl font-extrabold text-white Outfit tracking-tight">
                    {protocol.pricing.split(' starting')[0]}
                  </div>
                  <p className="text-slate-400 text-xs font-semibold">
                    {protocol.pricing.includes('starting') ? '*Starting scale. Inquire for tailored project bids.' : 'Standard flat rate per cohort.'}
                  </p>
                </div>

                <div className="pt-6">
                  <Link 
                    href={protocol.href}
                    className="w-full py-3 rounded-xl font-bold bg-teal-500 hover:bg-teal-600 text-white text-center flex items-center justify-center gap-2 transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02]"
                  >
                    View Protocol Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE HR SURGEONS */}
      <section className="py-20 border-t border-slate-900 bg-slate-950/30">
        <div className="max-w-5xl mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Our Surgical Standards</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white Outfit tracking-tight">
              A Scientific Approach to <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Human Risk</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
            <div className="space-y-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-teal-400" />
                <h4 className="font-bold text-white text-lg Outfit">Complete Sovereign Immunity</h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                Our workplace investigations operate under a completely independent protocol. We are not internal advocates or conflict-avoidant administrators; we provide neutral, objective factual matrices that insulate boards and general counsels.
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-teal-400" />
                <h4 className="font-bold text-white text-lg Outfit font-bold">Outcome & EBITDA Centric</h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">
                We design our consulting agreements to directly protect operational margins. From structured performance improvement timelines to high-velocity leadership alignment, we keep your EBITDA and deal theses protected.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
