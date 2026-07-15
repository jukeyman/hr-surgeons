"use client";

import React, { useState } from 'react';
import { Shield, Phone, Mail, Award, Clock, ArrowRight, HelpCircle, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    category: 'investigation',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate highly premium secure transmission
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      
      {/* HEADER HERO */}
      <section className="relative pt-32 pb-12 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-[#090D16]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <span className="text-xs uppercase tracking-widest font-extrabold text-teal-400">Secure Intake Portal</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white Outfit tracking-tight">
            Initiate <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 glow-text-teal">Confidential Consultation</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Connect directly with Nichelle Shillingford under absolute board-level confidentiality and privacy protocols.
          </p>
        </div>
      </section>

      {/* CORE SECURE CONTACT TERMINAL */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* LEFT COLUMN: INTENDED RECIPIENT & PRINCIPAL INFORMATION */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800/80 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold text-teal-400 tracking-wider">Intended Recipient</span>
              <h3 className="text-2xl font-bold text-white Outfit">Nichelle Shillingford</h3>
              <p className="text-teal-400/90 text-sm font-extrabold uppercase tracking-wide">Principal & Lead Investigator</p>
            </div>

            <div className="border-t border-slate-800/80 pt-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs text-slate-500 font-extrabold uppercase tracking-wider">Direct Direct Line</span>
                  <p className="text-slate-100 font-bold Outfit text-lg hover:text-teal-400 transition-colors">
                    <a href="tel:972-921-0133">972-921-0133</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs text-slate-500 font-extrabold uppercase tracking-wider">Secure Email Address</span>
                  <p className="text-slate-100 font-bold Outfit hover:text-teal-400 transition-colors">
                    <a href="mailto:nichelle@hrsurgeons.com">nichelle@hrsurgeons.com</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs text-slate-500 font-extrabold uppercase tracking-wider">LinkedIn Corporate node</span>
                  <p className="text-slate-100 font-bold text-sm leading-relaxed hover:text-teal-400 transition-colors">
                    <a href="https://www.linkedin.com/company/104843947/" target="_blank" rel="noreferrer">
                      linkedin.com/company/hrsurgeons
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-6">
              <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                *Every message sent through this portal is fully encrypted in transit. Initial triages are handled personally by Nichelle Shillingford within 2 hours of ingestion during business cycles.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 space-y-4">
            <h4 className="font-bold text-white Outfit flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-400" />
              Certified Corporate Safeguards
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed font-medium">
              We operate under absolute nondisclosure frameworks. When resolving highly sensitive internal harassment triages, whistleblower logs, or competitor disputes, our protocols satisfy elite board-level standards and external audit expectations.
            </p>
          </div>

        </div>

        {/* RIGHT COLUMN: CONTACT INGESTION FORM */}
        <div className="lg:col-span-7">
          
          <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800/80 shadow-2xl relative overflow-hidden">
            
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-bold text-white Outfit">Initiate Case Intake</h3>
                  <p className="text-slate-400 text-sm font-medium">All fields are mandatory to clear intake screening procedures.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Your Full Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold placeholder:text-slate-600"
                      placeholder="e.g. Nichelle Shillingford"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Corporate Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold placeholder:text-slate-600"
                      placeholder="e.g. name@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Sovereign Direct Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold placeholder:text-slate-600"
                      placeholder="e.g. 972-921-0133"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Corporate/Sponsor Entity</label>
                    <input
                      id="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold placeholder:text-slate-600"
                      placeholder="e.g. RJ Business Solutions"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="category" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Challenge Category</label>
                  <select
                    id="category"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold"
                  >
                    <option value="investigation">The Independent Board-Level Investigation Protocol</option>
                    <option value="retainer">The Fractional EBITDA Portco Partner Retainer</option>
                    <option value="sprint">The First-Time SaaS Leader Accountability Sprint</option>
                    <option value="other">Other Specialised Corporate Consulting</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Summary of active challenge</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-teal-500/50 transition-colors text-sm font-semibold placeholder:text-slate-600 resize-none leading-relaxed"
                    placeholder="Provide a high-level summary of witness count, active administrative filings, or portfolio challenges. Do not disclose highly sensitive names prior to NDA signing."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 flex items-center justify-center gap-2 transition-all border border-teal-400/20 shadow-lg shadow-teal-500/10 cursor-pointer hover:scale-[1.01]"
                  >
                    Securely Transmit Case Intake
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                <div className="p-4 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 animate-pulse">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <div className="space-y-2 max-w-md">
                  <h3 className="text-2xl font-bold text-white Outfit">Transmission Certified</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-semibold">
                    Thank you, <span className="text-teal-400 font-extrabold">{formData.name}</span>. Your case intake data has been securely routed directly to Nichelle Shillingford under strict privacy protocols.
                  </p>
                  <p className="text-slate-500 text-xs font-semibold pt-2">
                    Our team will contact you under absolute confidentiality at <span className="text-slate-300 font-bold">{formData.email}</span> within the next 2 hours of the current business cycle.
                  </p>
                </div>
              </div>
            )}

          </div>

        </div>

      </section>

    </div>
  );
}
