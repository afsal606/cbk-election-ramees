"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Vote, ScrollText, CheckCircle2 } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Hero() {
  const { lang, t } = useLanguage()

  return (
    <section id="home" className="relative overflow-hidden hero-aurora pb-16 pt-28 md:pb-24 md:pt-36">
      {/* floating decorative blobs handled by aurora bg */}
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <span className="size-2 animate-pulse rounded-full bg-primary" />
            {t.hero.badge}
          </span>

          <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl">
            <span key={lang} className="text-gradient-brand">{t.hero.title}</span>
          </h1>

          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:items-start md:justify-start">
            <a
              href="#vote"
              className="gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 sm:w-auto"
            >
              <Vote className="size-5" />
              {t.hero.voteNow}
            </a>
            <a
              href="#manifesto"
              className="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-foreground shadow-sm transition-transform hover:scale-105 sm:w-auto"
            >
              <ScrollText className="size-5 text-secondary" />
              {t.hero.readManifesto}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] gradient-brand opacity-20 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-3 shadow-2xl shadow-primary/20">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/ramees.jpeg"
                alt="Ramees, candidate for CBK Friends group administrator"
                fill
                priority
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
                <p className="text-2xl font-bold text-white">{t.about.name}</p>
                <p className="flex items-center gap-1.5 text-sm text-white/90">
                  <CheckCircle2 className="size-4" />
                  {t.hero.candidateRole}
                </p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
            className="glass absolute -left-4 top-10 hidden items-center gap-2 rounded-2xl px-4 py-2 shadow-lg sm:flex"
          >
            <Vote className="size-5 text-primary" />
            <span className="text-sm font-bold text-foreground">#1</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
