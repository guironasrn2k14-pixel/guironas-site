import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Play,
  Music,
  Compass,
  UtensilsCrossed,
  Clapperboard,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export type FolderKey = "videoclipe" | "vlogs" | "receitas" | "curtos";

export interface ProjectItem {
  id: string;
  folder: FolderKey;
  category: string;
  title: string;
  description: string;
  note: string;
  tags: string[];
  client: string;
  image: string;
  videoUrl: string;
  aspect: "video" | "vertical";
}

interface FolderTab {
  id: FolderKey;
  label: string;
  subtitle: string;
  badge: string;
  icon: React.ElementType;
}

function getYouTubeId(url: string): string {
  if (!url) return "";
  const match = url.match(/(?:embed\/|v=|vi\/|youtu\.be\/|\/shorts\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function isVimeo(url: string): boolean {
  return /vimeo\.com/i.test(url);
}

/**
 * URL de preview silencioso em loop (funciona nativamente em iOS, Android e Desktop).
 */
function getMotionPreviewUrl(url: string): string {
  if (!url) return "";
  if (isVimeo(url)) {
    const match = url.match(/video\/(\d+)|vimeo\.com\/(\d+)/);
    const videoId = match ? match[1] || match[2] : "1234976971";
    return `https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&autopause=0&playsinline=1&dnt=1`;
  }
  const ytid = getYouTubeId(url);
  return `https://www.youtube-nocookie.com/embed/${ytid}?autoplay=1&mute=1&controls=0&loop=1&playlist=${ytid}&playsinline=1&modestbranding=1&rel=0`;
}

/**
 * URL de reprodução completa com som e controles no modal.
 */
function getEmbedModalUrl(url: string): string {
  if (!url) return "";
  if (isVimeo(url)) {
    const match = url.match(/video\/(\d+)|vimeo\.com\/(\d+)/);
    const videoId = match ? match[1] || match[2] : "1234976971";
    return `https://player.vimeo.com/video/${videoId}?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=0&loop=1&dnt=1&playsinline=1`;
  }
  const ytid = getYouTubeId(url);
  const base = url.split("?")[0];
  return `${base}?autoplay=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&vq=hd1080&playlist=${ytid}&loop=1`;
}

export default function Projects() {
  const { t, language } = useLanguage();
  const [activeFolder, setActiveFolder] = useState<FolderKey>("videoclipe");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const isModalOpen = selectedProject !== null;

  const folderTabs: FolderTab[] = useMemo(
    () => [
      {
        id: "videoclipe",
        label: t("projects.folder.videoclipe"),
        subtitle: t("projects.folder.videoclipe.desc"),
        badge: t("projects.folder.videoclipe.badge"),
        icon: Music,
      },
      {
        id: "vlogs",
        label: t("projects.folder.vlogs"),
        subtitle: t("projects.folder.vlogs.desc"),
        badge: t("projects.folder.vlogs.badge"),
        icon: Compass,
      },
      {
        id: "receitas",
        label: t("projects.folder.receitas"),
        subtitle: t("projects.folder.receitas.desc"),
        badge: t("projects.folder.receitas.badge"),
        icon: UtensilsCrossed,
      },
      {
        id: "curtos",
        label: t("projects.folder.curtos"),
        subtitle: t("projects.folder.curtos.desc"),
        badge: t("projects.folder.curtos.badge"),
        icon: Clapperboard,
      },
    ],
    [t]
  );

  // Todos os 6 vídeos reais do Vimeo mapeados com o título, pasta e thumbnail corretos
  const allProjects: ProjectItem[] = useMemo(
    () => [
      // 1. VIDEOCLIPES (Pasta exclusiva em destaque 16:9)
      {
        id: "mc-tom-videoclipe",
        folder: "videoclipe",
        category: t("projects.clip.category"),
        title: t("projects.clip.title"),
        description: t("projects.clip.desc"),
        note: t("projects.clip.note"),
        tags: ["SPEED RAMPS", "SINCRONIA NO BEAT", "COLOR GRADING", "60 FPS"],
        client: t("projects.clip.client"),
        image: `${import.meta.env.BASE_URL}videclipe.png.png`,
        videoUrl: "https://player.vimeo.com/video/1234976971",
        aspect: "video",
      },
      {
        id: "lembra-daquele-gordinho",
        folder: "videoclipe",
        category: t("projects.gordinho.category"),
        title: t("projects.gordinho.title"),
        description: t("projects.gordinho.desc"),
        note: t("projects.gordinho.note"),
        tags: ["VIDEOCLIPE", "SINCRONIA NO BEAT", "COLOR GRADING", "16:9"],
        client: t("projects.gordinho.client"),
        image: `${import.meta.env.BASE_URL}lembra-daquele-gordinho.jpg`,
        videoUrl: "https://player.vimeo.com/video/1236741441",
        aspect: "video",
      },

      // 2. VLOGS DE VIAGEM
      {
        id: "tailandia-night-market",
        folder: "vlogs",
        category: t("projects.tailandia.category"),
        title: t("projects.tailandia.title"),
        description: t("projects.tailandia.desc"),
        note: t("projects.tailandia.note"),
        tags: ["VIAGEM", "RITMO", "SOM AMBIENTE"],
        client: t("projects.tailandia.client"),
        image: `${import.meta.env.BASE_URL}thai%20reels.png`,
        videoUrl: "https://player.vimeo.com/video/1234976192",
        aspect: "vertical",
      },

      // 3. RECEITAS (Vídeo vertical 9:16 na cozinha: bebida de morango / pão)
      {
        id: "receita-cafe-morango",
        folder: "receitas",
        category: t("projects.receita.category"),
        title: t("projects.receita.title"),
        description: t("projects.receita.desc"),
        note: t("projects.receita.note"),
        tags: ["COZINHA", "LEGENDAS LIMPAS", "RITMO NATURAL"],
        client: t("projects.receita.client"),
        image:
          "https://i.vimeocdn.com/video/2211108141-4538a20a397410e4c9cd4754ddcc30bd70d2ad53172a50ef07b2b4497d481623-d_640.jpg",
        videoUrl: "https://player.vimeo.com/video/1234975992",
        aspect: "vertical",
      },

      // 4. ANÚNCIOS & CURTOS
      {
        id: "produtos-ecommerce",
        folder: "curtos",
        category: t("projects.produtos.category"),
        title: t("projects.produtos.title"),
        description: t("projects.produtos.desc"),
        note: t("projects.produtos.note"),
        tags: ["UNBOXING", "COMERCIAL", "MOTION"],
        client: t("projects.produtos.client"),
        image: `${import.meta.env.BASE_URL}produtos-vimeo.jpg`,
        videoUrl: "https://player.vimeo.com/video/1234959083",
        aspect: "vertical",
      },
      {
        id: "reels-treino-pernas",
        folder: "curtos",
        category: t("projects.treino.category"),
        title: t("projects.treino.title"),
        description: t("projects.treino.desc"),
        note: t("projects.treino.note"),
        tags: ["CORTE NO BEAT", "SOUND DESIGN", "REELS"],
        client: t("projects.treino.client"),
        image:
          "https://i.vimeocdn.com/video/2211108366-84d0802f5686fa4ad5144cdf5e8dfadbec9311807fad72e85bcd2d0d4dac8b6d-d_640.jpg",
        videoUrl: "https://player.vimeo.com/video/1234976193",
        aspect: "vertical",
      },
    ],
    [t]
  );

  const folderProjects = useMemo(
    () => allProjects.filter((p) => p.folder === activeFolder),
    [allProjects, activeFolder]
  );

  const activeFolderMeta = useMemo(
    () => folderTabs.find((tab) => tab.id === activeFolder) || folderTabs[0],
    [folderTabs, activeFolder]
  );

  // Trava scroll da página quando modal está aberto
  useEffect(() => {
    if (isModalOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isModalOpen]);

  // Fecha modal com Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const renderVideoPreview = (project: ProjectItem, isSpotlight = false) => {
    const isVertical = project.aspect === "vertical";

    return (
      <div
        onClick={() => setSelectedProject(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedProject(project);
          }
        }}
        aria-label={`${t("projects.watch")}: ${project.title}`}
        className={`relative rounded-2xl overflow-hidden bg-[#121316] border border-white/10 group cursor-pointer shadow-xl ${
          isSpotlight
            ? "w-full aspect-video"
            : isVertical
            ? "w-full max-w-[275px] sm:max-w-[295px] mx-auto aspect-[9/16]"
            : "w-full aspect-video"
        }`}
        style={{ aspectRatio: isVertical ? "9/16" : "16/9" }}
      >
        {/* Timecode / Formato discreto */}
        <div
          data-dark-surface
          className="absolute top-3 left-3 z-20 flex items-center pointer-events-none"
        >
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-mono font-medium uppercase tracking-wider shadow-md leading-none">
            <span className="text-[#F8FAFC]">{isVertical ? "9:16" : "16:9"}</span>
            <span className="text-white/35">·</span>
            <span className="text-emerald-400">60 FPS</span>
          </div>
        </div>

        {/* Motion Preview em Loop Silencioso */}
        <iframe
          src={getMotionPreviewUrl(project.videoUrl)}
          className="absolute inset-0 w-full h-full object-cover border-0 pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity duration-300"
          allow="autoplay; fullscreen; picture-in-picture"
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
          title={`Preview ${project.title}`}
        />

        {/* Capa Fallback */}
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />

        {/* Botão Play central */}
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`${
              isSpotlight ? "w-16 h-16 sm:w-20 sm:h-20" : "w-13 h-13 sm:w-14 sm:h-14"
            } bg-accent/90 group-hover:bg-accent rounded-full flex items-center justify-center text-white backdrop-blur-sm shadow-2xl group-hover:scale-105 transition-transform`}
          >
            <Play size={isSpotlight ? 24 : 18} className="ml-0.5 fill-current" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 bg-transparent relative selection:bg-accent selection:text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Cabeçalho da Seção */}
        <div className="mb-8 sm:mb-10 text-left">
          <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.16em] text-accent mb-3">
            {t("projects.section_tag")}
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-display font-bold tracking-[-0.03em] text-[#F8FAFC] leading-[1.06] text-balance">
            {t("projects.section_title")}
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal mt-3.5 max-w-2xl leading-relaxed">
            {activeFolderMeta.subtitle}
          </p>
        </div>

        {/* =========================================================================
            NAVEGAÇÃO POR 4 PASTAS REAIS (2x2 limpo no mobile, 4 colunas no desktop)
            Sem corte de texto e sem overflow horizontal
           ========================================================================= */}
        <div className="mb-10 sm:mb-12">
          <div
            role="tablist"
            aria-label={t("projects.section_tag")}
            data-folder-bar
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 p-2 rounded-2xl bg-[#1A1C23]/85 border border-white/10 backdrop-blur-md"
          >
            {folderTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFolder === tab.id;
              const count = allProjects.filter((p) => p.folder === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-folder-tab={isActive ? "active" : "inactive"}
                  onClick={() => setActiveFolder(tab.id)}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3.5 p-3.5 sm:p-4 rounded-xl text-left transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#121316] text-[#F8FAFC] border-accent/60 shadow-lg shadow-accent/10"
                      : "bg-transparent text-[#8A919E] hover:text-[#F8FAFC] hover:bg-white/[0.04] border-transparent"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-accent text-white shadow-sm"
                        : "bg-white/[0.05] text-[#8A919E]"
                    }`}
                  >
                    <Icon size={17} />
                  </div>

                  <div className="flex flex-col min-w-0">
                    <span className="font-display font-bold text-sm sm:text-[15px] tracking-[-0.02em] leading-snug break-words">
                      {tab.label}
                    </span>
                    <span className="text-[11px] font-mono font-medium uppercase tracking-[0.06em] text-accent/90 mt-0.5 leading-snug">
                      {tab.badge} · {String(count).padStart(2, "0")}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            ÁREA DE CONTEÚDO — CSS GRID RESPONSIVO (SEM CARROSSEL CORTANDO CARDS)
           ========================================================================= */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFolder}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {/* CASO 1: PASTA [Videoclipes] — DESTAQUE AMPLO 16:9 (1 COLUNA POR CLIPE) */}
            {activeFolder === "videoclipe" && folderProjects.length > 0 && (
              <div className="flex flex-col gap-8">
                {folderProjects.map((project, index) => (
                  <article
                    key={project.id}
                    className="w-full rounded-3xl bg-[#1A1C23] border border-white/10 p-5 sm:p-7 md:p-9 shadow-2xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.12em] text-accent">
                        {index === 0 ? t("projects.featured_label") : project.category}
                      </span>
                      <span className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E]">
                        {project.client}
                      </span>
                    </div>

                    {/* Player 16:9 ocupando toda a largura da área de conteúdo */}
                    {renderVideoPreview(project, true)}

                    {/* Informações completas abaixo sem qualquer corte de texto */}
                    <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                      <div className="lg:col-span-8">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-[-0.03em] leading-[1.08] text-[#F8FAFC] mb-3">
                          {project.title}
                        </h3>

                        <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                          {project.description}
                        </p>

                        <div className="border-l-2 border-accent pl-3.5 py-0.5 mb-4">
                          <p className="text-xs sm:text-sm font-sans font-medium text-[#F8FAFC] leading-relaxed">
                            {project.note}
                          </p>
                        </div>

                        <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed">
                          {project.tags.join(" · ")}
                        </p>
                      </div>

                      <div className="lg:col-span-4 flex lg:justify-end">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="w-full sm:w-auto px-6 py-3.5 bg-accent hover:bg-rose-600 text-white font-sans font-semibold rounded-full transition-all duration-200 inline-flex items-center justify-center gap-2.5 text-sm shadow-lg shadow-accent/25 cursor-pointer"
                        >
                          <Play size={15} className="fill-current" />
                          <span>{t("projects.watch")}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* CASO 2: PASTA COM 1 ITEM VERTICAL ([Receitas]) — LAYOUT EDITORIAL EQUILIBRADO */}
            {activeFolder !== "videoclipe" && folderProjects.length === 1 && (
              <article className="max-w-4xl mx-auto rounded-3xl bg-[#1A1C23] border border-white/10 p-5 sm:p-7 md:p-8 shadow-2xl grid grid-cols-1 md:grid-cols-[290px_1fr] gap-6 md:gap-8 items-center">
                <div className="w-full flex justify-center">
                  {renderVideoPreview(folderProjects[0])}
                </div>

                <div className="flex flex-col justify-between h-full py-1">
                  <div>
                    <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.1em] text-accent mb-2">
                      {folderProjects[0].category} ·{" "}
                      <span className="text-[#8A919E]">{folderProjects[0].client}</span>
                    </p>

                    <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-[-0.03em] leading-[1.1] text-[#F8FAFC] mb-3">
                      {folderProjects[0].title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                      {folderProjects[0].description}
                    </p>

                    <div className="border-l-2 border-accent pl-3.5 py-0.5 mb-4">
                      <p className="text-xs sm:text-sm font-sans font-medium text-[#F8FAFC] leading-relaxed">
                        {folderProjects[0].note}
                      </p>
                    </div>

                    <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed mb-6">
                      {folderProjects[0].tags.join(" · ")}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(folderProjects[0])}
                      className="inline-flex items-center gap-2.5 text-sm font-sans font-semibold text-[#F8FAFC] hover:text-accent transition-colors cursor-pointer group py-1"
                    >
                      <Play
                        size={14}
                        className="fill-current text-accent group-hover:scale-110 transition-transform"
                      />
                      <span>{t("projects.watch")}</span>
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* CASO 3: PASTAS COM 2+ VÍDEOS ([Vlogs de Viagem], [Anúncios & Curtos]) — CSS GRID RESPONSIVO */}
            {activeFolder !== "videoclipe" && folderProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {folderProjects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-3xl bg-[#1A1C23] border border-white/10 hover:border-white/20 transition-colors p-5 sm:p-6 md:p-7 shadow-2xl flex flex-col justify-between gap-6"
                  >
                    {/* Palco de mídia que preserva a proporção nativa (9:16 ou 16:9) sem distorcer */}
                    <div className="w-full rounded-2xl bg-[#121316]/80 border border-white/5 p-3 sm:p-4 flex items-center justify-center">
                      {renderVideoPreview(project)}
                    </div>

                    {/* Texto completo com quebra de linha natural (sem reticências) */}
                    <div className="flex flex-col flex-1 justify-between">
                      <div>
                        <p className="text-[11px] sm:text-xs font-mono font-medium uppercase tracking-[0.08em] text-accent mb-2 leading-relaxed">
                          {project.category}{" "}
                          <span className="text-neutral-600 mx-1">·</span>
                          <span className="text-[#8A919E]">{project.client}</span>
                        </p>

                        <h3 className="text-xl sm:text-2xl font-display font-bold tracking-[-0.03em] leading-[1.12] text-[#F8FAFC] mb-2.5">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#94A3B8] font-sans font-normal leading-relaxed mb-4">
                          {project.description}
                        </p>

                        <div className="border-l-2 border-accent pl-3 py-0.5 mb-4">
                          <p className="text-xs sm:text-[13px] font-sans font-medium text-[#F8FAFC] leading-relaxed">
                            {project.note}
                          </p>
                        </div>

                        <p className="text-[11px] font-mono font-medium uppercase tracking-[0.08em] text-[#8A919E] leading-relaxed mb-5">
                          {project.tags.join(" · ")}
                        </p>
                      </div>

                      <div className="pt-4 mt-auto border-t border-white/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 text-sm font-sans font-semibold text-[#F8FAFC] hover:text-accent transition-colors cursor-pointer group py-1"
                        >
                          <Play
                            size={14}
                            className="fill-current text-accent group-hover:scale-110 transition-transform"
                          />
                          <span>{t("projects.watch")}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* =========================================================================
          MODAL / LIGHTBOX DE VÍDEO (COM ÁUDIO EM ALTA QUALIDADE)
         ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />

            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="fixed top-4 right-4 md:top-8 md:right-8 w-11 h-11 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors z-[110] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={
                language === "pt"
                  ? "Fechar vídeo"
                  : language === "es"
                  ? "Cerrar video"
                  : "Close video"
              }
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full ${
                selectedProject.aspect === "vertical"
                  ? "max-w-xs sm:max-w-sm md:max-w-md"
                  : "max-w-5xl"
              } max-h-[92vh] flex flex-col items-center justify-center z-10`}
            >
              <div
                className={`relative overflow-hidden shadow-2xl flex justify-center bg-black ${
                  selectedProject.aspect === "vertical"
                    ? "w-auto max-w-full h-[62vh] sm:h-[72vh] max-h-[640px] aspect-[9/16] rounded-2xl mx-auto"
                    : "w-full aspect-video max-h-[72vh] rounded-xl md:rounded-2xl mx-auto"
                }`}
                style={{ aspectRatio: selectedProject.aspect === "vertical" ? "9/16" : "16/9" }}
              >
                <iframe
                  src={getEmbedModalUrl(selectedProject.videoUrl)}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  title={selectedProject.title}
                />
              </div>

              {/* Barra inferior do Modal */}
              <div
                data-dark-surface
                className="mt-4 w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-2 text-white"
              >
                <div className="text-center sm:text-left">
                  <h3 className="text-base font-bold font-display tracking-[-0.02em]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-sans text-slate-300 mt-0.5 leading-relaxed">
                    {selectedProject.note}
                  </p>
                </div>

                <a
                  href={`https://wa.me/5511954629657?text=${encodeURIComponent(
                    language === "pt"
                      ? `Olá Gui! Gostei muito do vídeo "${selectedProject.title}" e queria conversar sobre uma edição nesse estilo.`
                      : language === "es"
                      ? `¡Hola Gui! Me gustó mucho el video "${selectedProject.title}" y quería conversar sobre una edición en ese estilo.`
                      : `Hi Gui! I really liked "${selectedProject.title}" and would love to chat about an edit in a similar style.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-rose-600 rounded-full text-xs font-sans font-semibold transition-all shadow-lg shadow-accent/30"
                >
                  <MessageCircle size={15} />
                  <span>{t("floating.cta")}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
