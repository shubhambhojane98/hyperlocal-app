"use client";

import React, { useState, useEffect } from "react";
import { IssueCategory, CivicIssue } from "../types";
import { CATEGORY_META } from "@/lib/constant";
import { X, Camera, MapPin, Loader2, Landmark, Sparkles } from "lucide-react";

interface ReportModalProps {
  onClose: () => void;
  onSubmit: (issue: Omit<CivicIssue, "id" | "upvotes" | "timestamp">) => void;
  draftLocation: { lat: number; lng: number } | null;
}

export default function ReportModal({ onClose, onSubmit, draftLocation }: ReportModalProps) {
  const [type, setType] = useState<"civic" | "event">("civic");
  const [category, setCategory] = useState<IssueCategory>("potholes");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [metaInfo, setMetaInfo] = useState(""); 
  const [mockPhoto, setMockPhoto] = useState("");

  const [address, setAddress] = useState("Resolving geo-tags...");
  const [loadingGeo, setLoadingGeo] = useState(true);

  const lat = draftLocation?.lat || 19.060;
  const lng = draftLocation?.lng || 72.827;

  useEffect(() => {
    setCategory(type === "civic" ? "potholes" : "restaurant");

    async function reverseGeocode() {
      setLoadingGeo(true);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18`);
        const data = await res.json();
        setAddress(data?.display_name ? data.display_name.split(",").slice(0, 3).join(", ") : "Bandra West, Ward H-West");
      } catch {
        setAddress("Bandra West Hub Matrix");
      } finally {
        setLoadingGeo(false);
      }
    }
    reverseGeocode();
  }, [lat, lng, type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    onSubmit({
      type,
      category,
      title,
      description,
      location: address,
      lat,
      lng,
      image: mockPhoto || undefined,
      status: type === "civic" ? "Pending" : undefined,
      eventTime: category === "event" ? metaInfo : undefined,
      offerDetails: category === "offer" ? metaInfo : undefined,
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[999] flex flex-col justify-end md:justify-center md:items-center p-0 md:p-4">
      <div className="bg-white w-full md:max-w-lg rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col max-h-[85vh] md:max-h-[90vh]">
        
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between shrink-0">
          <div>
            <h2 className="font-black text-slate-900 text-lg">Drop Map Pin Anchor</h2>
            <p className="text-xs text-slate-400">Localized Positioning Node Editor</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-slate-100 text-slate-500"><X className="w-4 h-4" /></button>
        </div>

        <form id="modalForm" onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto flex-1 pb-24 md:pb-6">
          
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl shrink-0">
            <button type="button" onClick={() => setType("civic")} className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-black uppercase transition-all ${type === "civic" ? "bg-white text-rose-600 shadow-xs" : "text-slate-500"}`}>
              <Landmark className="w-3.5 h-3.5" /> Civic Fix
            </button>
            <button type="button" onClick={() => setType("event")} className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-black uppercase transition-all ${type === "event" ? "bg-white text-[#1b8751] shadow-xs" : "text-slate-500"}`}>
              <Sparkles className="w-3.5 h-3.5" /> Discovery & Event
            </button>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs">
            <span className="font-bold text-slate-400 block uppercase tracking-wider mb-1">📍 Pin Vector Anchor Location</span>
            {loadingGeo ? <div className="flex items-center gap-1 text-slate-500"><Loader2 className="w-3 animate-spin" /> Fetching street limits...</div> : <div className="font-bold text-slate-800">{address}</div>}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-slate-500 uppercase tracking-wider block">Evidence Proof Photo</label>
            {mockPhoto ? (
              <div className="relative rounded-xl overflow-hidden h-32 border"><img src={mockPhoto} className="w-full h-full object-cover" alt="" /></div>
            ) : (
              <button type="button" onClick={() => setMockPhoto("https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&q=60")} className="w-full py-4 border-2 border-dashed border-slate-200 rounded-xl text-xs font-bold text-slate-400 bg-slate-50 flex flex-col items-center justify-center gap-1">
                <Camera className="w-5 h-5 text-slate-300" /> Click to capture photo verification proof
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black text-slate-500 uppercase tracking-wider block">Category Tag</label>
            <div className="grid grid-cols-2 gap-1.5">
              {Object.entries(CATEGORY_META)
                .filter(([_, meta]) => meta.layer === type)
                .map(([key, meta]) => (
                  <button type="button" key={key} onClick={() => setCategory(key as IssueCategory)} className={`p-2 rounded-lg text-xs font-bold border text-left flex items-center gap-1.5 transition-all ${category === key ? "border-[#1b8751] bg-[#1b8751]/5 text-[#1b8751]" : "border-slate-100 text-slate-600"}`}>
                    <meta.icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{meta.label}</span>
                  </button>
                ))}
            </div>
          </div>

          <div className="space-y-3">
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder={type === "civic" ? "What's the issue? (e.g., Pothole leak)" : "What's opening or happening? (e.g., New cafe)"} className="w-full px-4 py-2.5 text-sm font-medium border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#1b8751]" />
            <textarea required rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide full context, specific timing, or descriptions..." className="w-full px-4 py-2.5 text-sm font-medium border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#1b8751] resize-none" />
            
            {category === "event" && <input type="text" required value={metaInfo} onChange={(e) => setMetaInfo(e.target.value)} placeholder="Event Date & Time (e.g. Wednesday 8:30 PM)" className="w-full px-4 py-2.5 text-sm font-medium border border-indigo-200 bg-indigo-50/30 rounded-xl focus:outline-hidden" />}
            {category === "offer" && <input type="text" required value={metaInfo} onChange={(e) => setMetaInfo(e.target.value)} placeholder="Offer Details (e.g. 20% Off Vouchers)" className="w-full px-4 py-2.5 text-sm font-medium border border-violet-200 bg-violet-50/30 rounded-xl focus:outline-hidden" />}
          </div>
        </form>

        <div className="p-4 border-t border-slate-100 bg-white md:rounded-b-3xl pb-safe shrink-0 z-10">
          <button type="submit" form="modalForm" className="w-full py-3.5 rounded-xl bg-[#1b8751] hover:bg-[#15693e] text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-[#1b8751]/20 transition-all">
            Publish Live Grid Anchor
          </button>
        </div>
      </div>
    </div>
  );
}