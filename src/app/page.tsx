"use client";
import { useState } from "react";
import Navbar from "@/components/ui/Navbar";
import LandingPage from "@/components/LandingPage";
import KalkulatorPage from "@/components/calculators/KalkulatorPage";
import KamusPage from "@/components/KamusPage";
import { useAppStore, KalkulatorTab } from "@/store/useAppStore";

export type ViewType = "landing" | "kalkulator" | "kamus";

export default function Home() {
  const [view, setView] = useState<ViewType>("landing");
  const setActiveTab = useAppStore((s) => s.setActiveTab);

  const handleEnter = (tab: KalkulatorTab) => {
    setActiveTab(tab);
    setView("kalkulator");
  };

  return (
    <>
      <Navbar
        view={view}
        onGoLanding={() => setView("landing")}
        onGoKamus={() => setView("kamus")}
        onGoKalkulator={() => setView("kalkulator")}
      />
      {view === "landing" && (
        <LandingPage
          onEnter={handleEnter}
          onGoKamus={() => setView("kamus")}
        />
      )}
      {view === "kalkulator" && (
        <KalkulatorPage onGoKamus={() => setView("kamus")} />
      )}
      {view === "kamus" && (
        <KamusPage onBack={() => setView("landing")} />
      )}
    </>
  );
}
