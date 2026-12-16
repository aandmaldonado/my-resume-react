"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { Mail, Linkedin, Github, MapPin, ArrowUpRight, Copy, Check } from 'lucide-react';
import { motion } from "framer-motion";
import { trackSocialClick } from "@/lib/analytics";

interface ContactCardProps {
  locale: 'en' | 'es';
}

export const ContactCard: React.FC<ContactCardProps> = ({ locale }) => {
  const { t, i18n } = useTranslation();
  React.useEffect(() => { i18n.changeLanguage(locale); }, [locale, i18n]);

  const back = t('contact.back', { returnObjects: true }) as any;
  const [copied, setCopied] = useState(false);

  const contactInfo = [
    { icon: Mail, label: back.email, href: `mailto:${back.email}`, copy: true },
    { icon: Github, label: back.github, href: "https://github.com/aandmaldonado", external: true },
    { icon: Linkedin, label: back.linkedin, href: "https://www.linkedin.com/in/alvaromaldonadopinto/", external: true },
    { icon: MapPin, label: back.city },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(back.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-dark-bg relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto px-3 min-[360px]:px-4 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl xs:text-3xl sm:text-4xl font-bold text-center text-white"
          >
            {t("contact.title")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-gray-300 text-lg sm:text-xl"
          >
            {t("contact.subtitle")}
          </motion.p>
        </div>

        <div className="flex justify-center">
          <div className="relative w-full max-w-[600px] bg-[#0A0F1E] border border-blue-500/20 rounded-3xl p-4 sm:p-10 flex items-center shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 min-[360px]:gap-4 sm:gap-8 w-full max-w-xl relative z-10 pl-0 min-[360px]:pl-2 sm:pl-0">
              <div className="relative h-16 w-16 min-[360px]:h-20 min-[360px]:w-20 sm:h-36 sm:w-36 shrink-0 rounded-full overflow-hidden border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)] bg-black/40">
                <Image
                  src="/about/selfie.png"
                  alt="Álvaro Maldonado"
                  fill
                  sizes="(max-width: 640px) 80px, 144px"
                  className="object-cover object-[center_20%]"
                />
              </div>

              <div className="h-28 sm:h-36 w-px bg-gradient-to-b from-transparent via-blue-500/40 to-transparent shrink-0" />

              <div className="flex flex-col gap-1 min-w-0 flex-1">
                {contactInfo.map((info) => {
                  const row = (
                    <>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 transition-[background-color,color] duration-300 group-hover:bg-blue-500 group-hover:text-white sm:h-9 sm:w-9">
                        <info.icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 whitespace-nowrap text-[11px] font-medium leading-tight tracking-wide sm:text-sm">
                        {info.label}
                      </span>
                      {info.external && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="ml-auto h-4 w-4 shrink-0 -translate-x-1 translate-y-1 text-gray-500 opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:text-blue-400 group-hover:opacity-100"
                        />
                      )}
                    </>
                  );

                  if (!info.href) {
                    return (
                      <div
                        key={info.label}
                        className="flex items-center gap-3 px-1 py-1.5 text-gray-300 sm:gap-3.5 sm:px-2"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 sm:h-9 sm:w-9">
                          <info.icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 whitespace-nowrap text-[11px] font-medium leading-tight tracking-wide sm:text-sm">
                          {info.label}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={info.label} className="flex items-center gap-1">
                      <a
                        href={info.href}
                        target={info.external ? "_blank" : undefined}
                        rel={info.external ? "noopener noreferrer" : undefined}
                        className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl px-1 py-1.5 text-gray-300 transition-[background-color,color] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-white/[0.05] hover:text-blue-400 sm:gap-3.5 sm:px-2"
                        onClick={() => {
                          trackSocialClick(
                            info.label.toLowerCase(),
                            'contact_card',
                            info.href
                          );
                        }}
                      >
                        {row}
                      </a>
                      {info.copy && (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label={copied ? t("contact.copied") : t("contact.copy")}
                          title={copied ? t("contact.copied") : t("contact.copy")}
                          className={`hidden h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-transparent shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] transition-[color,box-shadow] duration-200 sm:grid ${
                            copied
                              ? "text-emerald-400 shadow-[inset_0_0_0_1px_rgb(52,211,153)]"
                              : "text-gray-500 hover:text-white hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)]"
                          }`}
                        >
                          <Copy className={`col-start-1 row-start-1 h-4 w-4 transition duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${copied ? "scale-50 opacity-0" : ""}`} />
                          <Check className={`col-start-1 row-start-1 h-4 w-4 transition duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${copied ? "opacity-100" : "scale-50 opacity-0"}`} strokeWidth={2.6} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-[60px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-600/5 blur-[60px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCard;
