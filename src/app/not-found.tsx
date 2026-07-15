import React from 'react';
import { ShieldAlert, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] flex flex-col items-center justify-center p-4 font-sans antialiased">
      <div className="max-w-md w-full glass-panel border border-teal-500/30 p-8 rounded-3xl text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-white Outfit">
            Diagnoses: 404
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            The requested operational resource or diagnostic case file does not exist in this sector.
          </p>
        </div>

        <a
          href="/"
          className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:from-teal-600 hover:to-cyan-600 transition-colors flex items-center justify-center gap-2 border border-teal-400/20 shadow-lg shadow-teal-500/10"
        >
          <Home className="w-4 h-4" />
          Return to Dashboard
        </a>
      </div>
    </div>
  );
}
