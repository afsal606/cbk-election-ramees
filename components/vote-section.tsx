"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Vote, PartyPopper } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const COLORS = [
  "oklch(0.58 0.14 165)",
  "oklch(0.55 0.13 230)",
  "oklch(0.65 0.12 195)",
  "oklch(0.7 0.13 145)",
  "oklch(0.8 0.14 90)",
]

function Confetti() {
  const pieces = Array.from({ length: 80 })
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100
        const delay = Math.random() * 0.4
        const duration = 1.8 + Math.random() * 1.4
        const size = 6 + Math.random() * 8
        const color = COLORS[i % COLORS.length]
        const rotate = Math.random() * 360
        return (
          <motion.span
            key={i}
            initial={{ y: -40, x: 0, opacity: 1, rotate }}
            animate={{ y: "110vh", x: (Math.random() - 0.5) * 200, rotate: rotate + 360, opacity: 0 }}
            transition={{ duration, delay, ease: "easeIn" }}
            style={{
              position: "absolute",
              top: 0,
              left: `${left}%`,
              width: size,
              height: size * 0.5,
              backgroundColor: color,
              borderRadius: 2,
            }}
          />
        )
      })}
    </div>
  )
}

export function VoteSection() {
  const { t } = useLanguage()
  const [voted, setVoted] = useState(false)

  const handleVote = () => {
    setVoted(true)
    setTimeout(() => setVoted(false), 6000)
  }

  return (
    <section id="vote" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-2xl shadow-primary/20 md:px-16 md:py-20"
        >
          <div className="absolute inset-0 hero-aurora opacity-50" />
          {voted && <Confetti />}

          <div className="relative">
            <span className="mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl gradient-brand text-primary-foreground shadow-lg">
              <Vote className="size-8" />
            </span>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {t.voteSection.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {t.voteSection.body}
            </p>

            <button
              onClick={handleVote}
              disabled={voted}
              className="gradient-brand mt-8 inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-lg font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-transform hover:scale-105 disabled:opacity-80"
            >
              <Vote className="size-5" />
              {t.voteSection.button}
            </button>

            <AnimatePresence>
              {voted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-2xl bg-card/80 px-5 py-4 shadow-lg backdrop-blur"
                >
                  <PartyPopper className="size-6 shrink-0 text-primary" />
                  <p className="text-pretty text-base font-bold text-foreground">{t.voteSection.thanks}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
