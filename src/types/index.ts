import type { IconType } from "react-icons";

export interface NavLink {
  label: string;
  href: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date?: string;
  location?: string;
  category?: string;
  status?: "live" | "upcoming" | "past";
}

export interface JourneyStep {
  id: string;
  step: number;
  title: string;
  icon: IconType;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
  image?: string;
  accent: "gold" | "blue" | "red" | "teal";
  featured?: boolean;
}

export interface DisciplineItem {
  id: string;
  title: string;
  image: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description?: string;
  icon: IconType;
}

export interface LeaderboardEntry {
  rank: string;
  name: string;
  score: string;
}

export interface EcosystemForm {
  id: string;
  title: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  icon: IconType;
  image?: string;
}

export interface SocialLink {
  id: string;
  icon: IconType;
  href: string;
  label: string;
}
