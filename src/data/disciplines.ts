import {
  GiBoxingGlove,
  GiRaceCar,
  GiHockey,
  GiSwordman,
} from "react-icons/gi";
import { TbDrone } from "react-icons/tb";
import { MdOutlineTimeline } from "react-icons/md";
import type { DisciplineItem } from "../types";
import type { IconType } from "react-icons";

export interface DisciplineIconItem extends DisciplineItem {
  icon: IconType;
  /** True when the source photo has a white background that should be kept
   * (contain, on a white card) instead of cropped edge-to-edge (cover). */
  lightCard?: boolean;
}

export const disciplines: DisciplineIconItem[] = [
  { id: "robo-race", title: "Robo Race", image: "/images/disciplines/robo-race.jpg", icon: GiBoxingGlove },
  { id: "line-follower", title: "Line Follower", image: "/images/disciplines/line-follower.jpg", icon: MdOutlineTimeline, lightCard: true },
  { id: "rc-racing", title: "RC Racing", image: "/images/disciplines/rc-racing.jpg", icon: GiRaceCar },
  { id: "fpv-drone", title: "FPV Drone Racing & Aeromodelling", image: "/images/disciplines/fpv-drone.jpg", icon: TbDrone },
  { id: "robo-hockey", title: "Robo Hockey", image: "/images/disciplines/robo-hockey.jpg", icon: GiHockey },
  { id: "robo-war", title: "Robo War", image: "/images/disciplines/robo-war.jpg", icon: GiSwordman },
];
