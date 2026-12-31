import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function FloatingWhatsApp() {
  const { t } = useLanguage();
  const whatsappUrl = `https://wa.me/5511954629657?text=${encodeURIComponent(
    t("floating.whatsapp_msg")
  )}`;

  return (
    <motion.a
      data-floating-cta
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-11 px-4 rounded-full bg-[#1A1C23]/95 hover:bg-[#232630] border border-white/15 hover:border-accent/50 backdrop-blur-md text-[#F8FAFC] shadow-[0_10px_28px_rgba(0,0,0,0.45)] flex items-center gap-2 group transition-all duration-200 cursor-pointer"
      aria-label={t("floating.cta")}
    >
      <MessageCircle size={15} className="text-accent shrink-0" />
      <span className="text-xs sm:text-[13px] font-sans font-medium tracking-tight whitespace-nowrap">
        {t("floating.cta")}
      </span>
      <ArrowUpRight
        size={14}
        className="text-[#8A919E] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
      />
    </motion.a>
  );
}
