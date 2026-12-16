"use client"

import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { Menu, X } from "lucide-react"
import { trackNavClick, trackLanguageSwitch } from "@/lib/analytics"
import type { SiteSection } from "@/lib/analytics"


const SECTION_IDS = [
  "hero",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "recommendations",
  "contact"
];

export default function Header() {
  const { t, i18n } = useTranslation()
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("hero")

  useEffect(() => {
    setMounted(true)
  }, [])

  // Detectar sección activa con IntersectionObserver
  useEffect(() => {
    if (!mounted) return;

    const handleScroll = () => {
      let closestSection = SECTION_IDS[0];
      let minDistance = Infinity;
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Calcula la distancia desde el top del viewport (ajusta 80 si tu header tiene otra altura)
          const distance = Math.abs(rect.top - 80);
          if (rect.top <= window.innerHeight / 2 && distance < minDistance) {
            minDistance = distance;
            closestSection = id;
          }
        }
      });
      setActiveSection(closestSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Llama al cargar

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mounted]);

  const scrollToSection = (sectionId: string) => {
    // Cerrar el menú móvil
    setIsMenuOpen(false)

    // Hacer scroll a la sección
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      })
    }
  }


  // Estilos idénticos para header y menú desplegable
  const headerStyle = "bg-dark-bg/60 border border-white/10 backdrop-blur-xl shadow-2xl"
  const menuStyle = "bg-transparent"

  return (
    <header className={`fixed top-2 xs:top-4 left-1/2 transform -translate-x-1/2 z-[9999] w-[calc(100vw-1rem)] xs:w-[calc(100vw-2rem)] sm:w-[calc(100vw-3rem)] md:w-[calc(100vw-4rem)] lg:w-[calc(100vw-1rem)] xl:w-[calc(100vw-3rem)] max-w-6xl ${headerStyle} px-3 xs:px-4 sm:px-6 lg:px-4 py-2 sm:py-3 lg:py-4 overflow-visible rounded-xl xs:rounded-2xl ${isMenuOpen ? 'pb-4' : ''
      }`}>
      <div className="flex items-center w-full justify-between gap-2">
        {/* Logo & Brand as Home Link */}
        <button
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 sm:gap-3 mr-2 sm:mr-4 lg:mr-3 shrink-0 group transition-all duration-300 border-none bg-transparent p-0 cursor-pointer"
          aria-label="Ir al inicio"
        >
          <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-blue-500/30 bg-black/40 text-[11px] font-bold tracking-tight text-white backdrop-blur-sm shadow-[0_0_15px_rgba(59,130,246,0.2)] transition-all group-hover:border-blue-400 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] sm:text-xs">
            <span className="transition-transform duration-500 group-hover:scale-125">AM</span>
          </div>
          <span className="text-sm font-bold tracking-tight text-white transition-colors group-hover:text-blue-400 sm:text-base xl:text-lg">
            Álvaro Maldonado
          </span>
        </button>

        {/* Desktop Navigation - Oculto en mobile */}
        <nav className="hidden lg:flex min-w-0 flex-1 items-center justify-center gap-x-1 xl:gap-x-2 mx-1">
          {SECTION_IDS.filter(id => id !== "hero").map((id) => (
            <button
              key={id}
              onClick={() => {
                scrollToSection(id);
                trackNavClick(id as SiteSection, "header_desktop");
              }}
              className={`text-base xl:text-lg text-gray-400 hover:text-blue-400 transition-all whitespace-nowrap px-1.5 xl:px-2 py-1.5 rounded-full ${activeSection === id ? 'font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20' : ''}`}
            >
              {t(`nav.${id === "hero" ? "home" : id}`)}
            </button>
          ))}
        </nav>

        {/* Controles - 3 botones en mobile, 2 en desktop */}
        <div className="flex items-center gap-1 xs:gap-2 flex-shrink-0">
          {/* Idioma: ES | EN, el activo queda resaltado */}
          <div
            role="group"
            aria-label={i18n.language === "en" ? "Language" : "Idioma"}
            className="inline-flex h-8 items-center rounded-[11px] border border-white/15 bg-black/20 p-[3px] transition-colors hover:border-white/30 sm:h-9"
          >
            {(["es", "en"] as const).map((lang) => {
              const active = (i18n.language === "en" ? "en" : "es") === lang
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    if (active) return
                    i18n.changeLanguage(lang)
                    trackLanguageSwitch(lang)
                  }}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold leading-none transition-colors sm:px-2.5 sm:text-xs ${
                    active
                      ? "bg-white text-slate-950"
                      : "text-zinc-500 hover:text-white"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              )
            })}
          </div>



          {/* Mobile Menu Toggle - Solo visible en mobile */}
          <button
            className="lg:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 w-8 sm:h-9 sm:w-9 p-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? (
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            ) : (
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </button>


        </div>
      </div>

      {/* Mobile Navigation - Completamente transparente para integración perfecta */}
      <div className={`lg:hidden mt-0 pb-2 xs:pb-3 pt-0 bg-transparent rounded-b-xl xs:rounded-b-2xl transition-all duration-700 ease-in-out ${mounted && isMenuOpen
        ? 'opacity-100 max-h-[80vh] translate-y-0'
        : 'opacity-0 max-h-0 translate-y-[-20px] pointer-events-none'
        }`} style={{
          marginTop: mounted && isMenuOpen ? '-1px' : '0px' // Conectar perfectamente con el header
        }}>
        <div className="flex flex-col space-y-1 xs:space-y-2">
          {/* Navegación principal - Estilo Devin.ai con punto a la izquierda */}
          {SECTION_IDS.filter(id => id !== "hero").map((id) => (
            <button
              key={id}
              onClick={() => {
                scrollToSection(id);
                trackNavClick(id as SiteSection, "header_mobile");
              }}
              className={`text-left p-3 xs:p-4 rounded-lg transition-all duration-200 min-h-[44px] flex items-center w-full ${activeSection === id
                ? "text-blue-600 dark:text-blue-400 font-semibold"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
            >
              {/* Punto indicador a la izquierda - Estilo Devin.ai */}
              <div className={`w-2 h-2 rounded-full mr-4 flex-shrink-0 ${activeSection === id
                ? "bg-blue-600 dark:bg-blue-400"
                : "bg-gray-300 dark:bg-gray-600"
                }`}></div>

              <span className="text-sm xs:text-base font-medium">{t(`nav.${id === "hero" ? "home" : id}`)}</span>
            </button>
          ))}


        </div>
      </div>
    </header>
  );
}
