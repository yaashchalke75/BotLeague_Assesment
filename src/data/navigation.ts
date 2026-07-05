import type { NavLink } from "../types";

export const navLinks: NavLink[] = [
  { label: "Events", href: "#events" },
  { label: "Programs", href: "#categories" },
  { label: "Community", href: "#ecosystem" },
  { label: "Ranks", href: "#why-register" },
];

// Reference design shows two columns of footer links, distinct from the main nav.
export const footerLinksColumnOne: NavLink[] = [
  { label: "The Arena", href: "#top" },
  { label: "Episodes", href: "#events" },
  { label: "National Rankings", href: "#why-register" },
  { label: "Programs", href: "#categories" },
  { label: "Rulebooks", href: "#" },
];

export const footerLinksColumnTwo: NavLink[] = [
  { label: "Join the Team", href: "#ecosystem" },
  { label: "Sponsorships", href: "#sponsors" },
  { label: "Help Center", href: "#" },
  { label: "Contact Us", href: "#" },
  { label: "Legal", href: "#" },
];
