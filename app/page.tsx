"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, BarChart3, ListFilter, Plus, Bell, Loader2 } from "lucide-react";
import { CivicIssue } from "@/types";
import Onboarding from "@/components/Onboarding";
import FeedView from "@/components/FeedView";
import AnalyticsView from "@/components/AnalyticsView";
import ReportModal from "@/components/ReportModal";
import dynamic from "next/dynamic";

// Dynamically import the map
const MapView = dynamic(() => import("@/components/MapView"), { 
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-slate-100 animate-pulse">
      <Loader2 className="w-8 h-8 text-[#1b8751] animate-spin mb-4" />
      <p className="text-slate-500 font-bold ml-2">Loading Map Data...</p>
    </div>
  )
});

const INITIAL_ISSUES: CivicIssue[] = [
  {
    id: "1",
    category: "potholes",
    title: "Deep Pothole near Carter Road",
    description: "Main road hazard causing vehicles to swerve dangerously near the promenade.",
    location: "Carter Road, Bandra West, Mumbai",
    lat: 19.066,
    lng: 72.825,
    status: "Pending",
    upvotes: 24,
    timestamp: "2 hours ago",
    image: "https://meonuk.com/cdn/shop/articles/Thumbnail_4498d3df-201d-4d32-bf96-0a8565c20d11.png?v=1725619780"
  },
  {
    id: "2",
    category: "water",
    title: "Water Pipeline Leakage",
    description: "Continuous freshwater drinking supply line leakage flooding the side alley.",
    location: "Hill Road, Bandra West, Mumbai",
    lat: 19.058,
    lng: 72.830,
    status: "In Progress",
    upvotes: 42,
    timestamp: "5 hours ago",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMmZ5zennbohlmAYar-zJXCfP2TNLBMrbYrpqyhc6n1w&s=10"
  }
];

// 1. We extract the main logic into an inner component so we can wrap it in Suspense
function MainAppContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Read the active view from the URL (defaults to "map")
  const urlView = searchParams.get("view") as "map" | "feed" | "analytics" | null;
  const activeView = urlView || "map";

  // State
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null); // Null indicates loading state
  const [issues, setIssues] = useState<CivicIssue[]>(INITIAL_ISSUES);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [draftLocation, setDraftLocation] = useState<{lat: number, lng: number} | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);

  // 2. Load cached data on initial mount
  useEffect(() => {
    // Check if user already onboarded
    const hasOnboarded = localStorage.getItem("pushthepin_onboarded");
    setIsOnboarded(!!hasOnboarded);

    // Load saved issues (so custom pins survive reload!)
    const savedIssues = localStorage.getItem("pushthepin_issues");
    if (savedIssues) {
      setIssues(JSON.parse(savedIssues));
    }
  }, []);

  // 3. Helper to change tabs and update URL simultaneously
  const changeTab = (view: "map" | "feed" | "analytics") => {
    router.push(`?view=${view}`);
  };

  const completeOnboarding = () => {
    localStorage.setItem("pushthepin_onboarded", "true");
    setIsOnboarded(true);
  };

  const handleOpenReport = (location?: {lat: number, lng: number}) => {
    setDraftLocation(location || null);
    setIsReportModalOpen(true);
  };

  const triggerNotification = (message: string) => {
    setNotifications((prev) => [message, ...prev]);
    setTimeout(() => setNotifications((prev) => prev.filter((n) => n !== message)), 4000);
  };

  const handleAddIssue = (newIssue: any) => {
    const formattedIssue = {
      ...newIssue, 
      id: Math.random().toString(), 
      upvotes: 1, 
      status: "Pending", 
      timestamp: "Just now"
    };
    
    const updatedIssues = [formattedIssue, ...issues];
    setIssues(updatedIssues);
    
    // Save to local storage so it survives reload
    localStorage.setItem("pushthepin_issues", JSON.stringify(updatedIssues));
    
    setIsReportModalOpen(false);
    setDraftLocation(null);
    triggerNotification(`Report pinned successfully in ${newIssue.location}`);
  };

  // Prevent hydration mismatch by showing nothing until local storage is checked
  if (isOnboarded === null) {
    return <div className="h-screen bg-slate-900 flex items-center justify-center" />;
  }

  if (!isOnboarded) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  return (
    <div className="h-screen bg-slate-50 text-slate-900 font-sans flex flex-col overflow-hidden">
      
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-[999] flex flex-col gap-2 max-w-md w-full pointer-events-none px-4">
        {notifications.map((note, idx) => (
          <div key={idx} className="pointer-events-auto bg-slate-900 text-white p-4 rounded-xl shadow-xl flex items-start gap-3 border-l-4 border-[#1b8751] animate-in slide-in-from-top duration-300">
            <Bell className="w-5 h-5 text-[#1b8751] shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{note}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 z-40 shadow-sm shrink-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#1b8751] text-white p-1.5 md:p-2 rounded-xl shadow-md">
              <MapPin className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <span className="text-lg md:text-xl font-black tracking-tight block leading-tight">
                PushThe<span className="text-[#1b8751]">Pin</span>
              </span>
              <span className="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase">Bandra West</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
            {(["map", "feed", "analytics"] as const).map((view) => (
              <button
                key={view}
                onClick={() => changeTab(view)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                  activeView === view ? "bg-white text-[#1b8751] shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {view === "map" && <MapPin className="w-4 h-4" />}
                {view === "feed" && <ListFilter className="w-4 h-4" />}
                {view === "analytics" && <BarChart3 className="w-4 h-4" />}
                {view}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleOpenReport()}
            className="hidden md:flex bg-[#1b8751] hover:bg-[#15693e] text-white font-bold px-4 py-2.5 rounded-xl transition-all items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" /> Report Issue
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto md:p-4 overflow-hidden relative flex flex-col">
        {activeView === "map" && <MapView issues={issues} onMapClickAdd={handleOpenReport} />}
        {activeView === "feed" && <FeedView issues={issues} setIssues={setIssues} />}
        {activeView === "analytics" && <AnalyticsView issues={issues} />}
      </main>

      {/* Mobile FAB */}
      <button
        onClick={() => handleOpenReport()}
        className="md:hidden absolute bottom-20 right-4 z-50 bg-[#1b8751] text-white p-4 rounded-full shadow-xl shadow-[#1b8751]/30 active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden bg-white border-t border-slate-200 flex items-center justify-around h-16 shrink-0 z-40 pb-safe">
        {(["map", "feed", "analytics"] as const).map((view) => (
          <button
            key={view}
            onClick={() => changeTab(view)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
              activeView === view ? "text-[#1b8751]" : "text-slate-400"
            }`}
          >
            {view === "map" && <MapPin className="w-5 h-5" />}
            {view === "feed" && <ListFilter className="w-5 h-5" />}
            {view === "analytics" && <BarChart3 className="w-5 h-5" />}
            <span className="text-[10px] font-bold capitalize">{view}</span>
          </button>
        ))}
      </nav>

      {/* Report Modal */}
      {isReportModalOpen && (
        <ReportModal 
          draftLocation={draftLocation}
          onClose={() => { setIsReportModalOpen(false); setDraftLocation(null); }} 
          onSubmit={handleAddIssue} 
        />
      )}
    </div>
  );
}

// 4. Wrap everything in a Suspense boundary (Next.js requirement for useSearchParams)
export default function PushThePinApp() {
  return (
    <Suspense fallback={
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 text-[#1b8751] animate-spin" />
      </div>
    }>
      <MainAppContent />
    </Suspense>
  );
}