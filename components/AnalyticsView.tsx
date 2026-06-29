"use client";

import React from "react";
import { CivicIssue } from "@/types/index";
import { CATEGORY_META } from "@/lib/constant";
import { BarChart3, TrendingUp, ShieldAlert, Sparkles, Activity, MapPin } from "lucide-react";

interface AnalyticsViewProps {
  issues: CivicIssue[];
}

export default function AnalyticsView({ issues }: AnalyticsViewProps) {
  const total = issues.length || 1; // Prevent divide by zero

  // 1. Layer Breakdown (Civic vs Event)
  const civicCount = issues.filter(i => i.type === "civic").length;
  const eventCount = issues.filter(i => i.type === "event").length;
  const civicPercentage = Math.round((civicCount / total) * 100);

  // 2. Status Breakdown (For Civic Issues)
  const civicIssues = issues.filter(i => i.type === "civic");
  const totalCivic = civicIssues.length || 1;
  const pendingCount = civicIssues.filter(i => i.status === "Pending").length;
  const progressCount = civicIssues.filter(i => i.status === "In Progress").length;
  const resolvedCount = civicIssues.filter(i => i.status === "Resolved").length;

  const pendingPct = Math.round((pendingCount / totalCivic) * 100);
  const progressPct = Math.round((progressCount / totalCivic) * 100);
  const resolvedPct = Math.round((resolvedCount / totalCivic) * 100);

  // 3. Category Distribution
  const categoryCounts = issues.reduce((acc, issue) => {
    acc[issue.category] = (acc[issue.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // Top 5 categories

  return (
    <div className="flex-1 space-y-6 overflow-y-auto pr-2 pb-20 md:pb-0 h-full font-sans">
      
      {/* Header */}
      <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Executive Summary</h2>
          <p className="text-xs text-slate-500 font-medium mt-1">Real-time infographic breakdown of Bandra West</p>
        </div>
        <div className="bg-[#1b8751]/10 text-[#1b8751] p-2 rounded-xl border border-[#1b8751]/20">
          <Activity className="w-5 h-5" />
        </div>
      </div>

      {/* KPI Top Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Active Pins", val: issues.length, icon: MapPin, bg: "bg-slate-100 text-slate-700" },
          { label: "Civic Reports", val: civicCount, icon: ShieldAlert, bg: "bg-rose-50 text-rose-600" },
          { label: "Pulse Events", val: eventCount, icon: Sparkles, bg: "bg-indigo-50 text-indigo-600" },
          { label: "Trending Upvotes", val: issues.reduce((acc, curr) => acc + curr.upvotes, 0), icon: TrendingUp, bg: "bg-emerald-50 text-[#1b8751]" }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col gap-2 shadow-xs hover:shadow-md transition-all">
            <div className={`p-2.5 rounded-xl w-fit ${stat.bg}`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-2xl font-black text-slate-900 leading-none">{stat.val}</span>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider mt-1">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Infographic Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Infographic 1: Status Donut Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <h3 className="font-extrabold text-sm text-slate-900 mb-6 uppercase tracking-wider">Civic Resolution Status</h3>
          
          <div className="flex items-center gap-6">
            {/* Pure CSS SVG Donut Chart */}
            <div className="relative w-32 h-32 shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* Background Ring */}
                <path className="text-slate-100" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                {/* Resolved (Emerald) */}
                <path className="text-emerald-500" strokeDasharray={`${resolvedPct}, 100`} strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                {/* In Progress (Amber) */}
                <path className="text-amber-500" strokeDasharray={`${progressPct}, 100`} strokeDashoffset={`-${resolvedPct}`} strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                {/* Pending (Rose) */}
                <path className="text-rose-500" strokeDasharray={`${pendingPct}, 100`} strokeDashoffset={`-${resolvedPct + progressPct}`} strokeWidth="4" stroke="currentColor" fill="none" strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              {/* Inner Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-slate-900">{totalCivic}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">Issues</span>
              </div>
            </div>

            {/* Legend */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Resolved
                </div>
                <span className="text-xs font-black">{resolvedPct}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div> In Progress
                </div>
                <span className="text-xs font-black">{progressPct}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <div className="w-3 h-3 rounded-full bg-rose-500"></div> Pending
                </div>
                <span className="text-xs font-black">{pendingPct}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Infographic 2: Layer Distribution */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <h3 className="font-extrabold text-sm text-slate-900 mb-4 uppercase tracking-wider">Network Density</h3>
          
          <div className="space-y-5 flex-1 flex flex-col justify-center">
            {/* Visual Progress Bar */}
            <div className="h-4 w-full bg-indigo-100 rounded-full overflow-hidden flex">
              <div className="h-full bg-rose-500 transition-all duration-1000" style={{ width: `${civicPercentage}%` }}></div>
              <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${100 - civicPercentage}%` }}></div>
            </div>

            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
              <div>
                <div className="flex items-center gap-1.5 text-rose-600 font-bold text-xs mb-1">
                  <ShieldAlert className="w-3.5 h-3.5" /> Civic Fixes
                </div>
                <span className="text-lg font-black text-slate-900">{civicPercentage}%</span>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1.5 justify-end text-indigo-600 font-bold text-xs mb-1">
                  Pulse Events <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-lg font-black text-slate-900">{100 - civicPercentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Infographic 3: Top Categories Bar Chart (Spans full width) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs md:col-span-2">
          <h3 className="font-extrabold text-sm text-slate-900 mb-6 uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-slate-400" />
            Top Issue & Event Categories
          </h3>
          
          <div className="space-y-4">
            {sortedCategories.map(([categoryKey, count], index) => {
              const meta = CATEGORY_META[categoryKey as keyof typeof CATEGORY_META];
              const Icon = meta.icon;
              const percentage = Math.round((count / total) * 100);

              return (
                <div key={categoryKey} className="group">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 font-mono w-4">{index + 1}.</span>
                      <Icon className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 transition-colors" />
                      {meta.label}
                    </div>
                    <span>{count} Pins ({percentage}%)</span>
                  </div>
                  {/* Horizontal Bar Chart line */}
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${meta.bg} rounded-full transition-all duration-1000 ease-out`} 
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}