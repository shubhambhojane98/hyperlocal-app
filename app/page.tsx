"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MapPin,
  BarChart3,
  ListFilter,
  Plus,
  Bell,
  Loader2,
} from "lucide-react";
import { CivicIssue } from "@/types/index";
import Onboarding from "@/components/Onboarding";
import FeedView from "@/components/FeedView";
import AnalyticsView from "@/components/AnalyticsView";
import ReportModal from "@/components/ReportModal";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-slate-100 animate-pulse">
      <Loader2 className="w-8 h-8 text-[#1b8751] animate-spin" />
    </div>
  ),
});

const BRAND_NEW_INTELLIGENCE_DATA: CivicIssue[] = [
  // --- EXISTING DISCOVERY & EVENT PINS ---
  {
    id: "m1",
    type: "event",
    category: "restaurant",
    title: "Mokai 2.0 Matcha Bar",
    description:
      "Viral match cafe relocated to Pali Naka. Features a beautiful two-level layout and Mumbai's very first custom floating matcha bar!",
    location: "600-602, Hill Crest Building, Pali Naka, Bandra West",
    lat: 19.0621,
    lng: 72.8285,
    upvotes: 142,
    timestamp: "Live Now",
    image:
      "https://lindagoeseast.com/wp-content/uploads/10-Incredibly-Delicious-Matcha-Cafes-in-Seoul-scaled.jpg",
  },
  {
    id: "e1",
    type: "event",
    category: "event",
    title: "Doolally Weekly Pub Quiz",
    description:
      "The classic neighborhood trivia night! Compete with local teams over fresh brews.",
    location: "Doolally Taproom, Bandra West",
    lat: 19.0595,
    lng: 72.831,
    eventTime: "Every Wednesday, 8:30 PM",
    upvotes: 89,
    timestamp: "Weekly",
  },
  {
    id: "e2",
    type: "event",
    category: "event",
    title: "India Rising | Road to EWC 2026",
    description:
      "India Rising: Road to EWC 2026, powered by BASF, is India’s biggest gaming and youth culture festival, bringing together competition, creators, community, and the nation’s official pathway to the Esports World Cup under one roof.",
    location: "Jio World Convention Centre, Mumbai",
    lat: 19.0626,
    lng: 72.8677,
    eventTime: "Sat, 4 Jul, 10:00 AM",
    upvotes: 543,
    timestamp: "9.30 AM Onwards Gate Open",
    image:
      "https://cdn.district.in/assets/events/publisher/event_cover_image_horizontal/01KTXZHAQSS4C01TDRF0VWFPS0.jpeg",
  },
  {
    id: "o1",
    type: "event",
    category: "offer",
    title: "Broadway Mega Launch Perks",
    description:
      "Explore 40,000 sq ft across 4 floors with over 200 cosmetic and apparel brands. Launch week features up to 20% discount vouchers.",
    location: "Hill Road, Bandra West",
    lat: 19.058,
    lng: 72.8335,
    offerDetails: "20% OFF Launch Voucher",
    upvotes: 210,
    timestamp: "Limited Time",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&auto=format&fit=crop&q=60",
  },

  // --- EXISTING CIVIC PIN ---
  {
    id: "c1",
    type: "civic",
    category: "safety",
    title: "Protest Campaign: Carter Road LED Hoardings",
    description:
      "70+ residents mobilized opposing installation of 35 massive commercial digital LED advertising boards citing CRZ-III environmental violations.",
    location: "Carter Road Promenade, Bandra West",
    lat: 19.066,
    lng: 72.8245,
    status: "Pending",
    upvotes: 312,
    timestamp: "Active Dispute",
  },

  // --- NEW CIVIC PINS FROM DOCUMENT ---
  {
    id: "c2",
    type: "civic",
    category: "water",
    title: "Severe Drainage Waterlogging",
    description:
      "Heavy monsoon rains causing drainage backup and severe waterlogging in historically vulnerable low-lying village lanes.",
    location: "Chuim Village, Bandra West",
    lat: 19.0685,
    lng: 72.826,
    status: "Pending",
    upvotes: 156,
    timestamp: "2 hours ago",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr5rJ3imtywbeH_uA3orxZDyitmGn5qXQWmg&s",
  },
  {
    id: "c3",
    type: "civic",
    category: "potholes",
    title: "Post-Monsoon Pothole Formation",
    description:
      "Multiple deep potholes have formed on the main road after recent heavy rains, causing traffic slowdowns and hazards for two-wheelers.",
    location: "Perry Cross Road, Bandra West",
    lat: 19.059,
    lng: 72.8295,
    status: "Pending",
    upvotes: 84,
    timestamp: "5 hours ago",
    image: "https://images.indianexpress.com/2024/08/potholes-1600.jpg",
  },
  {
    id: "c4",
    type: "civic",
    category: "safety",
    title: "High Tide & Monsoon Safety Hazard",
    description:
      "Monsoon high tides crashing onto the promenade. Urgent need for better crowd management and safety warnings to prevent accidents.",
    location: "Bandstand Promenade, Bandra West",
    lat: 19.046,
    lng: 72.818,
    status: "In Progress",
    upvotes: 204,
    timestamp: "1 day ago",
    image:
      "https://c8.alamy.com/comp/CWKBNW/brighton-beach-warning-sign-CWKBNW.jpg",
  },
  {
    id: "c5",
    type: "civic",
    category: "garbage",
    title: "Delayed Garbage Collection in Lanes",
    description:
      "Recurring complaints of delayed garbage collection in the narrow heritage village lanes, creating hygiene concerns during the monsoon season.",
    location: "Chapel Road / Ranwar, Bandra West",
    lat: 19.053,
    lng: 72.828,
    status: "Pending",
    upvotes: 62,
    timestamp: "12 hours ago",
    image:
      "https://www.shutterstock.com/image-photo/people-throwing-garbage-on-side-260nw-2629616763.jpg",
  },
];

function MainAppContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeView = searchParams.get("view") || "map";

  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const [issues, setIssues] = useState<CivicIssue[]>(
    BRAND_NEW_INTELLIGENCE_DATA,
  );
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [draftLocation, setDraftLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    setIsOnboarded(!!localStorage.getItem("pushthepin_onboarded"));
    const saved = localStorage.getItem("pushthepin_hybrid_data");
    if (saved) setIssues(JSON.parse(saved));
  }, []);

  const handleOpenReport = (location?: { lat: number; lng: number }) => {
    setDraftLocation(location || null);
    setIsReportModalOpen(true);
  };

  const handlePublish = (newPin: any) => {
    const updated = [
      {
        ...newPin,
        id: Math.random().toString(),
        upvotes: 1,
        timestamp: "Just now",
      },
      ...issues,
    ];
    setIssues(updated);
    localStorage.setItem("pushthepin_hybrid_data", JSON.stringify(updated));
    setIsReportModalOpen(false);
    setDraftLocation(null);
    setNotifications([`Successfully pinned to Bandra ${newPin.type} grid!`]);
  };

  if (isOnboarded === null) return null;
  if (!isOnboarded)
    return (
      <Onboarding
        onComplete={() => {
          localStorage.setItem("pushthepin_onboarded", "true");
          setIsOnboarded(true);
        }}
      />
    );

  return (
    <div className="h-screen bg-slate-50 text-slate-900 font-sans flex flex-col overflow-hidden">
      {notifications.length > 0 && (
        <div className="fixed top-4 right-4 z-[9999] bg-slate-900 text-white p-4 rounded-xl shadow-xl flex items-center gap-2 border-l-4 border-[#1b8751]">
          <Bell className="w-4 h-4 text-[#1b8751]" />
          <p className="text-xs font-bold">{notifications[0]}</p>
        </div>
      )}

      <header className="bg-white border-b border-slate-200 z-40 shadow-xs shrink-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#1b8751] text-white p-2 rounded-xl">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <span className="text-md md:text-lg font-black tracking-tight block">
                PushThe<span className="text-[#1b8751]">Pin</span>
              </span>
              <span className="text-[10px] text-slate-400 block font-bold tracking-widest uppercase">
                Community Hub
              </span>
            </div>
          </div>

          <div className="hidden md:flex bg-slate-100 p-1 rounded-xl">
            {["map", "feed", "analytics"].map((v) => (
              <button
                key={v}
                onClick={() => router.push(`?view=${v}`)}
                className={`px-4 py-2 rounded-lg text-xs font-bold capitalize ${activeView === v ? "bg-white text-[#1b8751] shadow-xs" : "text-slate-500"}`}
              >
                {v} View
              </button>
            ))}
          </div>

          <button
            onClick={() => handleOpenReport()}
            className="bg-[#1b8751] hover:bg-[#15693e] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Drop Pin Anchor
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto relative overflow-hidden flex flex-col md:p-4">
        {activeView === "map" && (
          <MapView issues={issues} onMapClickAdd={handleOpenReport} />
        )}
        {activeView === "feed" && (
          <FeedView issues={issues} setIssues={setIssues} />
        )}
        {activeView === "analytics" && <AnalyticsView issues={issues} />}
      </main>

      <nav className="md:hidden bg-white border-t border-slate-200 flex items-center justify-around h-16 shrink-0 z-40 pb-safe">
        {["map", "feed", "analytics"].map((v) => (
          <button
            key={v}
            onClick={() => router.push(`?view=${v}`)}
            className={`flex flex-col items-center justify-center w-full h-full text-[10px] font-bold capitalize ${activeView === v ? "text-[#1b8751]" : "text-slate-400"}`}
          >
            <span>{v}</span>
          </button>
        ))}
      </nav>

      {isReportModalOpen && (
        <ReportModal
          draftLocation={draftLocation}
          onClose={() => {
            setIsReportModalOpen(false);
            setDraftLocation(null);
          }}
          onSubmit={handlePublish}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <MainAppContent />
    </Suspense>
  );
}
