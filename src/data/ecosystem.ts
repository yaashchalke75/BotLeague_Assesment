import type { EcosystemForm, SponsorItem, SocialLink } from "../types";
import { FaYoutube, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import {
  GiRobotGolem,
  GiIndianPalace,
  GiGears,
  GiFactory,
  GiTempleGate,
  GiRobotAntennas,
} from "react-icons/gi";

export const ecosystemForms: EcosystemForm[] = [
  { id: "judge", title: "BECOME IN JUDGE" },
  { id: "volunteer", title: "VOLUNTEER" },
  { id: "community-member", title: "COMMUNITY MEMBER" },
];

export const sponsors: SponsorItem[] = [
  { id: "nit-delhi", name: "NIT DELHI", icon: GiRobotGolem, image: "/images/sponsors/nit-delhi.png" },
  { id: "indian-bit", name: "INDIAN BIT", icon: GiIndianPalace, image: "/images/sponsors/indian-bit.png" },
  { id: "nit-silchar", name: "NIT SILCHAR", icon: GiGears, image: "/images/sponsors/nit-silchar.png" },
  { id: "robo-company-1", name: "DELHIVERY ROBOTICS", icon: GiFactory, image: "/images/sponsors/robo-company-1.png" },
  { id: "iit-bombay", name: "IIT BOMBAY", icon: GiTempleGate, image: "/images/sponsors/iit-bombay.png" },
  { id: "robo-company-2", name: "GENERAL ROBOTICS", icon: GiRobotAntennas, image: "/images/sponsors/robo-company-2.png" },
];

export const socialLinks: SocialLink[] = [
  { id: "youtube", icon: FaYoutube, href: "#", label: "YouTube" },
  { id: "instagram", icon: FaInstagram, href: "#", label: "Instagram" },
  { id: "facebook", icon: FaFacebookF, href: "#", label: "Facebook" },
  { id: "twitter", icon: FaTwitter, href: "#", label: "Twitter" },
];
