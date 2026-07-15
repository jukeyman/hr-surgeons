"use client";

import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Download, Calendar, ArrowRight, ArrowLeft, RefreshCw, Layers, Users, Zap, Briefcase } from 'lucide-react';

interface Question {
  id: number;
  category: 'compliance' | 'manager' | 'relations' | 'performance';
  text: string;
  options: {
    text: string;
    score: number;
    tip: string;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'compliance',
    text: 'When was your company\'s last comprehensive HR compliance audit?',
    options: [
      { text: 'Within the last 12 months (Comprehensive)', score: 0, tip: 'Good, you are staying ahead of state-specific regulatory changes.' },
      { text: '1-2 years ago (Basic or internal review only)', score: 3, tip: 'Medium risk. Outdated handbooks or state compliance can leave you exposed.' },
      { text: 'More than 2 years ago, or never', score: 8, tip: 'High risk! Immediate regulatory exposure, especially under multi-state expansion.' },
      { text: 'I am not sure / No dedicated HR resource', score: 10, tip: 'Critical vulnerability. You have an invisible risk profile.' }
    ]
  },
  {
    id: 2,
    category: 'compliance',
    text: 'Are active employee files, including performance reviews and job descriptions, fully documented and signed?',
    options: [
      { text: '100% complete, digital, and signed by both parties', score: 0, tip: 'Excellent, complete records are your primary defense in lawsuits.' },
      { text: 'Mostly complete, but some missing documents or signatures', score: 4, tip: 'Minor gaps can weaken your legal position during separations.' },
      { text: 'Highly fragmented, files are paper-based or unorganized', score: 8, tip: 'High liability risk. Audits or claims will expose missing records.' },
      { text: 'We do not systematically keep or sign employee records', score: 10, tip: 'Extreme hazard. Word-of-mouth agreements do not hold up in court.' }
    ]
  },
  {
    id: 3,
    category: 'compliance',
    text: 'Does your company have a written, standardized progressive discipline policy that all managers follow?',
    options: [
      { text: 'Yes, integrated in handbook, and managers are fully trained on it', score: 0, tip: 'Standardized policies prevent arbitrary treatment allegations.' },
      { text: 'Yes, but managers rarely follow or document it correctly', score: 5, tip: 'Implementation failure. Inconsistent progressive discipline creates bias claims.' },
      { text: 'No, we handle disciplinary actions on a case-by-case basis', score: 8, tip: 'High risk. Case-by-case models make you an easy target for discrimination suits.' },
      { text: 'No written policy or structured employee handbook exists', score: 10, tip: 'Critical gap. Federal and state labor boards require standardized rules.' }
    ]
  },
  {
    id: 4,
    category: 'relations',
    text: 'Is there a secure, anonymous reporting portal (whistleblower hotline) for employees?',
    options: [
      { text: 'Yes, fully secure third-party portal actively managed', score: 0, tip: 'Excellent. Anonymous reporting uncovers risks before they go public.' },
      { text: 'Yes, but it is just an internal email address / suggestion box', score: 5, tip: 'Low adoption. Employees do not trust internal inboxes due to fear of retaliation.' },
      { text: 'No, employees are instructed to report directly to HR/managers', score: 8, tip: 'High risk. Retaliation claims skyrocket when there is no anonymous channel.' },
      { text: 'No, and we have no designated intake channel for complaints', score: 10, tip: 'Critical exposure. Whistleblower protection laws require objective escalation channels.' }
    ]
  },
  {
    id: 5,
    category: 'relations',
    text: 'How many formal employee relations complaints (harassment, discrimination, etc.) have been raised in the last 12 months?',
    options: [
      { text: '0 - 1 cases, fully investigated and closed', score: 0, tip: 'Stable. Low caseload is positive if trust is high.' },
      { text: '2 - 5 cases, mostly handled internally', score: 4, tip: 'Moderate caseload. Ensure all investigations have legally defensible records.' },
      { text: '6+ cases, or multiple active legal disputes', score: 9, tip: 'Surgical Emergency! High volume indicating systemic cultural friction.' },
      { text: 'We do not track or have no visibility into formal complaints', score: 10, tip: 'Severe blindness. Unmonitored claims are ticking litigation bombs.' }
    ]
  },
  {
    id: 6,
    category: 'compliance',
    text: 'For Private Equity / M&A transactions: did you perform a formal HR risk and liabilities assessment pre-acquisition?',
    options: [
      { text: 'Yes, comprehensive HR due diligence performed on every deal', score: 0, tip: 'Perfect. You are protecting deal margins from post-close HR shocks.' },
      { text: 'No, but we did a basic compliance review of benefits/payrolls', score: 5, tip: 'Unquantified ER liabilities or pending claims are often missed in basic reviews.' },
      { text: 'No, we only audit HR systems post-close', score: 8, tip: 'High risk. Buying undisclosed litigation or cultural toxicity hurts IRR.' },
      { text: 'Not applicable / We do not perform M&A transactions', score: 0, tip: 'Zero transaction risk.' }
    ]
  },
  {
    id: 7,
    category: 'manager',
    text: 'What percentage of your department heads and team leaders have received formal people-management and ER training?',
    options: [
      { text: 'Over 80% of managers are actively trained and coached', score: 0, tip: 'Excellent investment. Competent managers prevent 90% of ER escalations.' },
      { text: '40% - 80% have had basic training, but no coaching', score: 4, tip: 'Medium risk. Basic training is easily forgotten under pressure.' },
      { text: 'Under 40%, or training is only an occasional onboarding video', score: 8, tip: 'High risk. Unprepared individual contributors make critical management blunders.' },
      { text: 'No management or leadership training is provided', score: 10, tip: 'Extreme risk. Untrained leaders drive regrettable turnover and legal friction.' }
    ]
  },
  {
    id: 8,
    category: 'manager',
    text: 'Do your managers actively document performance issues, or do they avoid difficult conversations until termination?',
    options: [
      { text: 'Managers are trained to deliver and document honest feedback immediately', score: 0, tip: 'Ideal. Direct feedback keeps teams accountable and keeps separation risk low.' },
      { text: 'Managers document issues but delay conversations too long', score: 5, tip: 'Minor drag. Delayed feedback leads to surprise and resentment during PIPs.' },
      { text: 'Managers frequently avoid difficult feedback, resulting in "surprise" exits', score: 8, tip: 'High risk. Surprise terminations without historic documentation trigger retaliation suits.' },
      { text: 'There is zero documentation of performance conversations', score: 10, tip: 'Critical exposure. Terminating an underperformer without paper trails is a legal disaster.' }
    ]
  },
  {
    id: 9,
    category: 'performance',
    text: 'Is there a formalized, consistent performance review framework in place (quarterly or annually)?',
    options: [
      { text: 'Yes, structured performance metrics, run and tracked on schedule', score: 0, tip: 'Great. Consistent review cycles enforce objective metrics.' },
      { text: 'Yes, but reviews are inconsistent or seen as a bureaucratic check-box', score: 4, tip: 'Ineffective. Unmotivated performance tracking does not push output or protect legal standing.' },
      { text: 'No, we only run reviews occasionally when problems arise', score: 8, tip: 'High risk. Ad-hoc reviews look like selective targeting under legal scrutiny.' },
      { text: 'We do not conduct performance reviews at all', score: 10, tip: 'Severe gap. No performance framework means no objective basis for talent scaling.' }
    ]
  },
  {
    id: 10,
    category: 'performance',
    text: 'How many employees are currently on a PIP, and are the PIP expectations objectively measurable?',
    options: [
      { text: '0-2 employees, with highly objective, metric-driven expectations', score: 0, tip: 'Healthy. Metric-driven PIPs prioritize improvement and protect the brand.' },
      { text: 'Multiple, but PIP guidelines are subjective (e.g., "Improve attitude")', score: 6, tip: 'High risk. Subjective expectations are easily characterized as bad faith in court.' },
      { text: 'Many, used primarily as an immediate exit tool without genuine support', score: 9, tip: 'Critical risk. Pre-determined PIP outcomes trigger active litigation.' },
      { text: 'We do not use PIPs, we terminate immediately on performance issues', score: 10, tip: 'Surgical crisis. Direct termination with no documentation is highly litigious.' }
    ]
  },
  {
    id: 11,
    category: 'relations',
    text: 'Do you verify that performance actions are not adjacent to leaves of absence or protected complaints?',
    options: [
      { text: 'Yes, strict HR audit of timing, medical leave, or whistleblowing before action', score: 0, tip: 'Safe. Timing audits prevent automatic retaliation triggers.' },
      { text: 'Sometimes, but we do not have a formal review gate before action', score: 5, tip: 'Medium risk. Terminating someone who recently complained about a boss is a lawsuit trap.' },
      { text: 'Rarely, managers handle timing and we trust their word', score: 8, tip: 'High risk. Individual managers often overlook retaliation proximity risks.' },
      { text: 'No timing review or retaliation check exists in our separation pipeline', score: 10, tip: 'Critical liability. Proximity to medical leaves is the #1 cause of retaliation suits.' }
    ]
  },
  {
    id: 12,
    category: 'relations',
    text: 'Do you conduct anonymous employee engagement surveys, and are the results accompanied by an active roadmap?',
    options: [
      { text: 'Yes, annual surveys, with transparent townhalls and action roadmaps', score: 0, tip: 'Superb. Transparency builds strong cultures and prevents toxic unions.' },
      { text: 'Yes, but results are hidden or no action plan is ever delivered', score: 5, tip: 'Dangerous. Gathering feedback and doing nothing causes deeper cynicism and toxicity.' },
      { text: 'No, we do not measure or survey employee sentiment', score: 8, tip: 'High risk. Cultural blindness leads to unexpected mass exits or union drives.' },
      { text: 'No, and we actively discourage anonymous feedback', score: 10, tip: 'Surgical failure. Suppressing feedback is the fastest path to whistelblower alerts.' }
    ]
  },
  {
    id: 13,
    category: 'relations',
    text: 'Are exit interviews systematically conducted, analyzed, and shared with the executive team?',
    options: [
      { text: 'Yes, 100% exit interview rate, tracked and analyzed for trends', score: 0, tip: 'Excellent. Exit data uncovers toxic managers before they destroy entire teams.' },
      { text: 'Sometimes, but only for high-level employees or on-demand', score: 4, tip: 'Inconsistent data. High turnover departments go unchecked.' },
      { text: 'No, we only process administrative paperwork during exits', score: 8, tip: 'High risk. You are throwing away valuable intelligence on culture leakages.' },
      { text: 'We do not run exit interviews or offboarding audits', score: 10, tip: 'Severe exposure. Leaving personnel are highly likely to take complaints straight to legal counsel.' }
    ]
  },
  {
    id: 14,
    category: 'performance',
    text: 'Has your voluntary turnover rate in mission-critical roles increased over the past 12 months?',
    options: [
      { text: 'Decreased or remained stable below industry average', score: 0, tip: 'Stable retention protect your operational EBITDA.' },
      { text: 'Increased slightly (5% - 15% increase)', score: 4, tip: 'Warning. Attrition of key staff points to manager or culture failures.' },
      { text: 'Increased significantly (Over 15% increase)', score: 8, tip: 'Critical margin leak. Replacing specialized talent is costing you hundreds of thousands.' },
      { text: 'We do not measure or track turnover metrics', score: 10, tip: 'Financial blindness. High turnover directly impacts EBITDA silently.' }
    ]
  },
  {
    id: 15,
    category: 'relations',
    text: 'Are high-stakes complaints (e.g., targeting senior staff) investigated by a certified, neutral third party?',
    options: [
      { text: 'Yes, always outsourced to an independent, certified external specialist', score: 0, tip: 'Ideal. Impartial external records are bulletproof in courtroom litigation.' },
      { text: 'Sometimes, but we usually try to resolve it quietly internally first', score: 5, tip: 'High risk. "Quiet resolutions" of serious claims are easily exposed as internal cover-ups.' },
      { text: 'No, our in-house HR generalist handles all investigations', score: 8, tip: 'Conflict of interest. Generalists cannot maintain legal neutrality when reporting on executives.' },
      { text: 'We do not run formal investigations, we hope complaints resolve themselves', score: 10, tip: 'Maximum legal exposure. Ignoring formal complaints is automatic grounds for heavy punitive damages.' }
    ]
  }
];

