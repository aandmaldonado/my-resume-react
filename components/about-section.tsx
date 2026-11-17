"use client"

import { useTranslation } from "react-i18next"
import { BrainCircuit, Handshake, Layers, type LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import GlassCard from "./ui/glass-card"

const EXPERIENCE_START_YEAR = 2010

const PILLAR_ICONS: Record<string, LucideIcon> = {
  layers: Layers,
  handshake: Handshake,
  brain: BrainCircuit,
}

type AboutCard = {
  icon: string
  title: string
  description: string
  proof: string
}

export default function AboutSection() {
  const { t } = useTranslation()
  const years = new Date().getFullYear() - EXPERIENCE_START_YEAR
  const languages = t("about.languages", { returnObjects: true }) as string[]
  const cards = t("about.cards", { returnObjects: true }) as AboutCard[]

  return (
    <section id="about" className="relative -mt-11 scroll-mt-28 bg-dark-bg pb-12 pt-11 sm:pb-16">
      <div className="container mx-auto px-4 pt-4 sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <h2 className="mb-10 text-center text-2xl font-bold text-white xs:text-3xl sm:mb-14 sm:text-4xl">
            {t("about.title").split(" ").length <= 1 ? (
              t("about.title")
            ) : t("about.title").split(" ").length === 2 ? (
              <>
                {t("about.title").split(" ")[0]}{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {t("about.title").split(" ")[1]}
                </span>
              </>
            ) : (
              <>
                {t("about.title").split(" ").slice(0, -2).join(" ")}{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {t("about.title").split(" ").slice(-2).join(" ")}
                </span>
              </>
            )}
          </h2>

          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-base leading-relaxed text-gray-300 sm:text-lg">
              {t("about.intro", { years })}
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {languages.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-gray-400"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3">
            {cards.map((card) => {
              const Icon = PILLAR_ICONS[card.icon] ?? Layers
              return (
                <GlassCard key={card.title} className="h-full">
                  <Icon className="h-8 w-8 text-cyan-400" aria-hidden="true" />
                  <h3 className="mb-2 mt-4 text-left text-xl font-bold text-white">{card.title}</h3>
                  <p className="text-left text-sm leading-relaxed text-gray-300">{card.description}</p>
                  <p className="mt-4 border-t border-cyan-400/20 pt-3 text-left text-sm font-medium text-cyan-200">
                    {card.proof}
                  </p>
                </GlassCard>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
