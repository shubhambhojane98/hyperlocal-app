"use client";

import React, { useState } from "react";
import { Shield, Navigation, Building2, CheckCircle2 } from "lucide-react";

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [detecting, setDetecting] = useState(false);

  const simulateLocation = () => {
    setDetecting(true);
    setTimeout(() => { setStep(2); setDetecting(false); }, 1500);
  };

  return (
    <div className="h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden text-white">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1b8751_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="w-full max-w-md bg-slate-800/80 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-8 relative z-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 bg-[#1b8751]/20 text-[#1b8751] rounded-2xl mb-3"><Building2 className="w-8 h-8" /></div>
          <h1 className="text-2xl font-black">PushThePin</h1>
          <p className="text-slate-400 text-sm mt-1">Hyper-Local Civic Infrastructure</p>
        </div>

        {step === 1 ? (
          <div className="space-y-6">
            <button onClick={simulateLocation} disabled={detecting} className="w-full bg-[#1b8751] hover:bg-[#15693e] text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2">
              {detecting ? "Locating Ward Data..." : <><Navigation className="w-4 h-4" /> Verify My Location</>}
            </button>
          </div>
        ) : (
          <div className="space-y-6 text-center animate-in fade-in zoom-in-95">
            <div className="bg-[#1b8751]/10 border border-[#1b8751]/30 rounded-2xl p-6">
              <CheckCircle2 className="w-12 h-12 text-[#1b8751] mx-auto mb-2" />
              <h2 className="text-xl font-extrabold text-slate-100">Bandra West, Ward H-West</h2>
            </div>
            <button onClick={onComplete} className="w-full bg-[#1b8751] text-white font-bold h-12 rounded-xl">Enter Live Feed</button>
          </div>
        )}
      </div>
    </div>
  );
}