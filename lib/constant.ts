// app/constants.ts
import { Droplet, AlertTriangle, Lightbulb, Shield, Trash2 } from "lucide-react";
import { IssueCategory } from "@/types"; // Adjust path if necessary

export const CATEGORY_META: Record<IssueCategory, { label: string; icon: any; color: string; bg: string }> = {
  water: { label: "Water", icon: Droplet, color: "text-blue-600", bg: "bg-blue-500" },
  potholes: { label: "Potholes", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-500" },
  streetlight: { label: "Streetlights", icon: Lightbulb, color: "text-yellow-600", bg: "bg-yellow-500" },
  safety: { label: "Safety", icon: Shield, color: "text-rose-600", bg: "bg-rose-500" },
  garbage: { label: "Garbage", icon: Trash2, color: "text-emerald-600", bg: "bg-emerald-500" },
};