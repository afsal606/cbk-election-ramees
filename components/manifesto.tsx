"use client"

import { motion } from "framer-motion"
import {
  Scale,
  PiggyBank,
  TrendingUp,
  ShieldAlert,
  Car,
  HandCoins,
  Gift,
  Plane,
  CalendarHeart,
  LifeBuoy,
  Cake,
  Gamepad2,
  Briefcase,
  Store,
  GraduationCap,
} from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { useLanguage } from "@/components/language-provider"

const ICONS = [
  Scale,
  PiggyBank,
  TrendingUp,
  ShieldAlert,
  Car,
  HandCoins,
  Gift,
  Plane,
  CalendarHeart,
  LifeBuoy,
  Cake,
  Gamepad2,
  Briefcase,
  Store,
  GraduationCap,
]

export function Manifesto() {
  const { t } = useLanguage()

  return (
    <section id="manifesto" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          eyebrow={t.nav.manifesto}
          title={t.manifesto.title}
          subtitle={t.manifesto.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.manifesto.promises.map((promise, i) => {
            const Icon = ICONS[i] ?? Scale
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="group glass relative overflow-hidden rounded-2xl p-6 shadow-md shadow-primary/5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-xl gradient-brand text-primary-foreground shadow-md transition-transform group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-3xl font-black text-primary/15 transition-colors group-hover:text-primary/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-pretty text-base font-medium leading-relaxed text-foreground">
                  {promise}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
