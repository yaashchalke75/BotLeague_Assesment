import { PiInfinityBold, PiLightbulbFilamentFill } from "react-icons/pi";
import { HiUserGroup } from "react-icons/hi2";
import { FaBitcoin } from "react-icons/fa";
import type { CategoryItem } from "../types";

export const categories: CategoryItem[] = [
  {
    id: "mini-makers",
    title: "MINI MAKERS",
    description: "Where Creativity Meets Logic.",
    icon: PiInfinityBold,
    image: "/images/categories/mini-makers.png",
    accent: "gold",
    featured: true,
  },
  {
    id: "junior-innovators",
    title: "JUNIOR INNOVATORS",
    description: "Engineering & Strategy Fundamentals.",
    icon: PiLightbulbFilamentFill,
    image: "/images/categories/junior-innovators.png",
    accent: "gold",
  },
  {
    id: "young-engineers",
    title: "YOUNG ENGINEERS",
    description: "Advanced Wireless & Autonomous Control.",
    icon: HiUserGroup,
    image: "/images/categories/young-engineers.png",
    accent: "gold",
  },
  {
    id: "robo-minds",
    title: "ROBO MINDS",
    description: "Elite Professional Sports & Robotics.",
    icon: FaBitcoin,
    image: "/images/categories/robo-minds.png",
    accent: "gold",
  },
];
