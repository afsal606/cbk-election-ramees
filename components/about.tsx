"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Quote, ShieldCheck, Users, HeartHandshake } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function About() {
  const { t } = useLanguage()

  const chips = [
    { icon: ShieldCheck, label: t.why.stats[0].value + " " + t.why.stats[0].label },
    { icon: Users, label: t.about.role },
    { icon: HeartHandshake, label: t.why.stats[1].value },
  ]

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-2"
        >
          <div className="glass relative mx-auto max-w-xs overflow-hidden rounded-3xl p-2 shadow-xl shadow-primary/10">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src="/images/ramees.jpeg"
                alt="Portrait of Ramees"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3"
        >
          <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
            {t.about.role}
          </span>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            {t.about.title}
          </h2>
          <div className="relative mt-5">
            <Quote className="absolute -left-1 -top-2 size-8 text-primary/20" />
            <p className="pl-8 text-pretty text-lg leading-relaxed text-muted-foreground">
              {t.about.body}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {chips.map((c, i) => (
              <span
                key={i}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground"
              >
                <c.icon className="size-4 text-primary" />
                {c.label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
