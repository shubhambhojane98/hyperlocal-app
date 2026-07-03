"use client";

import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CivicIssue } from "@/types/index";
import { CATEGORY_META } from "@/lib/constant";
import ReactDOMServer from "react-dom/server";

interface MapViewProps {
  issues: CivicIssue[];
  onMapClickAdd: (location: { lat: number; lng: number }) => void;
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({ click(e) { onMapClick(e.latlng.lat, e.latlng.lng); } });
  return null;
}

const createCustomIcon = (category: string) => {
  const Meta = CATEGORY_META[category as keyof typeof CATEGORY_META];
  const iconHtml = ReactDOMServer.renderToString(<Meta.icon className="w-3.5 h-3.5 text-white" />);
  return L.divIcon({
    html: `<div class="relative flex items-center justify-center w-7 h-7 rounded-full ${Meta.bg} shadow-md border-2 border-white cursor-pointer">${iconHtml}</div>`,
    className: "custom-pin",
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
};

const createClusterIcon = (cluster: any) => {
  return L.divIcon({
    html: `<div class="bg-[#1b8751] text-white font-black w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-xl text-xs">${cluster.getChildCount()}</div>`,
    className: "custom-cluster",
    iconSize: L.point(40, 40),
  });
};

export default function MapView({ issues, onMapClickAdd }: MapViewProps) {
  const [filterMode, setFilterMode] = useState<"all" | "civic" | "event">("all");
  const filtered = issues.filter(i => filterMode === "all" || i.type === filterMode);

  return (
    <div className="flex-1 relative w-full h-full md:rounded-2xl overflow-hidden border border-slate-200 z-0">
      
      <div className="absolute top-3 left-3 right-3 z-[400] flex gap-1.5 max-w-sm bg-white/90 backdrop-blur-md p-1 rounded-xl shadow-lg border border-slate-100">
        {(["all", "civic", "event"] as const).map((mode) => (
          <button key={mode} onClick={() => setFilterMode(mode)} className={`w-full py-2 rounded-lg text-[11px] font-black tracking-wider uppercase transition-all ${filterMode === mode ? "bg-[#1b8751] text-white shadow-xs" : "text-slate-600 hover:bg-slate-50"}`}>
            {mode === "civic" ? "🚨 Civic" : mode === "event" ? "✨ Events" : "🌐 All Pins"}
          </button>
        ))}
      </div>

      <MapContainer center={[19.060, 72.827]} zoom={15} zoomControl={false} className="w-full h-full z-0 cursor-crosshair">
        <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
        <MapClickHandler onMapClick={(lat, lng) => onMapClickAdd({ lat, lng })} />

        <MarkerClusterGroup chunkedLoading iconCreateFunction={createClusterIcon} maxClusterRadius={50}>
          {filtered.map((pin) => (
            <Marker key={pin.id} position={[pin.lat, pin.lng]} icon={createCustomIcon(pin.category)}>
              <Popup>
                <div className="p-1 min-w-[220px] font-sans">
                  {pin.image && <img src={pin.image} className="w-full h-24 object-cover rounded-lg mb-2" alt="" />}
                  <span className="text-[9px] uppercase font-black tracking-widest text-[#1b8751] block mb-0.5">{pin.category}</span>
                  <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1">{pin.title}</h4>
                  <p className="text-xs text-slate-600 mb-2 leading-relaxed">{pin.description}</p>
                  
                  {pin.eventTime && <div className="text-[10px] font-bold text-indigo-600 bg-indigo-50 p-1.5 rounded mb-1">📅 {pin.eventTime}</div>}
                  {pin.offerDetails && <div className="text-[10px] font-bold text-violet-600 bg-violet-50 p-1.5 rounded mb-1">🏷️ {pin.offerDetails}</div>}
                  {pin.status && <div className="text-[10px] font-bold text-amber-600 bg-amber-50 p-1.5 rounded mb-1">⚡ Status: {pin.status}</div>}

                  <div className="text-[9px] text-slate-400 bg-slate-50 p-1 rounded truncate">📍 {pin.location}</div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      {/* Floating Interaction Hint */}
      <div className="absolute bottom-6 md:bottom-4 left-1/2 -translate-x-1/2 z-[400] bg-slate-900/90 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-xl pointer-events-none backdrop-blur-sm whitespace-nowrap animate-pulse border border-slate-700">
        Tap anywhere on the map to drop a pin
      </div>
    </div>
  );
}