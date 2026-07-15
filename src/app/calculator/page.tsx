"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, Calculator, AlertTriangle, TrendingUp, HelpCircle, Check, DollarSign, Users, Briefcase, ChevronRight, BarChart2 } from 'lucide-react';

export default function CalculatorPage() {
  // Input states
  const [employeeCount, setEmployeeCount] = useState<number>(150);
  const [averageSalary, setAverageSalary] = useState<number>(85000);
  const [attritionRate, setAttritionRate] = useState<number>(18);
  const [activeIssues, setActiveIssues] = useState<number>(3);
  const [hadLawsuit, setHadLawsuit] = useState<boolean>(false);

  // Memoized dynamic calculations
  const calculations = useMemo(() => {
    // 1. Regrettable Attrition Leakage: Replacement cost averages 1.5x salary
    const attritionCount = Math.round(employeeCount * (attritionRate / 100));
    const replacementCostPerEmployee = averageSalary * 1.5;
    const attritionLeakage = attritionCount * replacementCostPerEmployee;

    // 2. Litigation & Claim Exposure: Conservative legal defense + settlement averages
    // Average cost of single EE claim defend/settle is $75,000-120,000 if unmitigated.
    const averageClaimCost = 85000;
    const basicLitigationRisk = activeIssues * averageClaimCost;
    const historicalLawsuitDrag = hadLawsuit ? 180000 : 0;
    const litigationExposure = basicLitigationRisk + historicalLawsuitDrag;

    // 3. Management Productivity Drag: Leaders wasting 4 hrs/week on unresolved ER friction
    // 4 hrs/week = 10% of manager salary. Assume 1 manager per 10 employees.
    const managerCount = Math.max(1, Math.round(employeeCount / 10));
    const managerSalary = averageSalary * 1.25; // Managers average 25% higher salary
    const timeWastedCost = managerCount * (managerSalary * 0.10);
    const productivityDrag = Math.round(timeWastedCost);

    // Total EBITDA leakage
    const totalLeakage = attritionLeakage + litigationExposure + productivityDrag;

    // Mitigated state with HR Surgeons (85% risk reduction through active containment)
    const riskReductionRate = 0.85;
    const potentialSavings = Math.round(totalLeakage * riskReductionRate);
    const remainingRisk = totalLeakage - potentialSavings;

    return {
      attritionCount,
      attritionLeakage,
      litigationExposure,
      productivityDrag,
      totalLeakage,
      potentialSavings,
      remainingRisk,
    };
  }, [employeeCount, averageSalary, attritionRate, activeIssues, hadLawsuit]);

  // Format currency helpers
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] pt-32 pb-24 px-4 md:px-8">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" />
            Financial Leakage Assessment
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight Outfit">
            EBITDA Human-Risk <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 glow-text-teal">Leakage Calculator</span>
          </h1>
          <p className="text-slate-400 text-lg font-medium">
            For Private Equity sponsors, operating partners, and C-suite leaders. Quantify the financial impact of voluntary attrition, unresolved workplace friction, and unmitigated legal exposures in real-time.
          </p>
        </div>

        {/* CALCULATOR INTERACTION LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Parameters Form */}
          <div className="lg:col-span-5 bg-slate-950/60 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-8 backdrop-blur-md shadow-2xl relative">
            <div className="absolute top-0 right-8 transform -translate-y-1/2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-xs font-bold uppercase tracking-wider">
              Input Parameters
            </div>

            <div className="space-y-6">
              {/* Parameter 1: Headcount */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="employeeCount" className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-teal-400" />
                    Total Headcount (FTEs)
                  </label>
                  <span className="text-sm font-extrabold text-white Outfit bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                    {employeeCount} Employees
                  </span>
                </div>
                <input
                  id="employeeCount"
                  type="range"
                  min="20"
                  max="1000"
                  step="5"
                  value={employeeCount}
                  onChange={(e) => setEmployeeCount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <p className="text-xs text-slate-500 font-semibold">Total active headcount of target portfolio or entity.</p>
              </div>

              {/* Parameter 2: Average Salary */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="averageSalary" className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    Average Annual Salary
                  </label>
                  <span className="text-sm font-extrabold text-white Outfit bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                    {formatCurrency(averageSalary)}
                  </span>
                </div>
                <input
                  id="averageSalary"
                  type="range"
                  min="40000"
                  max="250000"
                  step="2500"
                  value={averageSalary}
                  onChange={(e) => setAverageSalary(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <p className="text-xs text-slate-500 font-semibold">Average fully-burdened base salary across all roles.</p>
              </div>

              {/* Parameter 3: Attrition Rate */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="attritionRate" className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    Voluntary Attrition Rate
                  </label>
                  <span className="text-sm font-extrabold text-white Outfit bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                    {attritionRate}% / year
                  </span>
                </div>
                <input
                  id="attritionRate"
                  type="range"
                  min="5"
                  max="45"
                  step="1"
                  value={attritionRate}
                  onChange={(e) => setAttritionRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-extrabold uppercase">
                  <span>Standard (10%)</span>
                  <span>High (20%)</span>
                  <span>Critical (35%+)</span>
                </div>
              </div>

              {/* Parameter 4: Active Employee Relations Issues */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label htmlFor="activeIssues" className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-teal-400" />
                    Annual Complex ER Grievances
                  </label>
                  <span className="text-sm font-extrabold text-white Outfit bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800">
                    {activeIssues} cases
                  </span>
                </div>
                <input
                  id="activeIssues"
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={activeIssues}
                  onChange={(e) => setActiveIssues(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <p className="text-xs text-slate-500 font-semibold">Grievances, harassment reports, or serious performance disputes raised annually.</p>
              </div>

              {/* Parameter 5: Had a recent formal lawsuit? */}
              <div className="pt-4 border-t border-slate-900/60 flex items-center justify-between">
                <div className="space-y-1 pr-4">
                  <span className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Active Litigation or Board Threat?
                  </span>
                  <p className="text-xs text-slate-500 font-semibold">Check if there is an active legal threat, EEOC charge, or formal letter in play.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setHadLawsuit(!hadLawsuit)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    hadLawsuit ? 'bg-teal-500' : 'bg-slate-800'
                  }`}
                  role="switch"
                  aria-checked={hadLawsuit}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      hadLawsuit ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Financial Dashboard */}
          <div className="lg:col-span-7 space-y-8">
            {/* LARGE VALUE CONTAINER */}
            <div className="bg-slate-950/40 border border-slate-900 rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-[80px] pointer-events-none" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-900/60">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Calculated Annual Risk Profile</span>
                  <div className="text-slate-400 font-semibold text-sm">Estimated Total EBITDA Leakage</div>
                </div>
                <div className="text-right">
                  <div className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-amber-400 to-orange-400 Outfit tracking-tight glow-text-red">
                    {formatCurrency(calculations.totalLeakage)}
                  </div>
                  <span className="text-xs text-rose-500/80 font-bold bg-rose-500/10 px-2.5 py-1 rounded-full border border-rose-500/20 mt-1 inline-block">
                    EBITDA Drag: -{Math.round((calculations.totalLeakage / (employeeCount * averageSalary)) * 100)}% of payroll
                  </span>
                </div>
              </div>

              {/* Dynamic Breakdown Bars */}
              <div className="space-y-5 py-2">
                <h3 className="text-sm font-extrabold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-teal-400" />
                  Financial Impact Breakdown
                </h3>
                
                <div className="space-y-4">
                  {/* Category 1 Attrition */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-300 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                        Regrettable Talent Attrition ({calculations.attritionCount} departures)
                      </span>
                      <span className="font-extrabold text-white Outfit">{formatCurrency(calculations.attritionLeakage)}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-amber-400 transition-all duration-500 ease-out"
                        style={{ width: `${(calculations.attritionLeakage / calculations.totalLeakage) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 2 Litigation */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-300 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        Unmitigated Litigation Exposure
                      </span>
                      <span className="font-extrabold text-white Outfit">{formatCurrency(calculations.litigationExposure)}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-rose-500 transition-all duration-500 ease-out"
                        style={{ width: `${(calculations.litigationExposure / calculations.totalLeakage) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Category 3 Productivity */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-300 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                        Management Friction & Lost Hours
                      </span>
                      <span className="font-extrabold text-white Outfit">{formatCurrency(calculations.productivityDrag)}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-cyan-400 transition-all duration-500 ease-out"
                        style={{ width: `${(calculations.productivityDrag / calculations.totalLeakage) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* MITIGATION SOLUTION SUMMARY CARD */}
            <div className="bg-gradient-to-br from-teal-950/20 via-slate-950/40 to-slate-950/40 border border-teal-500/20 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl relative">
              <div className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-extrabold uppercase tracking-widest border border-teal-400/20 shadow-md">
                Plug The Leak
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-white Outfit flex items-center gap-2">
                    <Shield className="w-5 h-5 text-teal-400" />
                    RECLAIMABLE EBITDA
                  </h3>
                  <p className="text-slate-400 text-sm max-w-sm">
                    Implementing HR Surgeons specialized progressive frameworks, objective containment processes, and independent investigations mitigates human risks by up to 85%.
                  </p>
                </div>
                <div className="text-left md:text-right bg-teal-500/10 border border-teal-500/20 rounded-2xl p-4">
                  <div className="text-2xl md:text-4xl font-extrabold text-teal-400 Outfit">
                    {formatCurrency(calculations.potentialSavings)}
                  </div>
                  <span className="text-[10px] text-teal-400 font-extrabold uppercase tracking-widest block mt-1">
                    Plugs 85% of Leakages
                  </span>
                </div>
              </div>

              {/* Contrast metrics list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-900/60 pt-6">
                <div className="space-y-3">
                  <div className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Active ER Protection Roadmap</div>
                  <ul className="space-y-2.5 text-xs font-semibold text-slate-300">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span><strong>Sovereign Investigations</strong> prevent biased investigations & retaliatory exposure.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span><strong>Fractional Retainers</strong> install proactive progressive accountability structures.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span><strong>Management Sprints</strong> coach supervisors on objective, defensible PIP methods.</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-between bg-slate-950/60 border border-slate-900 rounded-2xl p-5 space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">Actionable Financial Leverage</div>
                    <div className="text-xs text-slate-300">
                      Unmitigated drag shrinks investor return multiples. Plugging this leak adds <strong className="text-white">{formatCurrency(calculations.potentialSavings)}</strong> back to operational profit margin.
                    </div>
                  </div>
                  <Link
                    href="/contact"
                    className="w-full py-3 px-4 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                  >
                    Secure EBITDA Audit Call
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
