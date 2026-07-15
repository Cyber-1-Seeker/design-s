import type { Metadata } from "next";
import { AtlasMap } from "@/components/map/AtlasMap";

export const metadata: Metadata = {
  title: "Atlas · карта",
  description:
    "Единая карта Atlas: SkillQuest, Productivity, Dual-Day и Dashboard без вкладок.",
};

export default function AppMapPage() {
  return <AtlasMap />;
}
