import { useState } from "react";
import { useLanguage } from "@/context/useLanguage";
import { PROJECTS, type Project } from "@/data/projectsData";
import ProjectModal from "@/components/ProjectModal";
import Media from "@/components/kit/Media";
import { Grid, List as ListIcon, ArrowRight, Filter } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

type CategoryFilter = "all" | "residential" | "commercial" | "interior" | "product" | "restoration";

export default function ProjectsPage() {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { id: CategoryFilter; labelEn: string; labelSq: string }[] = [
    { id: "all", labelEn: "All Works", labelSq: "Të Gjitha" },
    { id: "residential", labelEn: "Residential", labelSq: "Banim" },
    { id: "commercial", labelEn: "Commercial", labelSq: "Komerciale" },
    { id: "interior", labelEn: "Interior", labelSq: "Interier" },
    { id: "product", labelEn: "Objects & Furniture", labelSq: "Mobilje & Objekte" },
    { id: "restoration", labelEn: "Restoration", labelSq: "Restaurim" },
  ];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === "all") return true;
    return p.category === activeCategory;
  });

  return (
    <div className="pb-[var(--section-space)] space-y-16">
      {/* Header */}
      <section className="w-[var(--container)] mx-auto space-y-6 pt-8 border-b border-white/10 pb-12">
        <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground">
          <span className="w-8 h-[1px] bg-foreground/40" />
          <span>DISENO STUDIO • PRISHTINA</span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-light text-foreground tracking-tight">
          {t("Architectural Works", "Punimet Arkitektonike")}
        </h1>

        <p className="font-serif text-lg md:text-xl italic text-muted-foreground max-w-2xl leading-relaxed">
          {t(
            "A comprehensive index of built residential residences, commercial structures, interior transformations, and spatial object editions.",
            "Një indeks i plotë i ndërtesave private, strukturave komerciale, interiereve dhe edicioneve të mobiljeve të skulpturuara."
          )}
        </p>
      </section>

      {/* Filter and View Controls Bar */}
      <section className="w-[var(--container)] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4 border-b border-white/10">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground mr-2 hidden lg:inline-flex items-center space-x-1">
            <Filter className="w-3.5 h-3.5" />
            <span>{t("Filter:", "Filtro:")}</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs font-sans tracking-[0.15em] uppercase px-3.5 py-1.5 transition-all duration-200 border ${
                activeCategory === cat.id
                  ? "bg-foreground text-background font-semibold border-foreground"
                  : "bg-transparent text-muted-foreground border-white/15 hover:border-white/40 hover:text-foreground"
              }`}
            >
              {t(cat.labelEn, cat.labelSq)}
            </button>
          ))}
        </div>

        {/* View Switcher (Grid vs List) */}
        <div className="flex items-center space-x-2 text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center space-x-1 px-3 py-1.5 border transition-colors ${
              viewMode === "grid"
                ? "border-foreground text-foreground font-semibold"
                : "border-white/15 text-muted-foreground hover:text-foreground"
            }`}
            title="Grid View"
          >
            <Grid className="w-3.5 h-3.5" />
            <span>{t("Grid", "Rrjetë")}</span>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center space-x-1 px-3 py-1.5 border transition-colors ${
              viewMode === "list"
                ? "border-foreground text-foreground font-semibold"
                : "border-white/15 text-muted-foreground hover:text-foreground"
            }`}
            title="List View"
          >
            <ListIcon className="w-3.5 h-3.5" />
            <span>{t("Index", "Lista")}</span>
          </button>
        </div>
      </section>

      {/* Projects Display Container */}
      <section className="w-[var(--container)] mx-auto">
        {viewMode === "grid" ? (
          /* GRID VIEW */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project, idx) => {
              const categoryLabel = lang === "sq" ? project.categoryLabelSq : project.categoryLabelEn;
              const location = lang === "sq" ? project.locationSq : project.locationEn;
              return (
                <BlurReveal key={project.id} delay={idx * 0.1}>
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer space-y-4 border border-white/10 p-4 bg-[#121110] hover:border-white/30 transition-all duration-300"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                      <Media
                        src={project.heroImage}
                        alt={project.heroImageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 bg-[#0d0c0c]/90 px-2.5 py-1 text-[10px] font-sans tracking-[0.2em] uppercase text-foreground border border-white/10">
                        {categoryLabel}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-[11px] font-sans tracking-[0.15em] uppercase text-muted-foreground">
                        <span>{location}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="font-serif text-2xl font-light text-foreground group-hover:text-white transition-colors flex items-center justify-between">
                        <span>{project.title}</span>
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-muted-foreground" />
                      </h3>
                      <p className="font-serif text-xs italic text-muted-foreground line-clamp-2">
                        {lang === "sq" ? project.summarySq : project.summaryEn}
                      </p>
                    </div>
                  </div>
                </BlurReveal>
              );
            })}
          </div>
        ) : (
          /* LIST / ARCHIVE TABLE VIEW */
          <div className="border border-white/10 divide-y divide-white/10 bg-[#11100f]">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground font-semibold bg-[#0d0c0c]">
              <div className="col-span-5 md:col-span-4">{t("Project Title", "Titulli i Projektit")}</div>
              <div className="col-span-4 md:col-span-3">{t("Category", "Kategoria")}</div>
              <div className="hidden md:block col-span-3">{t("Location", "Lokacioni")}</div>
              <div className="col-span-3 md:col-span-2 text-right">{t("Year", "Viti")}</div>
            </div>

            {/* Rows */}
            {filteredProjects.map((project) => {
              const categoryLabel = lang === "sq" ? project.categoryLabelSq : project.categoryLabelEn;
              const location = lang === "sq" ? project.locationSq : project.locationEn;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-white/5 cursor-pointer transition-colors group"
                >
                  <div className="col-span-5 md:col-span-4 space-y-0.5">
                    <span className="font-serif text-lg md:text-xl font-light text-foreground group-hover:text-white transition-colors block">
                      {project.title}
                    </span>
                  </div>
                  <div className="col-span-4 md:col-span-3 text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground">
                    {categoryLabel}
                  </div>
                  <div className="hidden md:block col-span-3 text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground">
                    {location}
                  </div>
                  <div className="col-span-3 md:col-span-2 text-right text-xs font-sans tracking-[0.15em] uppercase text-foreground flex items-center justify-end space-x-2">
                    <span>{project.year}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 space-y-4">
            <p className="font-serif text-2xl italic text-muted-foreground">
              {t("No projects found in this category.", "Nuk u gjetën projekte në këtë kategori.")}
            </p>
            <button
              onClick={() => setActiveCategory("all")}
              className="btn-secondary"
            >
              <span>{t("Reset Filter", "Rikthe Filtrat")}</span>
            </button>
          </div>
        )}
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
