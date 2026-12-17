"use client";

import { GameBoard } from "@/components/game-board";
import { useTranslations } from "@/lib/i18n";
import { useEffect, useState } from "react";

export default function Home() {
  const { t, lang } = useTranslations();

  // Force re-render when language changes
  const [, forceRender] = useState({});
  useEffect(() => {
    forceRender({});
  }, [lang]);

  console.log("Home page rendering, current lang:", lang);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <h1 className="text-4xl font-bold mb-8">{t.gameTitle}</h1>
      <GameBoard />
    </main>
  );
}
