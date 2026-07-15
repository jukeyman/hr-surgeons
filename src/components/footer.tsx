"use client";

import React from 'react';
import Link from 'next/link';
import { Phone, ExternalLink } from 'lucide-react';
import Logo from './logo';

export default function Footer() {
  return (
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
            <li><Link href="/case-studies" className="hover:text-white transition-colors">Private Equity Portfolios</Link></li>
            <li><Link href="/case-studies" className="hover:text-white transition-colors">Healthcare & Clinical Networks</Link></li>
            <li><Link href="/case-studies" className="hover:text-white transition-colors">Medical Device Companies</Link></li>
            <li><Link href="/case-studies" className="hover:text-white transition-colors">SaaS & Technology Startups</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-4">
          <h5 className="font-bold text-white text-sm uppercase tracking-wider">Strategic Solutions</h5>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><Link href="/services/investigations" className="hover:text-white transition-colors">Board workplace investigations</Link></li>
            <li><Link href="/services/retainers" className="hover:text-white transition-colors">Portco EBITDA retainer services</Link></li>
            <li><Link href="/services/coaching" className="hover:text-white transition-colors">Leadership accountability coaching</Link></li>
            <li><Link href="/#scorecard" className="hover:text-white transition-colors">Workplace HR Risk scorecard</Link></li>
            <li><Link href="/calculator" className="hover:text-white transition-colors">EBITDA Risk Leakage Calculator</Link></li>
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
  );
}
