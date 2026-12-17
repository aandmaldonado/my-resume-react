"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useTranslation } from "react-i18next"
import { motion } from "framer-motion"
import {
  ArrowDown,
  ArrowRight,
  Banknote,
  BrainCircuit,
  ChevronDown,
  Clock,
  Cloud,
  Cpu,
  CreditCard,
  Database,
  FileText,
  Scale,
  Server,
  Shield,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type Project = {
  id: string
  title: string
  subtitle: string
  sector: string
  year: string
  icon: string
  challenge: string
  solution: string
  proves: string
  metric: string
  flow: string[]
}

const projectIcons: Record<string, LucideIcon> = {
  scale: Scale,
  clock: Clock,
  "credit-card": CreditCard,
  banknote: Banknote,
  brain: BrainCircuit,
}

const flowIcons: LucideIcon[] = [FileText, Cloud, Server, Database, Cpu, Workflow, Shield]

const sectorStyles: Record<string, string> = {
  Banca: "border-blue-400/40 bg-blue-400/10 text-blue-200",
  Banking: "border-blue-400/40 bg-blue-400/10 text-blue-200",
  RRHH: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200",
  HR: "border-cyan-400/40 bg-cyan-400/10 text-cyan-200",
  Pagos: "border-teal-400/40 bg-teal-400/10 text-teal-200",
  Payments: "border-teal-400/40 bg-teal-400/10 text-teal-200",
  IA: "border-amber-300/40 bg-amber-300/10 text-amber-100",
  AI: "border-amber-300/40 bg-amber-300/10 text-amber-100",
}

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0")
}

function SectorTag({ sector }: { sector: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium leading-none",
        sectorStyles[sector] ?? "border-white/15 bg-white/5 text-gray-300"
      )}
    >
      {sector}
    </span>
  )
}

const flowColumns = 6

function FlowBox({ step, index }: { step: string; index: number }) {
  const Icon = flowIcons[index % flowIcons.length]
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      className="flex h-[6.5rem] w-full flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-2 text-center"
    >
      <Icon className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
      <span className="line-clamp-4 w-full text-balance text-[11px] font-medium leading-snug text-gray-200">{step}</span>
    </motion.div>
  )
}

