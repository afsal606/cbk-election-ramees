"use client"

import { Vote, Heart } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative overflow-hidden gradient-brand text-primary-foreground">
      <div className="absolute inset-0 hero-aurora opacity-20 mix-blend-overlay" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 text-center md:px-6">
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
          <Vote className="size-7" />
        </span>
        <p className="text-balance text-2xl font-extrabold tracking-tight md:text-3xl">
          {t.footer.slogan}
        </p>
        <div className="mx-auto mt-8 h-px w-24 bg-white/30" />
        <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-primary-foreground/80">
          {"\u00A9"} 2026 {t.footer.rights}
          <Heart className="size-4 fill-current" />
        </p>
      </div>
    </footer>
  )
}
