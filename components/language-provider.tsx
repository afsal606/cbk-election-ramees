"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { translations, type Lang } from "@/lib/translations"

type LanguageContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  t: (typeof translations)[Lang]
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")
  const toggleLang = () => setLang((prev) => (prev === "en" ? "ml" : "en"))
  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}
