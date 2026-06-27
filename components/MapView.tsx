"use client";

import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CivicIssue } from "../types";
import { CATEGORY_META } from "@/lib/constant";
import ReactDOMServer from "react-dom/server";

interface MapViewProps {
  issues: CivicIssue[];
  onMapClickAdd: (location: { lat: number; lng: number }) => void;
}

// Intercepts clicks on the map
function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// Generate tailwind-styled HTML Leaflet markers
const createCustomIcon = (category: string) => {
  const Meta = CATEGORY_META[category as keyof typeof CATEGORY_META];
  const IconComponent = Meta.icon;
  const iconHtml = ReactDOMServer.renderToString(<IconComponent className="w-4 h-4 text-white" />);

  return L.divIcon({
    html: `
      <div class="relative flex items-center justify-center w-8 h-8 rounded-full ${Meta.bg} shadow-lg border-2 border-white cursor-pointer hover:scale-110 transition-transform">
        ${iconHtml}
        <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 ${Meta.bg} rotate-45"></div>
      </div>
    `,
    className: "custom-leaflet-icon",
    iconSize: [32, 32],
    iconAnchor: [16, 36],
    popupAnchor: [0, -36],
  });
};

export default function MapView({ issues, onMapClickAdd }: MapViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const filteredIssues = selectedFilter === "all" ? issues : issues.filter(i => i.category === selectedFilter);
  const mapCenter: [number, number] = [19.060, 72.827]; // Bandra West Center

  return (
    <div className="flex-1 relative w-full h-full md:rounded-2xl overflow-hidden bg-slate-100 z-0 border border-slate-200">
      
      {/* Filters */}
      <div className="absolute top-2 left-2 right-2 z-[400] flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          onClick={() => setSelectedFilter("all")}
          className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold shadow-md transition-all ${
            selectedFilter === "all" ? "bg-slate-900 text-white" : "bg-white text-slate-700"
          }`}
        >
          All ({issues.length})
        </button>
        {Object.entries(CATEGORY_META).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setSelectedFilter(key)}
            className={`shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold shadow-md transition-all ${
              selectedFilter === key ? "bg-[#1b8751] text-white" : "bg-white text-slate-700"
            }`}
          >
            <value.icon className="w-3.5 h-3.5" />
            {value.label}
          </button>
        ))}
      </div>

      {/* Map Canvas */}
      <MapContainer center={mapCenter} zoom={15} zoomControl={false} className="w-full h-full z-0 cursor-crosshair">
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        <MapClickHandler onMapClick={(lat, lng) => onMapClickAdd({ lat, lng })} />

        {filteredIssues.map((issue) => (
          <Marker key={issue.id} position={[issue.lat, issue.lng]} icon={createCustomIcon(issue.category)}>
            <Popup className="rounded-xl overflow-hidden shadow-xl border-0">
              <div className="p-1 min-w-[200px]">
                {issue.image && <img src={issue.image} alt={issue.title} className="w-full h-24 object-cover rounded-lg mb-2" />}
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500 mb-1">
                  <span>{issue.category}</span> • <span>{issue.timestamp}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1">{issue.title}</h4>
                <p className="text-xs text-slate-600 mb-2 line-clamp-2">{issue.description}</p>
                <div className="text-[10px] font-semibold text-slate-500 bg-slate-50 p-1.5 rounded truncate">
                  📍 {issue.location}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[400] bg-slate-900/90 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg pointer-events-none backdrop-blur-sm whitespace-nowrap">
        Tap anywhere on the map to pin an issue
      </div>
    </div>
  );
}