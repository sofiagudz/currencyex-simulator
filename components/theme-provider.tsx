"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Theme = "light" | "dark"

type ThemeProviderProps = {
  children: React.ReactNode
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>("light")

  useEffect(() => {
    // Load theme from localStorage - check both user and guest preferences
    const savedUserPreferences = localStorage.getItem("userPreferences")
    const savedGuestPreferences = localStorage.getItem("guestPreferences")

    if (savedUserPreferences) {
      const preferences = JSON.parse(savedUserPreferences)
      if (preferences.darkMode) {
        setTheme("dark")
      }
    } else if (savedGuestPreferences) {
      const preferences = JSON.parse(savedGuestPreferences)
      if (preferences.darkMode) {
        setTheme("dark")
      }
    }
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme,
  }

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
