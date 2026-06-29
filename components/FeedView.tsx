"use client";

import React, { useState } from "react";
import { CivicIssue } from "../types";
import { CATEGORY_META } from "@/lib/constant";
import { ArrowUp, MapPin, Clock, Star, CheckCircle2, BookmarkPlus } from "lucide-react";
import PinDetailModal from "./PinDetailModal";

interface FeedViewProps {
  issues: CivicIssue[];
  setIssues: React.Dispatch<React.SetStateAction<CivicIssue[]>>;
}

export default function FeedView({ issues, setIssues }: FeedViewProps) {
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [interestedIds, setInterestedIds] = useState<string[]>([]);
  
  // NEW: State for tracking which pin is currently open in the Detail view
  const [selectedPin, setSelectedPin] = useState<CivicIssue | null>(null);

  const handleUpvote = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevents opening the modal when clicking the button
    const hasUpvoted = upvotedIds.includes(id);
    setIssues((prev) => prev.map((p) => p.id === id ? { ...p, upvotes: hasUpvoted ? p.upvotes - 1 : p.upvotes + 1 } : p));
    setUpvotedIds((prev) => hasUpvoted ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  const handleInterest = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevents opening the modal
    const isInterested = interestedIds.includes(id);
    setInterestedIds((prev) => isInterested ? prev.filter((i) => i !== id) : [...prev, id]);
  };

  return (
    <>
      <div className="flex-1 space-y-4 overflow-y-auto pr-2 pb-20 md:pb-0 h-full font-sans">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-lg font-black text-slate-900 tracking-tight">Bandra West Community Feed</h2>
          <p className="text-xs text-slate-500">Live operational data dashboard combining citizen reporting & local lifestyle radar.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {issues.map((pin) => {
            const Meta = CATEGORY_META[pin.category];
            const Icon = Meta.icon;
            const isUpvoted = upvotedIds.includes(pin.id);
            const isInterested = interestedIds.includes(pin.id);

            return (
              <div
                key={pin.id}
                onClick={() => setSelectedPin(pin)} // NEW: Open modal on card click
                className={`cursor-pointer bg-white rounded-2xl border overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
                  pin.type === "event" ? "border-emerald-100 bg-linear-to-b from-white to-emerald-50/10" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-xl bg-slate-100 ${Meta.color}`}><Icon className="w-4 h-4" /></div>
                      <div>
                        <span className="text-xs font-black text-slate-900 block capitalize">{Meta.label}</span>
                        <div className="flex items-center gap-1 text-[10px] text-slate-400"><Clock className="w-3 h-3" /><span>{pin.timestamp}</span></div>
                      </div>
                    </div>

                    {pin.type === "civic" ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-100">Fix Grid</span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-[#1b8751] border border-emerald-100 flex items-center gap-1"><Star className="w-2.5 h-2.5 fill-current" /> Event Discovery</span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug">{pin.title}</h3>
                    <p className="text-xs md:text-sm text-slate-600 mt-1 leading-relaxed line-clamp-2">{pin.description}</p>
                  </div>

                  {pin.image && (
                    <div className="w-full h-36 rounded-xl overflow-hidden mt-2 border border-slate-100">
                      <img src={pin.image} className="w-full h-full object-cover" alt="" />
                    </div>
                  )}
                </div>

                <div className="bg-slate-50/80 px-5 py-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-slate-500 w-full sm:w-1/2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-xs font-semibold truncate text-slate-700">{pin.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    {pin.type === "event" && (
                      <button
                        onClick={(e) => handleInterest(e, pin.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs shadow-2xs active:scale-95 transition-all border ${
                          isInterested ? "bg-indigo-50 border-indigo-200 text-indigo-700" : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                        }`}
                      >
                        {isInterested ? <CheckCircle2 className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                        {isInterested ? "Interested" : "I'm Interested"}
                      </button>
                    )}

                    <button
                      onClick={(e) => handleUpvote(e, pin.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs shadow-2xs active:scale-95 transition-all border ${
                        isUpvoted ? "bg-[#1b8751]/10 border-[#1b8751]/30 text-[#1b8751]" : "bg-white border-slate-200 text-slate-700 hover:border-[#1b8751] hover:text-[#1b8751]"
                      }`}
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                      {pin.upvotes}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* NEW: Render the Detail Modal if a pin is selected */}
      {selectedPin && (
        <PinDetailModal pin={selectedPin} onClose={() => setSelectedPin(null)} />
      )}
    </>
  );
}