"use client";

import React, { useState, useEffect } from "react";
import { IssueCategory, CivicIssue } from "../types";
import { CATEGORY_META } from "@/lib/constant";
import { X, Camera, Image as ImageIcon, MapPin, Loader2 } from "lucide-react";

interface ReportModalProps {
  onClose: () => void;
  onSubmit: (issue: Omit<CivicIssue, "id" | "upvotes" | "status" | "timestamp">) => void;
  draftLocation: { lat: number; lng: number } | null;
}

export default function ReportModal({ onClose, onSubmit, draftLocation }: ReportModalProps) {
  const [category, setCategory] = useState<IssueCategory>("potholes");
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [mockPhoto, setMockPhoto] = useState<string>("");
  
  const [address, setAddress] = useState<string>("Detecting location...");
  const [isFetchingAddress, setIsFetchingAddress] = useState<boolean>(true);
  
  const reportLat = draftLocation?.lat || 19.060;
  const reportLng = draftLocation?.lng || 72.827;

  useEffect(() => {
    const fetchAddress = async () => {
      setIsFetchingAddress(true);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${reportLat}&lon=${reportLng}&zoom=18&addressdetails=1`
        );
        const data = await response.json();
        if (data && data.display_name) {
          const shortAddress = data.display_name.split(",").slice(0, 3).join(", ");
          setAddress(shortAddress);
        } else {
          setAddress("Bandra West Area");
        }
      } catch (error) {
        setAddress("Location tracked via GPS");
      } finally {
        setIsFetchingAddress(false);
      }
    };
    fetchAddress();
  }, [reportLat, reportLng]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    onSubmit({
      category,
      title,
      description,
      location: address,
      lat: reportLat,
      lng: reportLng,
      image: mockPhoto || undefined
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex flex-col justify-end md:justify-center md:items-center p-0 md:p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full md:max-w-lg rounded-t-3xl md:rounded-3xl shadow-2xl flex flex-col h-[85vh] md:h-auto md:max-h-[85vh] animate-in slide-in-from-bottom duration-300">
        
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col shrink-0">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-4 md:hidden"></div>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900 text-lg">Pin a Civic Issue</h2>
              <p className="text-xs text-slate-500">Submitting to Ward H-West Admin</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form id="reportForm" onSubmit={handleFormSubmit} className="p-6 space-y-6 overflow-y-auto flex-1 pb-20 md:pb-6">
          
          <div className="bg-slate-50 p-3 rounded-xl flex flex-col gap-1 border border-slate-100">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-[#1b8751]" /> Geotagged Location
            </div>
            <div className="pl-6 flex items-center text-sm font-semibold text-slate-900">
              {isFetchingAddress ? (
                <span className="flex items-center gap-2 text-slate-500"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Resolving address...</span>
              ) : <span>{address}</span>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">1. Attach Photo Evidence</label>
            {mockPhoto ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200 h-44 group bg-slate-100">
                <img src={mockPhoto} alt="Upload Preview" className="w-full h-full object-cover" />
                <button type="button" onClick={() => setMockPhoto("")} className="absolute top-2 right-2 bg-slate-900/80 text-white p-1.5 rounded-lg text-xs font-bold">Remove</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setMockPhoto("https://images.unsplash.com/photo-1599740831666-4ed088aa931b?w=600&q=60")} className="border-2 border-dashed border-slate-200 hover:border-[#1b8751] rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-slate-500 bg-slate-50/50 hover:bg-slate-50/80">
                  <Camera className="w-6 h-6 text-slate-400" />
                  <span className="text-xs font-bold">Take Photo</span>
                </button>
                <button type="button" onClick={() => setMockPhoto("https://images.unsplash.com/photo-1599740831666-4ed088aa931b?w=600&q=60")} className="border-2 border-dashed border-slate-200 hover:border-[#1b8751] rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-slate-500 bg-slate-50/50 hover:bg-slate-50/80">
                  <ImageIcon className="w-6 h-6 text-slate-400" />
                  <span className="text-xs font-bold">From Gallery</span>
                </button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">2. Select Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(CATEGORY_META).map(([key, value]) => {
                const Icon = value.icon;
                const isSelected = category === key;
                return (
                  <button type="button" key={key} onClick={() => setCategory(key as IssueCategory)} className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${isSelected ? "border-[#1b8751] bg-[#1b8751]/5 text-[#1b8751]" : "border-slate-200 text-slate-600"}`}>
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{value.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">3. Summary Title</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Broken streetlamp" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b8751] focus:ring-1 focus:ring-[#1b8751]" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">4. Full Description</label>
              <textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide exact details..." className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#1b8751] focus:ring-1 focus:ring-[#1b8751] resize-none" />
            </div>
          </div>
        </form>

        <div className="p-4 border-t border-slate-100 bg-white md:rounded-b-3xl shrink-0 pb-safe">
          <button type="submit" form="reportForm" className="w-full py-3.5 rounded-xl bg-[#1b8751] hover:bg-[#15693e] text-white text-sm font-bold shadow-lg shadow-[#1b8751]/20 transition-all">
            Publish Report Anchor
          </button>
        </div>
      </div>
    </div>
  );
}