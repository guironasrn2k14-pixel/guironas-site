import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Music,
  Clapperboard,
  Check,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

type ProjectFocus = "clip" | "short";

export default function Contact() {
  const { t } = useLanguage();
  const [focus, setFocus] = useState<ProjectFocus>("clip");

  const selectedMessage =
    focus === "clip" ? t("contact.qualify.clip_msg") : t("contact.qualify.short_msg");

  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(selectedMessage)}`;

  const options: Array<{
    id: ProjectFocus;
    label: string;
    hint: string;
    icon: typeof Music;
  }> = [
    {
      id: "clip",
      label: t("contact.qualify.clip"),
      hint: t("contact.qualify.clip.hint"),
      icon: Music,
    },
    {
      id: "short",
      label: t("contact.qualify.short"),
      hint: t("contact.qualify.short.hint"),
      icon: Clapperboard,
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-28 relative overflow-hidden bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-6 sm:p-10 md:p-14 bg-[#1A1C23] border border-white/10 shadow-2xl overflow-hidden flex flex-col items-center text-center"
        >
          {/* Glow discreto no topo */}
          <div className="absolute -top-36 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/15 rounded-full blur-[110px] pointer-events-none" />

          {/* Chamada Final — Syne Display */}
          <h2 className="text-3xl sm:text-5xl md:text-[3.4rem] font-display font-bold tracking-[-0.03em] text-[#F8FAFC] max-w-3xl leading-[1.06] text-balance mb-5">
            {t("contact.title")}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-2xl font-normal leading-relaxed mb-9 font-sans">
            {t("contact.desc")}
          </p>

          {/* Seletor rápido em 1 clique com opções humanas */}
          <div className="w-full max-w-2xl mb-8 text-left">
            <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.14em] text-[#8A919E] text-center mb-3.5">
              {t("contact.qualify.label")}
            </p>

            <div
              role="radiogroup"
              aria-label={t("contact.qualify.label")}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {options.map((option) => {
                const Icon = option.icon;
                const isSelected = focus === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    data-qualify-option={isSelected ? "active" : "inactive"}
                    onClick={() => setFocus(option.id)}
                    className={`relative flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#121316] border-accent text-[#F8FAFC] shadow-[0_8px_24px_rgba(225,29,72,0.16)]"
                        : "bg-white/[0.02] border-white/10 text-[#94A3B8] hover:border-white/25 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected
                          ? "bg-accent text-white"
                          : "bg-white/[0.05] text-[#8A919E]"
                      }`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="flex-1 min-w-0 pr-6">
                      <span className="block font-sans font-semibold text-sm sm:text-[15px] leading-snug text-[#F8FAFC]">
                        {option.label}
                      </span>
                      <span className="block font-sans text-xs text-[#8A919E] mt-1 leading-relaxed">
                        {option.hint}
                      </span>
                    </div>

                    <span
                      className={`absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                        isSelected
                          ? "bg-accent border-accent text-white"
                          : "border-white/15 bg-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-12">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 group text-sm sm:text-[15px] tracking-tight shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_45px_rgba(225,29,72,0.65)] hover:scale-[1.01] active:scale-[0.99]"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>{t("contact.cta.primary")}</span>
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-7 py-4 bg-[#121316] hover:bg-[#20222a] border border-white/10 text-[#F8FAFC] font-sans font-medium rounded-full transition-all duration-300 flex items-center justify-center text-sm sm:text-[15px] tracking-tight"
            >
              <span>{t("contact.cta.secondary")}</span>
            </a>
          </div>

          {/* Links Rápidos: E-mail e WhatsApp Direto */}
          <div className="pt-7 border-t border-white/5 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8A919E]">
            <a
              href="mailto:guironas@hotmail.com"
              className="flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
            >
              <Mail size={15} className="text-accent" />
              <span>guironas@hotmail.com</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F8FAFC] transition-colors"
            >
              <MessageCircle size={15} className="text-emerald-400" />
              <span>(11) 95462-9657</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
