export const COMPANIES = [
  "Coca-Cola",
  "Goldman Sachs",
  "4 Hands Brewing",
  "BlackRock",
  "Apple",
  "Caterpillar",
  "Nike"
] as const;

export type CompanyName = (typeof COMPANIES)[number];

export type FitRating = "Great" | "Good" | "Poor";

export type Technology = {
  id: string;
  name: string;
  cost: number;
  businessDescription: string;
  businessDescriptionDetailed?: string;
  technicalDescription: string;
  valueFocus: string;
};

export type GameResults = {
  selectedIds: string[];
  greatSelected: number;
  totalGreatAvailable: number;
  score: number;
  scorePercent: number;
};
