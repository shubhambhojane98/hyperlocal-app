"use client";

import React from "react";
import { CivicIssue } from "@/types/index";
import { CATEGORY_META } from "@/lib/constant";
import { X, MapPin, Clock, Users, Ticket, Navigation, CheckCircle2, Circle, ExternalLink } from "lucide-react";

interface PinDetailModalProps {
  pin: CivicIssue;
  onClose: () => void;
}

export default function PinDetailModal({ pin, onClose }: PinDetailModalProps) {
  const Meta = CATEGORY_META[pin.category];

  // Civic Progress Tracker Logic
  const civicSteps = ["Submitted", "In Review", "Resolved", "Closed"];
  let currentStepIndex = 0;
  if (pin.status === "In Review" || pin.status === "In Progress") currentStepIndex = 1;
  if (pin.status === "Resolved") currentStepIndex = 2;
  if (pin.status === "Closed") currentStepIndex = 3;

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-[9999] flex flex-col justify-end md:justify-center md:items-center p-0 md:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full md:max-w-xl rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col h-[90vh] md:h-auto md:max-h-[90vh] animate-in slide-in-from-bottom duration-300 overflow-hidden">
        
        {/* Header / Hero Image */}
        <div className="relative h-48 md:h-64 shrink-0 bg-slate-100 group">
          {pin.image ? (
            <img src={pin.image} className="w-full h-full object-cover" alt={pin.title} />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-slate-100">
              <Meta.icon className="w-16 h-16 text-slate-300" />
            </div>
          )}
          
          {/* Top Controls Overlay */}
          <div className="absolute top-0 left-0 w-full p-4 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent">
            <span className={`px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase backdrop-blur-md border ${pin.type === "civic" ? "bg-rose-500/80 text-white border-rose-400" : "bg-[#1b8751]/80 text-white border-[#1b8751]"}`}>
              {pin.type === "civic" ? "🚨 Civic Action" : "✨ Local Event"}
            </span>
            <button onClick={onClose} className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* Title & Core Meta */}
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">{pin.title}</h2>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
              <span className="flex items-center gap-1"><Meta.icon className="w-4 h-4" /> {Meta.label}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {pin.timestamp}</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {pin.location.split(",")[0]}</span>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {pin.description}
          </p>

          {/* ============================================== */}
          {/* CONDITIONAL RENDER: CIVIC ISSUE TRACKER        */}
          {/* ============================================== */}
          {pin.type === "civic" && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">Resolution Pipeline</h3>
              <div className="relative border border-slate-100 rounded-2xl p-6 bg-white shadow-xs">
                {/* Connecting Line */}
                <div className="absolute left-[39px] top-8 bottom-8 w-0.5 bg-slate-100"></div>
                
                <div className="space-y-6 relative">
                  {civicSteps.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    
                    return (
                      <div key={step} className="flex items-center gap-4">
                        <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-4 border-white ${isCompleted ? 'bg-[#1b8751] text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}>
                          {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-3 h-3" />}
                        </div>
                        <div>
                          <p className={`text-sm font-black ${isCurrent ? 'text-[#1b8751]' : isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>{step}</p>
                          {isCurrent && <p className="text-[10px] font-bold text-slate-500 mt-0.5">Current operational phase</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ============================================== */}
          {/* CONDITIONAL RENDER: EVENT / DISCOVERY DETAILS  */}
          {/* ============================================== */}
          {pin.type === "event" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl">
                  <Users className="w-5 h-5 text-indigo-600 mb-2" />
                  <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Social Proof</p>
                  <p className="text-lg font-black text-indigo-950">{pin.interestedCount || Math.floor(Math.random() * 200) + 12} Interested</p>
                </div>
                <div className="bg-violet-50 border border-violet-100 p-4 rounded-2xl">
                  <Ticket className="w-5 h-5 text-violet-600 mb-2" />
                  <p className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Access Info</p>
                  <p className="text-lg font-black text-violet-950">{pin.price || "Free Entry"}</p>
                </div>
              </div>

              {pin.eventTime && (
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Schedule</p>
                    <p className="text-sm font-bold text-slate-900">{pin.eventTime}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions Row */}
        <div className="p-4 border-t border-slate-100 bg-white md:rounded-b-3xl shrink-0 grid grid-cols-2 gap-3 pb-safe">
          <a 
            href={`https://www.google.com/maps/dir/?api=1&destination=${pin.lat},${pin.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-black flex items-center justify-center gap-2 transition-all"
          >
            <Navigation className="w-4 h-4 text-slate-400" /> How to Reach
          </a>

          {pin.type === "event" ? (
            <a 
              href="https://in.bookmyshow.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-rose-600/20 transition-all"
            >
              Book Now <ExternalLink className="w-4 h-4" />
            </a>
          ) : (
            <button onClick={onClose} className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20 transition-all">
              Acknowledge
            </button>
          )}
        </div>
      </div>
    </div>
  );
}