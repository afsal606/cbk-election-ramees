"use client"

import { motion } from "framer-motion"
import { BadgeCheck, Headphones, Scale, Activity, Plane, PartyPopper } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { useLanguage } from "@/components/language-provider"

const ICONS = [BadgeCheck, Headphones, Scale, Activity, Plane, PartyPopper]

export function WhyVote() {
  const { t } = useLanguage()

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow={t.nav.vote} title={t.why.title} subtitle={t.why.subtitle} />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {t.why.stats.map((s, i) => {
            const Icon = ICONS[i] ?? BadgeCheck
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="glass flex flex-col items-center gap-3 rounded-2xl p-6 text-center shadow-md shadow-primary/5 transition-transform hover:-translate-y-1"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="size-6" />
                </span>
                <span key={s.value + i} className="text-3xl font-black text-gradient-brand md:text-4xl">{s.value}</span>
                <span className="text-sm font-semibold text-muted-foreground">{s.label}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
