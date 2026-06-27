// types/index.ts

export type IssueCategory = "water" | "potholes" | "streetlight" | "safety" | "garbage";

export interface CivicIssue {
  id: string;
  category: IssueCategory;
  title: string;
  description: string;
  location: string;
  lat: number;
  lng: number;
  status: "Pending" | "In Progress" | "Resolved";
  upvotes: number;
  timestamp: string;
  image?: string;
}