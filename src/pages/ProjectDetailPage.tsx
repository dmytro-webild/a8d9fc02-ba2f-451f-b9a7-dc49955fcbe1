import { useParams, Link, useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/useLanguage";
import { PROJECTS } from "@/data/projectsData";
import Media from "@/components/kit/Media";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Layers, User, Camera } from "lucide-react";
import BlurReveal from "@/components/kit/BlurReveal";

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();

  const projectIndex = PROJECTS.findIndex((p) => p.id === id || p.slug === id);
  const project = PROJECTS[projectIndex];

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-6 text-center px-4">
        <h1 className="font-serif text-4xl text-foreground">
          {t("Project Not Found", "Projekti nuk u gjet")}
        </h1>
        <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
          {t("The requested architectural project could not be located in our archive.", "Projekti i kërkuar nuk ekziston në arkivin tonë.")}
        </p>
        <Link to="/projects" className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>{t("Return to Projects Archive", "Kthehu te Arkiva e Projekteve")}</span>
        </Link>
      </div>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  const categoryLabel = lang === "sq" ? project.categoryLabelSq : project.categoryLabelEn;
  const location = lang === "sq" ? project.locationSq : project.locationEn;
  const client = lang === "sq" ? project.clientSq : project.clientEn;
  const descriptions = lang === "sq" ? project.descriptionSq : project.descriptionEn;

  return (
    <div className="pb-[var(--section-space)] space-y-16">
      {/* Top Breadcrumb & Navigation Back Bar */}
      <section className="w-[var(--container)] mx-auto pt-6 flex items-center justify-between border-b border-white/10 pb-6 text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("Back to Archive", "Kthehu te Arkiva")}</span>
        </button>
        <div className="flex items-center space-x-2">
          <span>{categoryLabel}</span>
          <span>•</span>
          <span>{project.year}</span>
        </div>
      </section>

      {/* Hero Header Title */}
      <section className="w-[var(--container)] mx-auto space-y-6">
        <BlurReveal>
          <div className="space-y-4">
            <span className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
              {location}
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-foreground tracking-tight leading-[1.05]">
              {project.title}
            </h1>
            <p className="font-serif text-xl md:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
              {lang === "sq" ? project.summarySq : project.summaryEn}
            </p>
          </div>
        </BlurReveal>
      </section>

      {/* Full-width Main Hero Image */}
      <section className="w-[var(--container)] mx-auto">
        <div className="w-full aspect-[16/9] overflow-hidden border border-white/10 bg-[#121110]">
          <Media
            src={project.heroImage}
            alt={project.heroImageAlt}
            className="w-full h-full object-cover filter contrast-[1.02]"
          />
        </div>
      </section>

      {/* Content & Specs Two-Column Grid */}
      <section className="w-[var(--container)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8">
          {/* Metadata Specs Sidebar */}
          <div className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-r border-white/10 pt-8 lg:pt-0 pr-0 lg:pr-12">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Project Details", "Detajet e Projektit")}
            </h3>

            <div className="space-y-6 text-xs font-sans tracking-[0.1em] uppercase">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground block text-[10px] tracking-widest">{t("Location", "Lokacioni")}</span>
                  <span className="text-foreground font-medium">{location}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Calendar className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground block text-[10px] tracking-widest">{t("Year", "Viti")}</span>
                  <span className="text-foreground font-medium">{project.year}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Layers className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground block text-[10px] tracking-widest">{t("Area", "Sipërfaqja")}</span>
                  <span className="text-foreground font-medium">{project.area}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <User className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground block text-[10px] tracking-widest">{t("Client", "Klienti")}</span>
                  <span className="text-foreground font-medium">{client}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Camera className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <span className="text-muted-foreground block text-[10px] tracking-widest">{t("Photography", "Fotografia")}</span>
                  <span className="text-foreground font-medium">{project.photographer}</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            {project.specs.length > 0 && (
              <div className="pt-6 space-y-4 border-t border-white/10">
                <h4 className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground font-semibold">
                  {t("Technical Specifications", "Specifikimet Teknike")}
                </h4>
                <div className="space-y-4">
                  {project.specs.map((spec, idx) => (
                    <div key={idx} className="space-y-1">
                      <span className="text-[10px] font-sans uppercase tracking-widest text-muted-foreground block">
                        {lang === "sq" ? spec.labelSq : spec.labelEn}
                      </span>
                      <span className="text-xs font-sans text-foreground">
                        {lang === "sq" ? spec.valueSq : spec.valueEn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Narrative Concept */}
          <div className="lg:col-span-8 space-y-8">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Architectural Philosophy & Concept", "Filozofia Arkitektonike & Koncepti")}
            </h3>
            <div className="space-y-6 text-foreground font-serif text-xl md:text-2xl leading-relaxed font-light">
              {descriptions.filter(Boolean).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photography Gallery */}
      {project.gallery.length > 0 && (
        <section className="w-[var(--container)] mx-auto space-y-16 pt-12 border-t border-white/10">
          <div className="space-y-2">
            <span className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
              {t("Spatial Documentation", "Dokumentimi Hapësinor")}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-light text-foreground">
              {t("Architectural Gallery", "Galeria Arkitektonike")}
            </h3>
          </div>

          <div className="space-y-16">
            {project.gallery.map((img, idx) => (
              <BlurReveal key={idx} delay={idx * 0.1}>
                <figure className="space-y-4">
                  <div className="overflow-hidden border border-white/10 bg-[#121110]">
                    <Media
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto object-cover max-h-[85vh]"
                    />
                  </div>
                  {(img.captionEn || img.captionSq) && (
                    <figcaption className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground font-light italic">
                      {lang === "sq" ? img.captionSq : img.captionEn}
                    </figcaption>
                  )}
                </figure>
              </BlurReveal>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Project Navigation Bar */}
      <section className="w-[var(--container)] mx-auto pt-16 border-t border-white/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Link
            to={`/projects/${prevProject.id}`}
            className="group p-6 border border-white/10 bg-[#121110] hover:border-white/30 transition-colors space-y-2"
          >
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-muted-foreground flex items-center space-x-1">
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              <span>{t("Previous Project", "Projekti i Mëparshëm")}</span>
            </span>
            <h4 className="font-serif text-xl text-foreground font-light group-hover:text-white transition-colors">
              {prevProject.title}
            </h4>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="group p-6 border border-white/10 bg-[#121110] hover:border-white/30 transition-colors space-y-2 text-right"
          >
            <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-muted-foreground flex items-center justify-end space-x-1">
              <span>{t("Next Project", "Projekti i Radhës")}</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </span>
            <h4 className="font-serif text-xl text-foreground font-light group-hover:text-white transition-colors">
              {nextProject.title}
            </h4>
          </Link>
        </div>
      </section>
    </div>
  );
}
