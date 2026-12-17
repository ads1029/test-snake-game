"use client";

import { useState, useEffect } from "react";
import { en } from "./en";
import { zh } from "./zh";

export type Language = "en" | "zh";
export type Translations = typeof en;

export const translations = {
  en,
  zh,
};

// Create a global state for language
let globalLang: Language = "en";
let globalTranslations: Translations = translations.en;
let listeners: (() => void)[] = [];
let isInitialized = false;

// Function to notify all listeners
function notifyListeners() {
  console.log("Notifying all listeners, count:", listeners.length);
  listeners.forEach((listener) => listener());
}

// Function to set language globally
export function setGlobalLang(lang: Language) {
  console.log("setGlobalLang called with:", lang);
  globalLang = lang;
  globalTranslations = translations[lang];

  try {
    localStorage.setItem("language", lang);
    console.log("Language saved to localStorage:", lang);
  } catch (error) {
    console.error("Error setting localStorage:", error);
  }

  notifyListeners();
}

// Debug function to force refresh all components
export function forceRefresh() {
  console.log("Force refreshing all components");
  notifyListeners();
}

// Initialize global language from localStorage or browser settings
function initializeLanguage() {
  if (isInitialized || typeof window === "undefined") return;

  try {
    const savedLang = localStorage.getItem("language") as Language;
    const browserLang = navigator.language.startsWith("zh") ? "zh" : "en";
    const initialLang =
      savedLang && (savedLang === "en" || savedLang === "zh")
        ? savedLang
        : browserLang;

    console.log("Initial language detection:", {
      savedLang,
      browserLang,
      initialLang,
    });

    globalLang = initialLang;
    globalTranslations = translations[initialLang];
    isInitialized = true;
  } catch (error) {
    console.error("Error accessing localStorage:", error);
  }
}

// Hook to use translations
export function useTranslations() {
  const [, setRender] = useState({});

  useEffect(() => {
    // Initialize language on first render
    initializeLanguage();

    // Add listener to re-render when language changes
    const listener = () => {
      console.log("Listener called, forcing re-render");
      setRender({});
    };
    listeners.push(listener);

    return () => {
      // Remove listener on unmount
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  return {
    lang: globalLang,
    t: globalTranslations,
    setLang: setGlobalLang,
    forceRefresh,
  };
}
