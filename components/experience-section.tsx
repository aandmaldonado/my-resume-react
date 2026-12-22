"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import Image from "next/image"
import { BrainCircuit, Landmark, RadioTower, Users, type LucideIcon } from "lucide-react"
import { extractStackIcons, type StackIcon } from "@/lib/stack-icons"
import { cn } from "@/lib/utils"

const industryIcons: Record<string, LucideIcon> = {
  Banking: Landmark,
  Banca: Landmark,
  HR: Users,
  RRHH: Users,
  AI: BrainCircuit,
  IA: BrainCircuit,
  Telecom: RadioTower,
}

type Experience = {
  company: string
  position: string
  period: string
  location: string
  logo: string
  industry: string
  achievements?: string[]
  stack?: string[]
}

function StackMark({ icon }: { icon: StackIcon }) {
  if (icon.src) {
    return (
      <Image
        src={icon.src}
        alt=""
        width={16}
        height={16}
        className="h-4 w-4 object-contain"
      />
    )
  }

  if (!icon.path) return null

  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d={icon.path} fill={icon.hex} />
    </svg>
  )
}

export default function ExperienceSection() {
  const { t } = useTranslation()
  const experiences = t("experience.experiences", { returnObjects: true }) as Experience[]
  const [selected, setSelected] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const activeIndex = Math.min(selected, Math.max(experiences.length - 1, 0))
  const active = experiences[activeIndex]
  const IndustryIcon = active ? industryIcons[active.industry] : undefined

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)")
    const update = () => setIsDesktop(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  const scrollTabIntoView = (index: number) => {
    const list = tabListRef.current
    const tab = tabRefs.current[index]
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
    list.scrollTo({ left, behavior: "smooth" })
  }

  useEffect(() => {
    scrollTabIntoView(activeIndex)
  }, [activeIndex])

  const focusTab = (index: number) => {
    setSelected(index)
    tabRefs.current[index]?.focus()
    scrollTabIntoView(index)
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = experiences.length - 1
    if (last < 0) return

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault()
      focusTab(activeIndex === last ? 0 : activeIndex + 1)
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault()
      focusTab(activeIndex === 0 ? last : activeIndex - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === "End") {
      event.preventDefault()
      focusTab(last)
    }
  }

  if (!active) return null

  const stack = active.stack ?? []
  const achievements = active.achievements ?? []

  return (
    <section id="experience" className="scroll-mt-28 py-12 sm:py-16 bg-[#030712]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-16 text-white">
              {t("experience.title").split(" ").length <= 1 ? (
                t("experience.title")
              ) : t("experience.title").split(" ").length === 2 ? (
                <>
                  {t("experience.title").split(" ")[0]}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {t("experience.title").split(" ")[1]}
                  </span>
                </>
              ) : (
                <>
                  {t("experience.title").split(" ").slice(0, -2).join(" ")}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {t("experience.title").split(" ").slice(-2).join(" ")}
                  </span>
                </>
              )}
          </h2>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label={t("experience.title")}
              aria-orientation={isDesktop ? "vertical" : "horizontal"}
              onKeyDown={onTabKeyDown}
              className="flex w-full shrink-0 gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:sticky lg:top-24 lg:w-72 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {experiences.map((exp, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={`${exp.company}-${exp.period}`}
                    ref={(node) => {
                      tabRefs.current[idx] = node
                    }}
                    type="button"
                    role="tab"
                    id={`experience-tab-${idx}`}
                    aria-selected={isSelected}
                    aria-controls="experience-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => {
                      setSelected(idx)
                      scrollTabIntoView(idx)
                    }}
                    className={cn(
                      "shrink-0 rounded-xl px-4 py-3 text-left transition-colors lg:w-full",
                      isSelected
                        ? "border border-blue-400/50 bg-blue-500/10 shadow-[0_0_24px_rgba(59,130,246,0.18)]"
                        : "border border-transparent hover:bg-white/5"
                    )}
                  >
                    <span
                      className={cn(
                        "block whitespace-nowrap text-sm font-semibold sm:text-base",
                        isSelected ? "text-white" : "text-gray-300"
                      )}
                    >
                      {exp.company}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 block whitespace-nowrap text-xs sm:text-sm",
                        isSelected
                          ? "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
                          : "text-gray-500"
                      )}
                    >
                      {exp.period}
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id="experience-panel"
              aria-labelledby={`experience-tab-${activeIndex}`}
              className="min-w-0 flex-1 rounded-2xl border border-blue-500/20 bg-[#0A0F1E]/90 p-5 shadow-[0_0_40px_rgba(59,130,246,0.08)] backdrop-blur-xl sm:p-8"
            >
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                  <div className="flex items-start gap-4">
                    <div className="relative mt-1 h-12 w-12 shrink-0 overflow-hidden rounded-full border border-blue-500/30 bg-black/40">
                      <Image
                        src={active.logo}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold leading-snug text-white sm:text-2xl">
                        {active.position}{" "}
                        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                          @ {active.company}
                        </span>
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-gray-400">
                        <span>{active.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{active.location}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-2.5 py-0.5 text-xs font-medium text-cyan-200">
                          {IndustryIcon && <IndustryIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                          {active.industry}
                        </span>
                      </div>
                    </div>
                  </div>

                  {achievements.length > 0 && (
                    <ul className="mt-6 space-y-3">
                      {achievements.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-gradient-to-br from-blue-400 to-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {stack.length > 0 && (
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">
                        {t("experience.stack")}
                      </p>
                      <ul className="flex flex-wrap gap-2" aria-label={t("experience.stack")}>
                        {stack.map((entry) => {
                          const icon = extractStackIcons([entry])[0]
                          return (
                            <li key={entry}>
                              <span className="group inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-200 transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-blue-400/10 sm:text-sm">
                                {icon && (
                                  <span className="inline-flex transition-transform duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.12] group-hover:-rotate-[4deg]">
                                    <StackMark icon={icon} />
                                  </span>
                                )}
                                <span>{entry}</span>
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
