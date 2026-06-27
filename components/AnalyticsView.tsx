"use client";

import React from "react";
import { CivicIssue } from "../types";
import { BarChart3, TrendingUp, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function AnalyticsView({ issues }: { issues: CivicIssue[] }) {
  const pendingCount = issues.filter(i => i.status === "Pending").length;
  const progressCount = issues.filter(i => i.status === "In Progress").length;

  return (
    <div className="flex-1 space-y-6 overflow-y-auto pr-2 pb-20 md:pb-0 h-full">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Municipal Insights Panel</h2>
        <p className="text-xs text-slate-500">Live operational transparency data for Ward H-West</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Anchors", val: `${issues.length} Active`, icon: BarChart3, bg: "bg-slate-100 text-slate-700" },
          { label: "In Progress", val: `${progressCount} Fixes`, icon: TrendingUp, bg: "bg-amber-50 text-amber-600" },
          { label: "Awaiting Dispatch", val: `${pendingCount} Open`, icon: ShieldAlert, bg: "bg-rose-50 text-rose-600" },
          { label: "Resolved Week", val: `63 Issues`, icon: CheckCircle2, bg: "bg-emerald-50 text-emerald-600" }
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col md:flex-row md:items-center gap-3 shadow-sm">
            <div className={`p-3 rounded-xl w-fit ${stat.bg}`}><stat.icon className="w-5 h-5" /></div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">{stat.label}</span>
              <span className="text-lg font-black text-slate-900 leading-tight">{stat.val}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}