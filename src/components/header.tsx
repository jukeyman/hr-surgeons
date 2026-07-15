"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ArrowRight, Award } from 'lucide-react';
import Logo from './logo';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  const isActive = (path: string) => pathname === path;
  const isServicesActive = pathname.startsWith('/services');

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
      scrolled 
        ? 'border-slate-800 bg-slate-950/95 shadow-lg shadow-black/50 backdrop-blur-md py-3' 
        : 'border-slate-900/40 bg-slate-950/70 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <Logo variant="text-only" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-400">
          <Link 
            href="/" 
            className={`hover:text-white transition-colors py-2 ${isActive('/') ? 'text-teal-400 font-bold' : ''}`}
          >
            Overview
          </Link>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
              className={`flex items-center gap-1.5 hover:text-white transition-colors py-2 focus:outline-none cursor-pointer ${
                isServicesActive ? 'text-teal-400 font-bold' : ''
              }`}
              aria-expanded={servicesDropdownOpen}
            >
              Strategic Solutions
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${servicesDropdownOpen ? 'rotate-180 text-teal-400' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {servicesDropdownOpen && (
              <div 
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
                className="absolute left-0 mt-1 w-80 rounded-2xl bg-slate-950 border border-slate-800 p-3 shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200"
              >
                <div className="space-y-1">
                  <Link 
                    href="/services/investigations"
                    className="group block p-3 rounded-xl hover:bg-slate-900/60 transition-colors"
                  >
                    <span className="block font-bold text-slate-200 group-hover:text-teal-400 transition-colors text-sm">
                      Sovereign Investigations
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      Independent protocol protecting boards from legal liability.
                    </span>
                  </Link>

                  <Link 
                    href="/services/retainers"
                    className="group block p-3 rounded-xl hover:bg-slate-900/60 transition-colors"
                  >
                    <span className="block font-bold text-slate-200 group-hover:text-teal-400 transition-colors text-sm">
                      EBITDA Protection Retainers
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      Fractional ER support designed specifically for PE Portcos.
                    </span>
                  </Link>

                  <Link 
                    href="/services/coaching"
                    className="group block p-3 rounded-xl hover:bg-slate-900/60 transition-colors"
                  >
                    <span className="block font-bold text-slate-200 group-hover:text-teal-400 transition-colors text-sm">
                      Accountability Sprints
                    </span>
                    <span className="block text-xs text-slate-500 mt-1">
                      A intensive 4-week management bootcamp for scaling SaaS.
                    </span>
                  </Link>

                  <div className="border-t border-slate-900/60 mt-2 pt-2 px-3">
                    <Link 
                      href="/services"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors"
                    >
                      Compare All Protocols
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link 
            href="/case-studies" 
            className={`hover:text-white transition-colors py-2 ${isActive('/case-studies') ? 'text-teal-400 font-bold' : ''}`}
          >
            Clinical Cases
          </Link>

          <Link 
            href="/blog" 
            className={`hover:text-white transition-colors py-2 ${isActive('/blog') ? 'text-teal-400 font-bold' : ''}`}
          >
            ER Case Files
          </Link>

          <Link 
            href="/faq" 
            className={`hover:text-white transition-colors py-2 ${isActive('/faq') ? 'text-teal-400 font-bold' : ''}`}
          >
            Answer Engine FAQ
          </Link>

          <Link 
            href="/calculator" 
            className={`hover:text-white transition-colors py-2 ${isActive('/calculator') ? 'text-teal-400 font-bold' : ''}`}
          >
            EBITDA Leakage Tool
          </Link>
        </nav>

        {/* Primary Call Action Button */}
        <div className="hidden lg:flex items-center gap-4">
          <Link 
            href="/contact"
            className="px-5 py-2.5 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-all flex items-center gap-2 text-sm border border-teal-400/20 shadow-lg shadow-teal-500/10 hover:scale-[1.02] active:scale-[0.98]"
          >
            Book Diagnostic Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-900 bg-slate-950/95 py-6 px-4 space-y-6 animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="flex flex-col gap-4 text-base font-semibold text-slate-300">
            <Link 
              href="/" 
              className={`hover:text-white py-2 ${isActive('/') ? 'text-teal-400' : ''}`}
            >
              Overview
            </Link>

            {/* Mobile Services Segment */}
            <div className="space-y-2 border-l border-slate-800 pl-4 py-1">
              <span className="text-xs uppercase font-extrabold tracking-widest text-slate-500">Strategic Protocols</span>
              <Link 
                href="/services/investigations"
                className={`block py-1.5 hover:text-white text-sm ${isActive('/services/investigations') ? 'text-teal-400 font-bold' : ''}`}
              >
                Board Workplace Investigations
              </Link>
              <Link 
                href="/services/retainers"
                className={`block py-1.5 hover:text-white text-sm ${isActive('/services/retainers') ? 'text-teal-400 font-bold' : ''}`}
              >
                Fractional EBITDA Retainer
              </Link>
              <Link 
                href="/services/coaching"
                className={`block py-1.5 hover:text-white text-sm ${isActive('/services/coaching') ? 'text-teal-400 font-bold' : ''}`}
              >
                Leader Accountability Sprint
              </Link>
              <Link 
                href="/services"
                className="block py-1.5 text-xs text-teal-400 font-bold hover:text-teal-300"
              >
                View Comparison Dashboard
              </Link>
            </div>

            <Link 
              href="/case-studies" 
              className={`hover:text-white py-2 ${isActive('/case-studies') ? 'text-teal-400' : ''}`}
            >
              Clinical Cases
            </Link>

            <Link 
              href="/blog" 
              className={`hover:text-white py-2 ${isActive('/blog') ? 'text-teal-400' : ''}`}
            >
              ER Case Files
            </Link>

            <Link 
              href="/faq" 
              className={`hover:text-white py-2 ${isActive('/faq') ? 'text-teal-400' : ''}`}
            >
              Answer Engine FAQ
            </Link>

            <Link 
              href="/calculator" 
              className={`hover:text-white py-2 ${isActive('/calculator') ? 'text-teal-400' : ''}`}
            >
              EBITDA Leakage Tool
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-900/60">
            <Link 
              href="/contact"
              className="w-full py-3 rounded-xl font-bold bg-teal-500 text-white hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
            >
              Book Diagnostic Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
