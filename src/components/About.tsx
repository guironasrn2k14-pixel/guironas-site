import { motion } from "motion/react";
import { MoveRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  const getTags = () => [
    t('about.tags.1'),
    t('about.tags.2'),
    t('about.tags.3'),
    t('about.tags.4'),
    t('about.tags.5'),
  ];

  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1A1C23]/20 skew-x-12 -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-[-0.03em] mb-5 leading-[1.05] text-[#F8FAFC] text-balance">
              {t('about.title.1')}
            </h2>
            <p className="text-xl md:text-2xl text-[#94A3B8] font-normal mb-8 font-sans leading-snug">
              {t('about.subtitle.1')}
            </p>

            <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#8A919E] mb-10 leading-relaxed">
              {getTags().join(" · ")}
            </p>

            <div className="p-8 border border-white/5 rounded-2xl bg-[#1A1C23] backdrop-blur-sm relative overflow-hidden group shadow-xl">
              <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <h3 className="text-xl font-bold mb-4 text-[#F8FAFC] font-display tracking-[-0.02em]">
                {t('about.title.2')}
              </h3>
              <div className="flex items-center gap-5 text-[#8A919E] font-mono text-sm">
                <span>{t('about.raw')}</span>
                <MoveRight className="text-accent shrink-0" size={18} />
                <span className="text-[#F8FAFC] font-semibold">{t('about.final')}</span>
              </div>
              <p className="mt-5 text-sm text-[#94A3B8] leading-relaxed font-sans">
                {t('about.steps')}
              </p>

              {/* Softwares & Pipeline Profissional */}
              <div className="mt-7 pt-6 border-t border-white/5 flex flex-col gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-accent font-semibold">
                  {t('about.pipeline.title')}
                </span>
                <p className="text-xs sm:text-[13px] font-mono text-[#F8FAFC] leading-relaxed">
                  {t('about.pipeline.desc')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden relative border border-white/5">
              <img
                src={`${import.meta.env.BASE_URL}museu.pgn.jpg`}
                alt="Guilherme - Editor Audiovisual"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent" />
            </div>

            <div className="relative mt-6 md:mt-0 md:absolute md:bottom-12 md:-left-12 p-6 sm:p-8 bg-[#1A1C23] border border-white/5 rounded-2xl shadow-2xl max-w-sm">
              <h3 className="text-2xl font-bold mb-3 text-[#F8FAFC] font-display tracking-[-0.02em] leading-[1.1]">
                {t('about.title.3')}
              </h3>
              <p className="text-[#94A3B8] leading-relaxed text-sm font-sans font-normal">
                {t('about.desc')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
