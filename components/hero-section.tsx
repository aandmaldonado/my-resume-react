"use client"

import { useTranslation } from "react-i18next"
import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { trackCTAClick, trackSocialClick } from "@/lib/analytics"

const SOCIALS = [
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/alvaro-maldonado-pinto-ai/", icon: Linkedin },
  { name: "email", label: "Email", href: "mailto:readme.md@almapi.dev", icon: Mail },
  { name: "github", label: "GitHub", href: "https://github.com/aandmaldonado", icon: Github },
] as const

const EXPERIENCE_START_YEAR = 2010

const HERO_CHIPS = [
  "Java",
  "Spring Boot",
  "Hexagonal & DDD",
  "EDA",
  "Spec-Driven Development",
] as const

export default function HeroSection() {
  const { t } = useTranslation()
  const yearsOfExperience = new Date().getFullYear() - EXPERIENCE_START_YEAR

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="hero" className="relative flex min-h-[100dvh] items-start bg-[#030712] px-4 pb-16 pt-28 xs:px-6 sm:px-8 lg:items-center lg:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-14">
        <div className="order-2 flex w-full flex-col items-center text-center md:items-start md:text-left lg:order-1">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200 sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" aria-hidden="true" />
            {t("hero.status")}
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white xs:text-5xl sm:text-6xl">
            Álvaro{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Maldonado
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-lg font-medium leading-snug text-gray-100 sm:text-2xl">
            {t("hero.headline")}
          </p>

          <ul className="mt-4 flex w-full max-w-xl flex-wrap justify-center gap-2 md:justify-start">
            {HERO_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-100"
              >
                {chip}
              </li>
            ))}
          </ul>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {t("hero.lead")}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 text-sm text-gray-400">
            <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            {t("hero.location")}
          </p>

          <div className="mt-6 flex w-full flex-row flex-wrap items-center justify-center gap-3 md:justify-start">
            <Button
              asChild
              variant="outline"
              className="h-auto rounded-2xl border-blue-400/40 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500/10 hover:text-white sm:px-6 sm:text-base"
            >
              <a
                href={t("hero.cv_href")}
                download
                onClick={() => trackCTAClick(t("hero.download_cv"), "cv")}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t("hero.download_cv")}
              </a>
            </Button>
            <Button
              type="button"
              onClick={() => {
                scrollToSection("contact")
                trackCTAClick(t("hero.contact_button"), "contact")
              }}
              className="h-auto rounded-2xl border-none bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-glow-blue transition-colors duration-300 hover:from-blue-500 hover:to-cyan-400 sm:px-6 sm:text-base"
              aria-label={t("hero.contact_button")}
            >
              {t("hero.contact_button")}
            </Button>
          </div>

          <div className="mt-5 flex w-full items-center justify-center gap-4 md:justify-start">
            {SOCIALS.map(({ name, label, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={name === "email" ? undefined : "_blank"}
                rel={name === "email" ? undefined : "noopener noreferrer"}
                aria-label={label}
                onClick={() => trackSocialClick(name, "hero", href)}
                className="rounded-full p-2 text-cyan-400 transition-all duration-300 hover:text-cyan-50 hover:drop-shadow-[0_0_8px_#22d3ee]"
              >
                <Icon className="h-6 w-6" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-full bg-gradient-to-br from-blue-500/40 to-cyan-400/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative h-32 w-32 overflow-hidden rounded-full border border-blue-400/40 shadow-[0_0_36px_rgba(59,130,246,0.35)] sm:h-40 sm:w-40 lg:h-80 lg:w-80">
              <Image
                src="/about/selfie.png"
                alt="Álvaro Maldonado"
                fill
                priority
                sizes="(max-width: 1024px) 160px, 320px"
                className="object-cover object-[center_20%]"
              />
            </div>
            <p className="absolute -bottom-1 right-0 whitespace-nowrap rounded-full border border-cyan-400/40 bg-[#030712]/90 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.35)] sm:text-xs lg:-right-2 lg:bottom-6 lg:px-3 lg:py-1.5">
              {t("hero.sticker", { years: yearsOfExperience })}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
