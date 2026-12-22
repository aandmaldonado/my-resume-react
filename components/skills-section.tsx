"use client"

import Image from "next/image"
import { useTranslation } from "react-i18next"
import { motion, useReducedMotion } from "framer-motion"
import { extractStackIcons, type StackIcon } from "@/lib/stack-icons"

type StackGroup = {
  title: string
  items: string[]
}

function StackMark({ icon }: { icon: StackIcon }) {
  if (icon.src) {
    return (
      <Image
        src={icon.src}
        alt=""
        width={18}
        height={18}
        className="h-[18px] w-[18px] object-contain"
      />
    )
  }

  if (!icon.path) return null

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d={icon.path} fill={icon.hex} />
    </svg>
  )
}

const EASE = [0.2, 0.8, 0.2, 1] as const

export default function SkillsSection() {
  const { t } = useTranslation()
  const groups = t("skills.groups", { returnObjects: true }) as StackGroup[]
  const reduceMotion = useReducedMotion()

  return (
    <section id="skills" className="scroll-mt-28 bg-[#030712] py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-2xl font-bold text-white xs:text-3xl sm:mb-16 sm:text-4xl">
            {t("skills.title")}
          </h2>

          <ul className="flex flex-col gap-3">
            {groups.map((group, index) => (
              <motion.li
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-shadow duration-300 hover:border-blue-400/40 hover:shadow-[0_12px_32px_-18px_rgba(56,189,248,0.55)] sm:px-6"
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduceMotion ? undefined : { x: 6 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.09,
                  ease: EASE,
                  x: { duration: 0.3, ease: EASE },
                }}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <h3 className="shrink-0 text-sm font-semibold text-white sm:w-[168px]">
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    {group.items.map((item, itemIndex) => {
                      const icon = extractStackIcons([item])[0]
                      return (
                        <motion.li
                          key={item}
                          className="group inline-flex items-center gap-2 text-sm text-slate-200"
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.15 + index * 0.09 + itemIndex * 0.045,
                            ease: EASE,
                          }}
                        >
                          {icon && (
                            <span className="inline-flex transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.15] group-hover:-rotate-[4deg]">
                              <StackMark icon={icon} />
                            </span>
                          )}
                          {item}
                        </motion.li>
                      )
                    })}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
