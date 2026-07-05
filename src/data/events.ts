import type { EventItem } from "../types";

export const liveEvent: EventItem = {
  id: "live-bengaluru",
  title: "Bengaluru Regionals",
  description: "Lorem Ipsum",
  status: "live",
};

export const upcomingEvents: EventItem[] = [
  {
    id: "upcoming-mumbai",
    title: "Event in Mumbai",
    description: "Lorem Ipsum",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
    status: "upcoming",
  },
  {
    id: "upcoming-delhi",
    title: "Event in Delhi",
    description: "Lorem Ipsum",
    date: "11/11/25",
    location: "BKC",
    category: "Lorem",
    status: "upcoming",
  },
];

export const pastResults: EventItem[] = [
  {
    id: "past-1",
    title: "Bengaluru Regionals",
    description: "Lorem Ipsum",
    status: "past",
  },
  {
    id: "past-2",
    title: "Bengaluru Regionals",
    description: "Lorem Ipsum",
    status: "past",
  },
  {
    id: "past-3",
    title: "Bengaluru Regionals",
    description: "Lorem Ipsum",
    status: "past",
  },
];
