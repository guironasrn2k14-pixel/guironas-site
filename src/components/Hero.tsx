import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(
    t("floating.whatsapp_msg")
  )}`;

  return (
    <section
      id="home"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-transparent"
    >
      <div className="max-w-5xl mx-auto px-6 w-full flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Disponibilidade discreta e editorial (sem animação agressiva ou caixa) */}
          <div className="inline-flex items-center gap-2.5 mb-7">
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-400/90 shrink-0"
              aria-hidden="true"
            />
            <span className="text-[11px] sm:text-xs font-mono text-[#8A919E] tracking-[0.14em] uppercase font-medium">
              {t("hero.badge")}
            </span>
          </div>

          {/* Headline Principal — Syne Display com tracking -0.03em e line-height 1.05 */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#F8FAFC] max-w-4xl text-balance">
            {t("hero.title.main")}
          </h1>

          {/* Subheadline — Plus Jakarta Sans limpa e orientada a resultado */}
          <p className="text-base sm:text-lg md:text-xl text-[#94A3B8] max-w-2xl leading-relaxed font-sans font-normal mt-6">
            {t("hero.desc.main")}
          </p>

          {/* CTAs de Ação */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mt-10 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 group text-sm sm:text-[15px] tracking-tight shadow-[0_0_28px_rgba(225,29,72,0.38)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] hover:scale-[1.01] active:scale-[0.99]"
            >
              <span>{t("hero.cta.whatsapp")}</span>
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href="#portfolio"
              className="w-full sm:w-auto px-7 py-4 bg-[#1A1C23] hover:bg-[#232630] border border-white/10 hover:border-white/20 text-[#F8FAFC] font-sans font-medium rounded-full transition-all duration-300 flex items-center justify-center gap-2 group text-sm sm:text-[15px] tracking-tight"
            >
              <span>{t("hero.cta.portfolio")}</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform text-[#8A919E] group-hover:text-accent"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
