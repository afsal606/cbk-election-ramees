"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { CalendarClock } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { useLanguage } from "@/components/language-provider"

// Election day target: 30 days from first load reference -> fixed future date
const ELECTION_DATE = new Date("2026-07-15T09:00:00")

function getTimeLeft() {
  const diff = ELECTION_DATE.getTime() - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const { t } = useLanguage()
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft>>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setTime(getTimeLeft())
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = time
    ? [
        { value: time.days, label: t.countdown.days },
        { value: time.hours, label: t.countdown.hours },
        { value: time.minutes, label: t.countdown.minutes },
        { value: time.seconds, label: t.countdown.seconds },
      ]
    : []

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <SectionHeading
          eyebrow={
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-3.5" />
              {t.countdown.title}
            </span>
          }
          title={t.countdown.title}
          subtitle={t.countdown.subtitle}
        />

        {!mounted ? null : time ? (
          <div className="grid grid-cols-4 gap-3 md:gap-5">
            {units.map((u, i) => (
              <motion.div
                key={u.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass flex flex-col items-center rounded-2xl px-2 py-5 shadow-md shadow-primary/10 md:py-7"
              >
                <span className="text-3xl font-black tabular-nums text-gradient-brand md:text-5xl">
                  {String(u.value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground md:text-sm">
                  {u.label}
                </span>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass rounded-2xl py-8 text-center text-xl font-bold text-primary">
            {t.countdown.live}
          </div>
        )}
      </div>
    </section>
  )
}