function ProjectFlow({ steps }: { steps: string[] }) {
  const columns = Math.min(steps.length, flowColumns)

  return (
    <>
      <ol className="flex flex-col md:hidden">
        {steps.map((step, index) => {
          const Icon = flowIcons[index % flowIcons.length]
          const last = index === steps.length - 1
          return (
            <motion.li
              key={`${step}-${index}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              className={cn("relative flex items-start gap-3", !last && "pb-3")}
            >
              <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blue-400/40 bg-dark-bg">
                <Icon className="h-4 w-4 text-blue-400" aria-hidden="true" />
              </span>
              {!last && (
                <span className="absolute top-6 bottom-0 left-[11.5px] w-px bg-blue-400/40" aria-hidden="true" />
              )}
              <span className="min-w-0 pt-0.5 text-left text-sm leading-snug text-gray-200">{step}</span>
            </motion.li>
          )
        })}
      </ol>

      <ol
        className="hidden w-full gap-x-3 gap-y-8 md:grid"
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      >
        {steps.map((step, index) => {
          const last = index === steps.length - 1
          const endsRow = index % columns === columns - 1
          return (
            <li key={`${step}-${index}`} className="relative min-w-0">
              <FlowBox step={step} index={index} />
              {!last && !endsRow && (
                <ArrowRight
                  className="absolute -right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-400/70"
                  aria-hidden="true"
                />
              )}
              {!last && endsRow && (
                <ArrowDown
                  className="absolute -bottom-6 left-1/2 h-4 w-4 -translate-x-1/2 text-blue-400/70"
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
    </>
  )
}

function StoryBlock({ label, text, accent }: { label: string; text: string; accent: string }) {
  return (
    <div className={cn("border-l-[3px] bg-white/[0.03] px-4 py-3", accent)}>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">{label}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-gray-200">{text}</p>
    </div>
  )
}

function ProjectDetail({
  project,
  showTitle,
  labels,
}: {
  project: Project
  showTitle: boolean
  labels: { challenge: string; solution: string; proves: string }
}) {
  const Icon = projectIcons[project.icon] ?? Scale
  const metric = project.metric?.trim()
  const yearSuffix = ` · ${project.year}`
  const client = project.subtitle.endsWith(yearSuffix)
    ? project.subtitle.slice(0, -yearSuffix.length)
    : project.subtitle
  const subtitle = project.subtitle.endsWith(yearSuffix) ? project.subtitle : `${client}${yearSuffix}`

  return (
    <div>
      {showTitle ? (
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-300">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-snug text-white sm:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{subtitle}</p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-400">{client}</p>
      )}

      {project.flow?.length > 0 && (
        <div className="mt-6">
          <ProjectFlow steps={project.flow} />
        </div>
      )}

      <div className="mt-6 grid gap-3">
        <StoryBlock label={labels.challenge} text={project.challenge} accent="border-blue-400" />
        <StoryBlock label={labels.solution} text={project.solution} accent="border-cyan-400" />
        <StoryBlock label={labels.proves} text={project.proves} accent="border-teal-300" />
      </div>

      {metric && (
        <p className="mt-6 rounded-xl border border-blue-400/40 bg-blue-500/15 px-5 py-4 text-xl font-semibold leading-snug text-white sm:text-2xl">
          {metric}
        </p>
      )}
    </div>
  )
}

export default function ProjectsSection() {
  const { t } = useTranslation()
  const projects = t("projects.projects", { returnObjects: true }) as Project[]
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(0)
  const tabListRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const labels = {
    challenge: t("projects.challenge"),
    solution: t("projects.solution"),
    proves: t("projects.proves"),
  }

  const activeIndex = Math.min(selected, Math.max(projects.length - 1, 0))
  const active = projects[activeIndex]

  const focusTab = (index: number) => {
    setSelected(index)
    tabRefs.current[index]?.focus()
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = projects.length - 1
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

  useEffect(() => {
    setSelected(0)
    setOpen(0)
  }, [projects[0]?.id])

  const openAccordion = (index: number, header: HTMLButtonElement) => {
    if (open === index) {
      setOpen(-1)
      return
    }
    let shift = 0
    if (open >= 0 && open < index) {
      shift = document.getElementById(`project-accordion-${projects[open].id}`)?.offsetHeight ?? 0
    }
    const top = header.getBoundingClientRect().top + window.scrollY - shift - 112
    setOpen(index)
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" })
  }

  if (!active) return null

  const title = t("projects.title")
  const titleWords = title.split(" ")

  return (
    <section id="projects" className="scroll-mt-28 bg-dark-bg py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <h2 className="mb-12 text-center text-2xl font-bold text-white xs:text-3xl sm:mb-16 sm:text-4xl">
            {titleWords.length <= 1 ? (
              title
            ) : (
              <>
                {titleWords.slice(0, -1).join(" ")}{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {titleWords[titleWords.length - 1]}
                </span>
              </>
            )}
          </h2>

          <div className="hidden items-start gap-8 lg:flex">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label={title}
              aria-orientation="vertical"
              onKeyDown={onTabKeyDown}
              className="sticky top-24 flex w-[30%] shrink-0 flex-col gap-1"
            >
              {projects.map((project, index) => {
                const isSelected = index === activeIndex
                return (
                  <button
                    key={project.id}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    type="button"
                    role="tab"
                    id={`project-tab-${project.id}`}
                    aria-selected={isSelected}
                    aria-controls="project-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelected(index)}
                    className={cn(
                      "grid grid-cols-[auto_1fr] items-start gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                      isSelected
                        ? "bg-white/[0.05] shadow-[inset_3px_0_0_0_rgb(96,165,250)]"
                        : "hover:bg-white/[0.03]"
                    )}
                  >
                    <span
                      className={cn(
                        "text-3xl font-semibold tabular-nums leading-none",
                        isSelected ? "text-blue-300/80" : "text-white/20"
                      )}
                    >
                      {padIndex(index)}
                    </span>
                    <span className="min-w-0">
                      <span className={cn("block text-sm font-semibold", isSelected ? "text-white" : "text-gray-300")}>
                        {project.title}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        <SectorTag sector={project.sector} />
                        <span className="text-xs text-gray-500">{project.year}</span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              id="project-panel"
              aria-labelledby={`project-tab-${active.id}`}
              className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-black/25 p-6 xl:p-8"
            >
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <ProjectDetail project={active} showTitle labels={labels} />
              </motion.div>
            </div>
          </div>

          <div className="flex flex-col gap-2 lg:hidden">
            {projects.map((project, index) => {
              const isOpen = open === index
              const panelId = `project-accordion-${project.id}`
              return (
                <div key={project.id} className="overflow-hidden rounded-xl border border-white/10 bg-black/25">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={(event) => openAccordion(index, event.currentTarget)}
                    className="grid w-full scroll-mt-28 grid-cols-[auto_1fr_auto] items-start gap-3 px-3 py-3 text-left"
                  >
                    <span className={cn("text-2xl font-semibold tabular-nums leading-none", isOpen ? "text-blue-300/80" : "text-white/25")}>
                      {padIndex(index)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-white">{project.title}</span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        <SectorTag sector={project.sector} />
                        <span className="text-xs text-gray-500">{project.year}</span>
                      </span>
                    </span>
                    <ChevronDown
                      className={cn("mt-0.5 h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300", isOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                      className="border-t border-white/10 px-3 py-4"
                    >
                      <ProjectDetail project={project} showTitle={false} labels={labels} />
                    </motion.div>
                  )}
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
