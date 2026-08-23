import type { Metadata } from "next";
import { AchievementExplorer } from "../components/AchievementExplorer";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Achievements | Danyal Memon",
  description: "Explore Danyal Memon's certificates and awards through an interactive neural achievement graph."
};

export default function AchievementsPage() {
  return <main><SiteHeader /><AchievementExplorer /><SiteFooter /></main>;
}
