"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: ReactNode
  title: string
  subtitle?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          {eyebrow}
        </span>
      )}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-pretty text-base text-muted-foreground md:text-lg">{subtitle}</p>}
    </motion.div>
  )
}
