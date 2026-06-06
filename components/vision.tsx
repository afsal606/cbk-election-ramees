"use client"

import { motion } from "framer-motion"
import { Eye } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function Vision() {
  const { t } = useLanguage()

  return (
    <section id="vision" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="gradient-brand relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-2xl shadow-primary/30 md:px-16 md:py-20"
        >
          <div className="absolute inset-0 hero-aurora opacity-30 mix-blend-overlay" />
          <span className="relative mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-white/20 text-primary-foreground backdrop-blur">
            <Eye className="size-8" />
          </span>
          <h2 className="relative text-balance text-3xl font-extrabold tracking-tight text-primary-foreground md:text-4xl">
            {t.vision.title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
            {t.vision.body}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
