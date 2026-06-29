export type CivicCategory = "water" | "potholes" | "streetlight" | "safety" | "garbage";
export type EventCategory = "restaurant" | "event" | "offer";
export type IssueCategory = CivicCategory | EventCategory;

export interface CivicIssue {
  id: string;
  type: "civic" | "event"; 
  category: IssueCategory;
  title: string;
  description: string;
  location: string;
  lat: number;
  lng: number;
  status?: "Pending" | "In Review" | "In Progress" | "Resolved" | "Closed"; // Expanded statuses
  eventTime?: string; 
  offerDetails?: string;
  price?: string;           // NEW: For events/offers
  interestedCount?: number; // NEW: For event social proof
  upvotes: number;
  timestamp: string;
  image?: string;
}