import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/useLanguage";
import { PROJECTS, type Project } from "@/data/projectsData";
import ProjectModal from "@/components/ProjectModal";
import Media from "@/components/kit/Media";
import { ArrowRight, ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HomePage() {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroSlides = [
    {
      image: "https://img.b2bpic.net/free-photo/beautiful-scene-road-trip-san-sebastian_23-2149121140.jpg",
      alt: "Beautiful scene of road trip in san sebastian",
      titleEn: "Permanence, Light & Tactile Essentialism",
      titleSq: "Qëndrueshmëri, Dritë dhe Esencializëm Hapësinor",
      subEn: "Kulla e Gurit Residence • Rugova Mountains",
      subSq: "Residenca Kulla e Gurit • Malet e Rugovës",
    },
    {
      image: "https://img.b2bpic.net/free-photo/art-gallery-with-abstract-paintings_23-2151984818.jpg",
      alt: "Art gallery with abstract paintings",
      titleEn: "Refined Spatial Tranquility in Central Prishtina",
      titleSq: "Qetësi Hapësinore e Rafinuar në Qendër të Prishtinës",
      subEn: "Atelier Loft • Prishtina",
      subSq: "Atelier Loft • Prishtinë",
    },
    {
      image: "https://img.b2bpic.net/free-photo/snow-covered-houses_198169-209.jpg",
      alt: "Snow Covered Houses",
      titleEn: "Monolithic Dwellings Integrated into Mountain Slopes",
      titleSq: "Vendbanime Monolitike të Integruara në Male",
      subEn: "Sanctuary Villa • Brezovica",
      subSq: "Sanctuary Villa • Brezovicë",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <>
      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pb-12 overflow-hidden">
        {/* Background Slide Image */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === heroIndex ? "opacity-35 scale-105" : "opacity-0 scale-100"
              } transition-transform duration-[8000ms]`}
            >
              <Media
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover filter contrast-[1.05]"
              />
            </div>
          ))}
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c] via-[#0d0c0c]/80 to-[#0d0c0c]/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-[var(--container)] mx-auto pt-16 md:pt-24 flex-grow flex flex-col justify-center">
          <div className="space-y-6 max-w-4xl">
            {/* Tag */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EXPO_OUT }}
              className="flex items-center space-x-3 text-xs font-mono tracking-[0.25em] uppercase text-muted-foreground"
            >
              <span className="w-8 h-[1px] bg-foreground/40" />
              <span>DISENO STUDIO • PRISHTINA, KOSOVO</span>
            </motion.div>

            {/* Title */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-foreground tracking-tight leading-[1.05]">
              {t(heroSlides[heroIndex].titleEn, heroSlides[heroIndex].titleSq)}
            </h1>

            {/* Subtitle */}
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground pt-1">
              {t(heroSlides[heroIndex].subEn, heroSlides[heroIndex].subSq)}
            </p>

            {/* Buttons */}
            <div className="pt-6 flex flex-wrap items-center gap-6">
              <Link to="/projects" className="btn-primary">
                <span>{t("Explore Projects", "Eksploro Projektet")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/studio" className="btn-secondary">
                <span>{t("Practice Philosophy", "Filozofia e Studios")}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Bottom Bar */}
        <div className="relative z-10 w-[var(--container)] mx-auto pt-10 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground gap-4">
          <div className="flex items-center space-x-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className={`h-1 transition-all duration-300 ${
                  i === heroIndex ? "w-8 bg-foreground" : "w-3 bg-white/20"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center space-x-2 text-foreground/70">
            <span>{t("Scroll to Discover", "Eci më poshtë për të zbuluar")}</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ─── STATEMENT / PHILOSOPHY PREVIEW ─── */}
      <section className="py-[var(--section-space)] text-foreground">
        <div className="w-[var(--container)] mx-auto">
          <div className="kit-glass p-[1.5rem] lg:p-[clamp(2rem,3.5vw,3.5rem)] space-y-12">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground">
              <span className="w-6 h-[1px] bg-white/30" />
              <span>{t("Practice Ethos", "Etimologjia e Studios")}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-8 space-y-6">
                <h2 className="font-serif text-3xl md:text-5xl text-foreground font-light leading-snug">
                  {t(
                    "Architecture is not merely about geometric form, but about spatial tranquility, raw materiality, and how natural light shapes our daily sense of being.",
                    "Arkitektura nuk është thjesht formë gjeometrike, por qetësi hapësinore, materialitet natyror dhe mënyra se si drita formëson ndjesinë tonë të përditshme."
                  )}
                </h2>
              </div>
              <div className="lg:col-span-4 space-y-6 border-l border-white/10 pl-0 lg:pl-8">
                <p className="font-mono text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
                  {t(
                    "Based in Prishtina, DISENO STUDIO approaches every project through rigorous restraint, timeless craftsmanship, and deep respect for local topography.",
                    "Me bazë në Prishtinë, DISENO STUDIO i qaset çdo projekti me disiplinë të rreptë, zejtari të përhershme dhe respekt të thellë për topografinë lokale."
                  )}
                </p>
                <div>
                  <Link to="/studio" className="btn-link">
                    <span>{t("Read Monograph Statement", "Lexo Deklaratën e Monografisë")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Marquee Word Band */}
            <div className="pt-8 border-t border-white/10 overflow-hidden">
              <div className="flex w-max space-x-12 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground/60 animate-marquee">
                <span>PERMANENCE</span>
                <span>•</span>
                <span>SPATIAL TRANQUILITY</span>
                <span>•</span>
                <span>RAW MATERIALITY</span>
                <span>•</span>
                <span>TIMELESS CRAFTSMANSHIP</span>
                <span>•</span>
                <span>PERMANENCE</span>
                <span>•</span>
                <span>SPATIAL TRANQUILITY</span>
                <span>•</span>
                <span>RAW MATERIALITY</span>
                <span>•</span>
                <span>TIMELESS CRAFTSMANSHIP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS EDITORIAL GRID ─── */}
      <section className="py-[var(--section-space)] text-foreground">
        <div className="w-[var(--container)] mx-auto space-y-12">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
            <div className="space-y-3">
              <span className="font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground">
                {t("Selected Archive", "Arkiva e Përzgjedhur")}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
                {t("Selected Works", "Punë të Përzgjedhura")}
              </h2>
            </div>
            <Link to="/projects" className="btn-secondary">
              <span>{t("View All Projects", "Shiko të Gjitha Projektet")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Editorial Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {featuredProjects.map((project) => {
              const categoryLabel = lang === "sq" ? project.categoryLabelSq : project.categoryLabelEn;
              const location = lang === "sq" ? project.locationSq : project.locationEn;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer kit-card p-6 space-y-5 transition-all duration-300 hover:border-white/30"
                >
                  {/* Project Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0d0c0c] border border-white/10">
                    <Media
                      src={project.heroImage}
                      alt={project.heroImageAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter contrast-[1.02]"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                    <div className="absolute top-4 left-4 bg-[#0d0c0c]/90 backdrop-blur-md px-3 py-1 border border-white/15 font-mono text-[10px] tracking-[0.2em] uppercase text-foreground">
                      {categoryLabel}
                    </div>
                  </div>

                  {/* Project Meta & Title */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground">
                      <span>{location}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl font-light text-foreground group-hover:text-white transition-colors flex items-center justify-between">
                      <span>{project.title}</span>
                      <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-muted-foreground" />
                    </h3>
                    <p className="font-serif text-sm italic text-muted-foreground line-clamp-2">
                      {lang === "sq" ? project.summarySq : project.summaryEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── PRACTICE PILLARS / SERVICES PREVIEW ─── */}
      <section className="py-[var(--section-space)] text-foreground">
        <div className="w-[var(--container)] mx-auto space-y-12">
          <div className="space-y-3 max-w-2xl border-b border-white/10 pb-8">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground">
              {t("Disciplines", "Disiplinat")}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
              {t("Architectural Services", "Shërbimet Arkitektonike")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                titleEn: "Architectural Design",
                titleSq: "Projektim Arkitektonik",
                descEn: "Bespoke residential villas, commercial structures, and institutional master plans designed for architectural permanence.",
                descSq: "Rezidenca banimi, ndërtesa komerciale dhe plene master të projektuara për qëndrueshmëri.",
              },
              {
                num: "02",
                titleEn: "Interior Architecture",
                titleSq: "Arkitekturë Interieri",
                descEn: "Comprehensive spatial transformations emphasizing unencumbered layouts, custom joinery, and tactile materiality.",
                descSq: "Transformime hapësinore me mobilje me porosi, suva natyrore dhe materialitet taktil.",
              },
              {
                num: "03",
                titleEn: "Bespoke Spatial Objects",
                titleSq: "Objekte & Mobilje",
                descEn: "Limited furniture series sculpted from local Kosovo basalt stone, patinated bronze, and scorched solid timbers.",
                descSq: "Koleksione mobiljesh të skulpturuara nga gur bazalti lokal, bronz dhe dru i djegur.",
              },
              {
                num: "04",
                titleEn: "Restoration & Adaptive Reuse",
                titleSq: "Restaurim & Trashëgimi",
                descEn: "Sensitive interventions restoring historic Kosovo masonry and integrating contemporary minimalist pavilions.",
                descSq: "Intervenime delikate që restaurojnë ndërtesat historike dhe integrojnë pavilion modern.",
              },
            ].map((service, idx) => (
              <div key={idx} className="kit-card p-8 space-y-6 h-full flex flex-col justify-between hover:border-white/30 transition-colors">
                <div className="space-y-4">
                  <span className="font-mono text-xs tracking-[0.25em] text-muted-foreground uppercase">
                    {service.num}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-foreground">
                    {t(service.titleEn, service.titleSq)}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
                    {t(service.descEn, service.descSq)}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <Link to="/services" className="btn-link text-[10px]">
                    <span>{t("Learn More", "Mëso Më Shumë")}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT CALLOUT ─── */}
      <section className="py-[var(--section-space)] text-foreground">
        <div className="w-[var(--container)] mx-auto">
          <div className="kit-glass p-[2rem] lg:p-[clamp(2.5rem,4vw,4.5rem)] text-center space-y-8 max-w-4xl mx-auto">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground">
              {t("Initiate Dialogue", "Nisni Dialogun")}
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-foreground leading-tight">
              {t(
                "Crafting spatial refuges with timeless architectural restraint.",
                "Krijojmë strehë hapësinore me disiplinë të përhershme arkitektonike."
              )}
            </h2>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-[0.2em]">
              {t("Prishtina Atelier • Rruga Luan Haradinaj 45", "Atelier i Prishtinës • Rruga Luan Haradinaj 45")}
            </p>
            <div className="pt-4 flex justify-center">
              <Link to="/contact" className="btn-primary">
                <span>{t("Schedule Architectural Consultation", "Caktoni Konsultim Arkitektonik")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
