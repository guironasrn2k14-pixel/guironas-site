import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsTermsOpen(false);
        setIsPrivacyOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isTermsOpen || isPrivacyOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isTermsOpen, isPrivacyOpen]);

  return (
    <>
      <footer className="bg-transparent pt-14 pb-24 sm:pb-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <a
              href="#home"
              className="text-xl font-bold tracking-[-0.03em] hover:text-accent transition-colors font-display"
            >
              GUI<span className="text-accent">RONAS</span>
            </a>
            <span className="text-neutral-700 hidden sm:inline">|</span>
            <span className="text-xs text-[#8A919E] font-sans font-medium">
              {t("footer.tagline")}
            </span>
          </div>

          {/* Contato Rápido */}
          <div className="flex items-center gap-6 text-xs font-mono text-[#8A919E]">
            <a
              href={`https://wa.me/5511954629657?text=${encodeURIComponent(
                t("floating.whatsapp_msg")
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors text-emerald-400"
            >
              WhatsApp
            </a>
            <a
              href="mailto:guironas@hotmail.com"
              className="hover:text-white transition-colors"
            >
              guironas@hotmail.com
            </a>
          </div>

          <div className="flex items-center gap-6 text-xs text-[#8A919E]">
            <p>&copy; {currentYear} Guironas.</p>
            <button
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.terms')}
            </button>
            <button
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {t('footer.privacy')}
            </button>
          </div>
        </div>

        {/* Linha de Softwares & Pagamentos Globais */}
        <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[11px] font-mono text-[#8A919E]">
            <span className="text-[#F8FAFC] font-medium uppercase tracking-wider mr-2">Pipeline:</span>
            {t('about.pipeline.desc')}
          </p>

          <p className="text-[11px] font-mono text-[#8A919E]">
            {t('footer.payments')}
          </p>
        </div>
      </footer>

      {/* Terms Modal */}
      <AnimatePresence>
        {isTermsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsTermsOpen(false)}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-card-bg border border-white/10 rounded-3xl shadow-2xl z-10 p-6 sm:p-8 md:p-12"
            >
              <button
                onClick={() => setIsTermsOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-gray-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Terms"
              >
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold mb-6">{t('footer.terms.title')}</h3>
              <div className="text-gray-400 space-y-4 leading-relaxed text-sm sm:text-base">
                <p>{t('footer.terms.p1')}</p>
                <p>{t('footer.terms.p2')}</p>
                <p>{t('footer.terms.p3')}</p>
                <p>{t('footer.terms.p4')}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy Modal */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsPrivacyOpen(false)}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-card-bg border border-white/10 rounded-3xl shadow-2xl z-10 p-6 sm:p-8 md:p-12"
            >
              <button
                onClick={() => setIsPrivacyOpen(false)}
                className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-gray-200 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Privacy"
              >
                <X size={20} />
              </button>
              <h3 className="text-2xl font-bold mb-6">
                {t('footer.privacy.title')}
              </h3>
              <div className="text-gray-400 space-y-4 leading-relaxed">
                <p>{t('footer.privacy.p1')}</p>
                <p>{t('footer.privacy.p2')}</p>
                <p>{t('footer.privacy.p3')}</p>
                <p>{t('footer.privacy.p4')}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
