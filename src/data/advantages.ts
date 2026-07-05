import { FaMedal, FaGavel, FaBriefcase, FaBolt } from "react-icons/fa";
import type { AdvantageItem, LeaderboardEntry } from "../types";

export const advantages: AdvantageItem[] = [
  {
    id: "national-recognition",
    title: "NATIONAL RECOGNITION",
    description: "Benchmark your skills on India's official robotics leaderboard.",
    icon: FaMedal,
  },
  {
    id: "fair-judging",
    title: "FAIR JUDGING",
    description: "Compete with confidence under standardized, expert-led evaluation.",
    icon: FaGavel,
  },
  {
    id: "career-ops",
    title: "CAREER OPS",
    description: "Bridge the gap between arena victories and top-tier tech placements.",
    icon: FaBriefcase,
  },
  {
    id: "high-energy-eco",
    title: "HIGH - ENERGY ECO",
    description: "Join a nationwide community of elite innovators and robotics athletes.",
    icon: FaBolt,
  },
];

export const leaderboard: LeaderboardEntry[] = [
  { rank: "01", name: "Player Name", score: "508754" },
  { rank: "02", name: "Player Name", score: "22050" },
  { rank: "03", name: "Player Name", score: "20030" },
  { rank: "04", name: "Player Name", score: "19520" },
  { rank: "05", name: "Player Name", score: "15060" },
  { rank: "06", name: "Player Name", score: "13855" },
  { rank: "07", name: "Player Name", score: "10554" },
  { rank: "08", name: "Player Name", score: "9057" },
];
