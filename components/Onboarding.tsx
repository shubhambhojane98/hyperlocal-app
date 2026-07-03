"use client";

import React, { useState } from "react";
import { 
  Navigation, 
  ShieldAlert, 
  Sparkles, 
  Activity, 
  ArrowRight, 
  MapPin, 
  CheckCircle2, 
  Globe2,
  BarChart3
} from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<"landing" | "detecting" | "locked">("landing");

  const simulateLocationLock = () => {
    setStep("detecting");
    setTimeout(() => {
      setStep("locked");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#1b8751]/20 flex flex-col relative overflow-hidden">
      
      {/* Decorative Background Grid (City Blueprint Aesthetic) */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '32px 32px' }}>
      </div>
      
      {/* Abstract Green Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1b8751]/10 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#1b8751]/10 rounded-full blur-3xl z-0 pointer-events-none"></div>

      {/* Navbar */}
      <header className="relative z-10 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-[#1b8751] text-white p-2.5 rounded-xl shadow-lg shadow-[#1b8751]/20">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tight block leading-none">
              PushThe<span className="text-[#1b8751]">Pin</span>
            </span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500">
          <span className="hover:text-slate-900 cursor-pointer transition-colors">How it Works</span>
          <span className="hover:text-slate-900 cursor-pointer transition-colors">City Data</span>
          <span className="hover:text-slate-900 cursor-pointer transition-colors">Community</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-7xl w-full mx-auto px-6 py-12 md:py-0">
        
        {step === "landing" && (
          <div className="w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center animate-in fade-in duration-700">
            
            {/* Left Column: Copy & CTA */}
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#1b8751] text-xs font-black uppercase tracking-wider">
                <Globe2 className="w-4 h-4" /> Live in Bandra West
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.1]">
                Your City. <br />
                Your Voice. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1b8751] to-emerald-400">
                  Your Radar.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-500 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                The ultimate hyper-local hub. Report civic issues directly to municipal teams, discover trending local events, and track your neighborhood's pulse in real-time.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
                <button 
                  onClick={simulateLocationLock}
                  className="w-full sm:w-auto px-8 py-4 bg-[#1b8751] hover:bg-[#15693e] text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-[#1b8751]/20 transition-all hover:scale-105 active:scale-95"
                >
                  Enter Neighborhood Hub <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Column: Floating Feature Cards */}
            <div className="relative w-full max-w-lg mx-auto lg:mr-0 aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-100 rounded-[3rem] rotate-3 scale-95 border border-slate-200"></div>
              <div className="absolute inset-0 bg-white rounded-[3rem] -rotate-3 border border-slate-100 shadow-2xl flex flex-col p-8 justify-center gap-6">
                
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-rose-50 border border-rose-100 transform transition-transform hover:-translate-y-1">
                  <div className="bg-rose-500 text-white p-3 rounded-xl shrink-0"><ShieldAlert className="w-6 h-6" /></div>
                  <div>
                    <h3 className="font-black text-slate-900 text-lg">Fix The Grid</h3>
                    <p className="text-sm text-slate-600 font-medium">Pin potholes, water leaks, and safety hazards. Track resolution instantly.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-indigo-50 border border-indigo-100 transform transition-transform hover:-translate-y-1">
                  <div className="bg-indigo-500 text-white p-3 rounded-xl shrink-0"><Sparkles className="w-6 h-6" /></div>
                  <div>
                    <h3 className="font-black text-slate-900 text-lg">Event Discovery</h3>
                    <p className="text-sm text-slate-600 font-medium">Find new cafe openings, community pub quizzes, and exclusive local offers.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-100 transform transition-transform hover:-translate-y-1">
                  <div className="bg-[#1b8751] text-white p-3 rounded-xl shrink-0"><BarChart3 className="w-6 h-6" /></div>
                  <div>
                    <h3 className="font-black text-slate-900 text-lg">Live Analytics</h3>
                    <p className="text-sm text-slate-600 font-medium">View municipal response times and neighborhood trend infographics.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* Transition States (Detecting & Locked) */}
        {(step === "detecting" || step === "locked") && (
          <div className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-2xl text-center animate-in zoom-in-95 duration-300">
            
            {step === "detecting" ? (
              <div className="space-y-6">
                <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-[#1b8751] rounded-full border-t-transparent animate-spin"></div>
                  <Navigation className="w-8 h-8 text-[#1b8751]" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Locating Vector...</h2>
                  <p className="text-slate-500 font-medium mt-2">Triangulating your position to sync with the nearest municipal data grid.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-24 h-24 mx-auto bg-emerald-50 rounded-full flex items-center justify-center border-4 border-emerald-100">
                  <CheckCircle2 className="w-12 h-12 text-[#1b8751]" />
                </div>
                <div>
                  <span className="text-xs font-black text-[#1b8751] uppercase tracking-widest block mb-1">Location Locked</span>
                  <h2 className="text-3xl font-black text-slate-900">Bandra West</h2>
                  <p className="text-slate-500 font-medium mt-2 mb-6">Connected to Ward H-West Administration and Local Event Radars.</p>
                </div>
                <button 
                  onClick={onComplete}
                  className="w-full py-4 bg-[#1b8751] hover:bg-[#15693e] text-white rounded-2xl font-black text-lg shadow-xl shadow-[#1b8751]/20 transition-all hover:scale-105 active:scale-95"
                >
                  Access Live Map
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      {step === "landing" && (
        <footer className="relative z-10 w-full py-6 text-center text-slate-400 font-bold text-xs tracking-wider uppercase border-t border-slate-200 mt-auto bg-white/50 backdrop-blur-md">
          OpenStreetMap Enabled • Secure Local Anchoring • PushThePin Prototype
        </footer>
      )}
    </div>
  );
}