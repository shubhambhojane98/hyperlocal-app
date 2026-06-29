import { Droplet, AlertTriangle, Lightbulb, Shield, Trash2, Utensils, Calendar, Tag } from "lucide-react";
import { IssueCategory } from "@/types/index";

export const CATEGORY_META: Record<IssueCategory, { label: string; icon: any; color: string; bg: string; layer: "civic" | "event" }> = {
  // Civic Layer
  water: { label: "Water Leakage", icon: Droplet, color: "text-blue-600", bg: "bg-blue-500", layer: "civic" },
  potholes: { label: "Potholes", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-500", layer: "civic" },
  streetlight: { label: "Streetlights", icon: Lightbulb, color: "text-yellow-600", bg: "bg-yellow-500", layer: "civic" },
  safety: { label: "Public Safety", icon: Shield, color: "text-rose-600", bg: "bg-rose-500", layer: "civic" },
  garbage: { label: "Garbage Pileup", icon: Trash2, color: "text-emerald-600", bg: "bg-emerald-500", layer: "civic" },
  
  // Event & Discovery Layer
  restaurant: { label: "Food & Cafe", icon: Utensils, color: "text-pink-600", bg: "bg-pink-500", layer: "event" },
  event: { label: "Local Events", icon: Calendar, color: "text-indigo-600", bg: "bg-indigo-500", layer: "event" },
  offer: { label: "City Offers", icon: Tag, color: "text-violet-600", bg: "bg-violet-500", layer: "event" },
};