export default function HrRiskScorecard() {
  const [step, setStep] = useState<'intake' | 'quiz' | 'results'>('intake');
  const [intakeData, setIntakeData] = useState({
    name: '',
    company: '',
    industry: 'Private Equity',
    employees: '50-150'
  });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { score: number; text: string; tip: string }>>({});

  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intakeData.name && intakeData.company) {
      setStep('quiz');
    }
  };

  const handleAnswerSelect = (score: number, text: string, tip: string) => {
    setAnswers(prev => ({
      ...prev,
      [QUESTIONS[currentQuestionIndex].id]: { score, text, tip }
    }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('results');
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setStep('intake');
  };

  // Calculations
  const totalScorePoints = Object.values(answers).reduce((sum, item) => sum + item.score, 0);
  const maxPossiblePoints = QUESTIONS.reduce((sum, q) => sum + Math.max(...q.options.map(o => o.score)), 0);
  const riskScorePercentage = Math.round((totalScorePoints / maxPossiblePoints) * 100);

  let riskTier: 'safe' | 'warning' | 'critical' = 'safe';
  let riskColor = 'text-emerald-500';
  let riskBg = 'bg-emerald-500/10 border-emerald-500/20';
  let riskLabel = 'LOW RISK / COMPLIANT';
  let riskDesc = 'Your organization has a highly structured, objective HR framework. Keep monitoring local regulation changes.';

  if (riskScorePercentage > 30 && riskScorePercentage <= 60) {
    riskTier = 'warning';
    riskColor = 'text-amber-500';
    riskBg = 'bg-amber-500/10 border-amber-500/20';
    riskLabel = 'MODERATE RISK / EXPOSURE WARNING';
    riskDesc = 'Significant administrative gaps and inconsistent manager tracking leave you vulnerable to unexpected litigation and regretting turnover.';
  } else if (riskScorePercentage > 60) {
    riskTier = 'critical';
    riskColor = 'text-rose-500';
    riskBg = 'bg-rose-500/10 border-rose-500/20';
    riskLabel = 'HIGH RISK / SURGICAL EMERGENCY';
    riskDesc = 'Critical vulnerabilities identified across employee relations and timing safeguards. Urgent third-party diagnostic and custom remediation is required.';
  }

  // Categories scoring
  const categories = {
    compliance: { label: 'Regulatory Compliance & Auditing', score: 0, count: 0 },
    manager: { label: 'Manager Effectiveness', score: 0, count: 0 },
    relations: { label: 'Employee Relations & Culture', score: 0, count: 0 },
    performance: { label: 'Performance Management', score: 0, count: 0 }
  };

  QUESTIONS.forEach(q => {
    const ans = answers[q.id];
    if (ans) {
      categories[q.category].score += ans.score;
      categories[q.category].count += 1;
    }
  });

  // Calculate top 3 high score points questions (vulnerabilities)
  const vulnerabilities = QUESTIONS.map(q => {
    const ans = answers[q.id];
    return {
      id: q.id,
      text: q.text,
      score: ans ? ans.score : 0,
      tip: ans ? ans.tip : 'No data'
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .filter(v => v.score > 0);

  // Financial exposure simulation
  const empMultiplier = intakeData.employees === '50-150' ? 100 : intakeData.employees === '150-500' ? 300 : 750;
  const simulatedLossMin = Math.round((riskScorePercentage / 100) * empMultiplier * 850 + 25000);
  const simulatedLossMax = Math.round((riskScorePercentage / 100) * empMultiplier * 2400 + 120000);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div id="scorecard" className="w-full max-w-5xl mx-auto py-12 px-4 scroll-mt-24">
      <div className="glass-panel rounded-3xl overflow-hidden border border-slate-800 relative bg-slate-950/70 p-8 md:p-12">
        <div className="scan-line" />
        
        {/* Step: INTAKE */}
        {step === 'intake' && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 mb-6">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 Outfit text-white">
              The Workplace <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">HR Risk Scorecard</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Uncover invisible compliance liabilities, assess manager-effectiveness friction, and compute your potential financial litigation and turnover exposure in under 5 minutes.
            </p>

            <form onSubmit={handleIntakeSubmit} className="space-y-6 text-left">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Executive Name</label>
                  <input
                    type="text"
                    required
                    value={intakeData.name}
                    onChange={e => setIntakeData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
                    placeholder="Nichelle Shillingford"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Company Name</label>
                  <input
                    type="text"
                    required
                    value={intakeData.company}
                    onChange={e => setIntakeData(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-colors"
                    placeholder="HR Surgeons Ltd."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Industry Focus</label>
                  <select
                    value={intakeData.industry}
                    onChange={e => setIntakeData(prev => ({ ...prev, industry: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="Private Equity">Private Equity Portfolio</option>
                    <option value="Healthcare">Healthcare Operations</option>
                    <option value="Medical Device">Medical Device / Life Sciences</option>
                    <option value="SaaS & Tech">SaaS & Technology</option>
                    <option value="Other">Professional Services / Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Employee Scale</label>
                  <select
                    value={intakeData.employees}
                    onChange={e => setIntakeData(prev => ({ ...prev, employees: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-none focus:border-teal-500 transition-colors"
                  >
                    <option value="50-150">50 - 150 employees</option>
                    <option value="150-500">150 - 500 employees</option>
                    <option value="500+">500+ employees</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 transition-all flex items-center justify-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10 cursor-pointer"
              >
                Begin Assessment
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}

        {/* Step: QUIZ */}
        {step === 'quiz' && (
          <div>
            {/* Header progress info */}
            <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest font-bold text-slate-500">
                  Question {currentQuestionIndex + 1} of {QUESTIONS.length}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-md bg-slate-800 text-teal-400 border border-slate-700 uppercase font-semibold">
                  {QUESTIONS[currentQuestionIndex].category}
                </span>
              </div>
              <div className="w-32 bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-teal-500 h-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-relaxed min-h-[80px]">
              {QUESTIONS[currentQuestionIndex].text}
            </h3>

            {/* Options List */}
            <div className="grid grid-cols-1 gap-4 mb-8">
              {QUESTIONS[currentQuestionIndex].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswerSelect(opt.score, opt.text, opt.tip)}
                  className="text-left w-full p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-teal-500/50 hover:bg-slate-900/80 transition-all group flex items-start gap-4 cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full border border-slate-700 bg-slate-950 flex items-center justify-center text-xs font-bold text-slate-500 group-hover:border-teal-500 group-hover:text-teal-400 group-hover:bg-teal-500/10 transition-colors shrink-0 mt-0.5">
                    {String.fromCharCode(65 + i)}
                  </div>
                  <div className="text-slate-300 group-hover:text-white font-medium text-lg transition-colors">
                    {opt.text}
                  </div>
                </button>
              ))}
            </div>

            {/* Prev Trigger */}
            {currentQuestionIndex > 0 && (
              <button
                onClick={handlePrevQuestion}
                className="flex items-center gap-2 text-slate-400 hover:text-white font-semibold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
                Previous Question
              </button>
            )}
          </div>
        )}

        {/* Step: RESULTS */}
        {step === 'results' && (
          <div className="space-y-10 print:text-black">
            {/* Summary Block */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border-b border-slate-800 pb-10">
              <div className="md:col-span-4 flex flex-col items-center justify-center text-center">
                <div className="relative w-44 h-44 flex items-center justify-center rounded-full border-4 border-slate-800 p-2">
                  <div className="absolute inset-0 rounded-full border-4 border-teal-500 border-t-transparent animate-spin-slow opacity-15" />
                  <div className="flex flex-col items-center">
                    <span className="text-6xl font-extrabold tracking-tighter text-white">{riskScorePercentage}%</span>
                    <span className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-1">Risk Score</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 space-y-4 text-center md:text-left">
                <div className={`inline-flex px-4 py-1.5 rounded-full border text-xs font-bold uppercase tracking-widest ${riskBg} ${riskColor}`}>
                  {riskLabel}
                </div>
                <h3 className="text-3xl font-extrabold text-white Outfit">
                  Surgical Risk Audit Summary
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                  {riskDesc}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer font-semibold text-sm"
                  >
                    <Download className="w-4 h-4" />
                    Print Summary
                  </button>
                  <button
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer font-semibold text-sm"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reset Quiz
                  </button>
                </div>
              </div>
            </div>

            {/* Financial Exposure Warning Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-500/10 to-rose-600/5 border border-rose-500/15 flex flex-col md:flex-row gap-6 items-center">
              <div className="p-4 rounded-xl bg-rose-500/10 text-rose-400">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <div className="space-y-1 text-center md:text-left flex-1">
                <h4 className="text-xs uppercase font-extrabold text-rose-400 tracking-wider">Estimated HR & Litigation Liabilities</h4>
                <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
                  ${simulatedLossMin.toLocaleString()} – ${simulatedLossMax.toLocaleString()}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed pt-1">
                  Calculated based on your score in {intakeData.industry} with {intakeData.employees} employees, mapping industry standard litigation legal bills, wrongful separation payouts, and high-stakes turnover overhead.
                </p>
              </div>
            </div>

            {/* Category Scores */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">Friction Area Analysis</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(categories).map(([key, data]) => {
                  const maxCatPoints = QUESTIONS.filter(q => q.category === key).reduce((sum, q) => sum + Math.max(...q.options.map(o => o.score)), 0);
                  const catScorePct = Math.round((data.score / maxCatPoints) * 100);
                  let catColor = 'bg-emerald-500';
                  if (catScorePct > 30 && catScorePct <= 60) catColor = 'bg-amber-500';
                  if (catScorePct > 60) catColor = 'bg-rose-500';

                  return (
                    <div key={key} className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-slate-300">{data.label}</span>
                        <span className="text-slate-400">{catScorePct}% Risk</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div className={`h-full ${catColor} transition-all duration-500`} style={{ width: `${catScorePct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top 3 Vulnerabilities */}
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
                Top {vulnerabilities.length} Systemic Vulnerabilities
              </h4>
              <div className="space-y-4">
                {vulnerabilities.map((v, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-900 border border-slate-800/80 flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 font-bold text-sm shrink-0">
                      {i + 1}
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-bold text-white text-lg">{v.text}</h5>
                      <p className="text-slate-400 text-sm leading-relaxed">{v.tip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Remediation Block */}
            <div className="p-8 rounded-3xl bg-slate-900/60 border border-teal-500/20 flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <h4 className="text-2xl font-bold text-white Outfit">Ready to surgically eliminate these liabilities?</h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Book an immediate 15-minute diagnostic call with Nichelle Shillingford. We will examine these results, analyze the underlying friction points, and provide immediate actionable remediations. No sales pitches, just surgical expertise.
                </p>
              </div>
              <a
                href="https://linkinbio.rickjefferson.com/"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-4 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors flex items-center gap-2 border border-teal-400/20 shrink-0 shadow-lg shadow-teal-500/10 cursor-pointer"
              >
                Schedule Diagnostic Call
                <Calendar className="w-5 h-5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
