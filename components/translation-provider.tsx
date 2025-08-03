"use client"

import type React from "react"
import type { Language, TranslationKey } from "@/utils/translations"

import { createContext, useContext, useEffect, useState } from "react"
import { translations } from "@/utils/translations"

type TranslationProviderProps = {
  children: React.ReactNode
}

type TranslationProviderState = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const initialState: TranslationProviderState = {
  language: "en",
  setLanguage: () => null,
  t: (key: TranslationKey) => key,
}

const TranslationProviderContext = createContext<TranslationProviderState>(initialState)

export function TranslationProvider({ children }: TranslationProviderProps) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    // Load language from localStorage - check both user and guest preferences
    const savedUserPreferences = localStorage.getItem("userPreferences")
    const savedGuestPreferences = localStorage.getItem("guestPreferences")

    if (savedUserPreferences) {
      const preferences = JSON.parse(savedUserPreferences)
      if (preferences.language) {
        setLanguage(preferences.language as Language)
      }
    } else if (savedGuestPreferences) {
      const preferences = JSON.parse(savedGuestPreferences)
      if (preferences.language) {
        setLanguage(preferences.language as Language)
      }
    }
  }, [])

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key
  }

  const value = {
    language,
    setLanguage,
    t,
  }

  return <TranslationProviderContext.Provider value={value}>{children}</TranslationProviderContext.Provider>
}

export const useTranslation = () => {
  const context = useContext(TranslationProviderContext)

  if (context === undefined) throw new Error("useTranslation must be used within a TranslationProvider")

  return context
}
