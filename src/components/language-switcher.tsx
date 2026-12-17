"use client";

import { useTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Language } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, setLang, forceRefresh } = useTranslations();

  console.log("LanguageSwitcher rendering, current lang:", lang);

  const toggleLanguage = () => {
    const newLang: Language = lang === "en" ? "zh" : "en";
    console.log("Switching language from", lang, "to", newLang);
    setLang(newLang);
    // Force a refresh after a short delay to ensure state is updated
    setTimeout(() => {
      forceRefresh();
    }, 100);
  };

  const debugLanguage = () => {
    console.log("Current language state:", {
      lang,
      localStorage:
        typeof window !== "undefined" ? localStorage.getItem("language") : null,
    });
    alert(`Current language: ${lang}`);
  };

  const forceRefreshUI = () => {
    forceRefresh();
    alert("UI refreshed");
  };

  return (
    <div className="fixed top-4 right-4 z-10 flex flex-col gap-2">
      <Button
        onClick={toggleLanguage}
        variant="outline"
        size="sm"
        className="bg-white"
      >
        {lang === "en" ? "中文" : "English"}
      </Button>
      <Button
        onClick={debugLanguage}
        variant="outline"
        size="sm"
        className="bg-white"
      >
        Debug
      </Button>
      <Button
        onClick={forceRefreshUI}
        variant="outline"
        size="sm"
        className="bg-white"
      >
        Refresh UI
      </Button>
    </div>
  );
}
