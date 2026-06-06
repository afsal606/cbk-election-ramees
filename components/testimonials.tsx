"use client"

import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { useLanguage } from "@/components/language-provider"

export function Testimonials() {
  const { t } = useLanguage()

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading title={t.testimonials.title} />

        <div className="grid gap-5 sm:grid-cols-2">
          {t.testimonials.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: (i % 2) * 0.1 }}
              className="glass relative rounded-2xl p-6 shadow-md shadow-primary/5"
            >
              <Quote className="mb-3 size-7 text-primary/30" />
              <p className="text-pretty text-base leading-relaxed text-foreground">{item.quote}</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full gradient-brand text-base font-bold text-primary-foreground">
                  {item.name.charAt(0)}
                </span>
                <div>
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-primary text-primary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
