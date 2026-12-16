"use client"

import { useTranslation } from "react-i18next"
import { School } from "lucide-react"
import GlassCard from "./ui/glass-card"
import { motion } from "framer-motion"

type Education = {
  institution: string
  degree: string
  period: string
  location: string
  logo: string
  group?: string
}

function EducationCard({ edu }: { edu: Education }) {
  const period = edu.period.replace(/\s+-\s+/g, " – ")

  return (
    <GlassCard>
      <div className="flex items-start gap-4">
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-blue-500/30 bg-black/50 sm:h-16 sm:w-16">
          <img
            src={edu.logo}
            alt={`Logotipo de ${edu.institution}`}
            width={64}
            height={64}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="min-w-0">
            <h4 className="text-lg font-semibold text-white sm:text-xl">
              {edu.degree}
            </h4>
            <p className="flex items-center gap-2 font-medium text-blue-400">
              <School className="h-4 w-4 shrink-0" />
              <span className="min-w-0">{edu.institution}</span>
            </p>
            <p className="mt-1 text-sm text-gray-300">
              {period} · {edu.location}
            </p>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

function EducationColumn({ title, items }: { title: string; items: Education[] }) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <h3 className="shrink-0 text-sm font-semibold tracking-wide text-blue-300">
          {title}
        </h3>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </div>
      <div className="space-y-6">
        {items.map((edu) => (
          <EducationCard key={edu.degree} edu={edu} />
        ))}
      </div>
    </div>
  )
}

export default function EducationSection() {
  const { t } = useTranslation()
  const educations = t("education.educations", { returnObjects: true }) as Education[]
  const studies = educations.filter((edu) => edu.group === "studies")
  const specializations = educations.filter((edu) => edu.group === "specialization")

  return (
    <section id="education" className="py-12 sm:py-16 bg-dark-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
            {t("education.title")}
          </h2>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-8">
            <EducationColumn title={t("education.studies")} items={studies} />
            <EducationColumn title={t("education.specialization")} items={specializations} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
