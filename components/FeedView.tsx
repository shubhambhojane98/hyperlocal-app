"use client";

import React from "react";
import { CivicIssue } from "../types";
import { CATEGORY_META } from "@/lib/constant";
import { ArrowUp, MapPin, Clock } from "lucide-react";

interface FeedViewProps {
  issues: CivicIssue[];
  setIssues: React.Dispatch<React.SetStateAction<CivicIssue[]>>;
}

export default function FeedView({ issues, setIssues }: FeedViewProps) {
  const handleUpvote = (id: string) => {
    setIssues(prev => prev.map(issue => issue.id === id ? { ...issue, upvotes: issue.upvotes + 1 } : issue));
  };

  return (
    <div className="flex-1 space-y-4 overflow-y-auto pr-2 pb-20 md:pb-0 h-full">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Active Civic Feed</h2>
        <p className="text-xs text-slate-500">Real-time reports filed across Bandra West</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {issues.map((issue) => {
          const Meta = CATEGORY_META[issue.category];
          const Icon = Meta.icon;

          return (
            <div key={issue.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-xl bg-slate-100 ${Meta.color}`}><Icon className="w-4 h-4" /></div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block capitalize">{issue.category}</span>
                      <div className="flex items-center gap-1 text-[11px] text-slate-400"><Clock className="w-3 h-3" /><span>{issue.timestamp}</span></div>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${issue.status === "Resolved" ? "bg-emerald-50 text-emerald-700" : issue.status === "In Progress" ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-700"}`}>{issue.status}</span>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">{issue.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 line-clamp-2">{issue.description}</p>
                </div>
                {issue.image && <div className="w-full h-60 rounded-xl overflow-hidden mt-2"><img src={issue.image} className="w-full h-full object-cover" alt="" /></div>}
              </div>
              <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1 text-slate-500 w-2/3">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-xs font-semibold truncate">{issue.location}</span>
                </div>
                <button onClick={() => handleUpvote(issue.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 font-bold text-xs shadow-sm active:scale-95"><ArrowUp className="w-3.5 h-3.5" />{issue.upvotes}</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}