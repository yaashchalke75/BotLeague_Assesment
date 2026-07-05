import { PiWrenchFill, PiShieldCheckeredFill } from "react-icons/pi";
import { FaUserAstronaut, FaUsers } from "react-icons/fa";
import type { JourneyStep } from "../types";

export const journeySteps: JourneyStep[] = [
  {
    id: "build-team",
    step: 1,
    title: "BUILD YOUR TEAM",
    icon: PiWrenchFill,
  },
  {
    id: "compete-india",
    step: 2,
    title: "COMPETE ACROSS INDIA",
    icon: PiShieldCheckeredFill,
  },
  {
    id: "earn-ranking",
    step: 3,
    title: "EARN NATIONAL RANKING & VALUE",
    icon: FaUserAstronaut,
  },
  {
    id: "join-league",
    step: 4,
    title: "JOIN THE LEAGUE",
    icon: FaUsers,
  },
];
