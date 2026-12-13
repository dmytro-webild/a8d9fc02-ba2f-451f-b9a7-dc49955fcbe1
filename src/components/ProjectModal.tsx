import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/useLanguage";
import type { Project } from "@/data/projectsData";
import { X, ArrowRight, MapPin, Calendar, Layers, User, Camera } from "lucide-react";
import Media from "@/components/kit/Media";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const categoryLabel = lang === "sq" ? project.categoryLabelSq : project.categoryLabelEn;
  const location = lang === "sq" ? project.locationSq : project.locationEn;
  const client = lang === "sq" ? project.clientSq : project.clientEn;
  const descriptions = lang === "sq" ? project.descriptionSq : project.descriptionEn;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl overflow-y-auto animate-fadeIn">
      {/* Top action bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 bg-[#0d0c0c]/80 border-b border-white/10 backdrop-blur-md">
        <div className="flex items-center space-x-4 text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
          <span>DISENO STUDIO</span>
          <span>/</span>
          <span className="text-foreground">{project.title}</span>
        </div>

        <div className="flex items-center space-x-6">
          <Link
            to={`/projects/${project.id}`}
            className="text-xs font-sans tracking-[0.2em] uppercase text-foreground hover:text-white flex items-center space-x-1 border border-white/20 px-3 py-1.5 transition-colors"
          >
            <span>{t("Full Page", "Faqja e Plotë")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 text-muted-foreground hover:text-foreground focus:outline-none border border-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full max-w-6xl mx-auto px-6 pt-28 pb-20 space-y-16">
        {/* Header Title */}
        <div className="space-y-4 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-4 text-xs font-sans uppercase tracking-[0.2em] text-muted-foreground">
            <span className="text-foreground">{categoryLabel}</span>
            <span>•</span>
            <span>{project.year}</span>
            <span>•</span>
            <span>{location}</span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl text-foreground font-light tracking-tight">
            {project.title}
          </h2>
          <p className="font-serif text-xl italic text-muted-foreground max-w-3xl leading-relaxed">
            {lang === "sq" ? project.summarySq : project.summaryEn}
          </p>
        </div>

        {/* Hero Image */}
        <div className="w-full aspect-[16/9] overflow-hidden border border-white/10 bg-[#121110]">
          <Media
            src={project.heroImage}
            className="w-full h-full object-cover"
            alt={project.heroImageAlt}
          />
        </div>

        {/* Specifications & Concept Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
          {/* Metadata Specs Sidebar */}
          <div className="lg:col-span-4 space-y-8 border-r border-white/10 pr-0 lg:pr-8">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Project Details", "Detajet e Projektit")}
            </h3>

            <div className="space-y-5 text-xs font-sans tracking-[0.1em] uppercase">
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

            {/* Architectural Specifications */}
            {project.specs.length > 0 && (
              <div className="pt-6 space-y-4">
                <h4 className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-2">
                  {t("Technical Specifications", "Specifikimet Teknike")}
                </h4>
                <div className="space-y-3">
                  {project.specs.map((spec, idx) => (
                    <div key={idx} className="space-y-0.5">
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

          {/* Architectural Narrative Description */}
          <div className="lg:col-span-8 space-y-6">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Design Concept", "Koncepti i Dizajnit")}
            </h3>
            <div className="space-y-6 text-foreground font-serif text-lg md:text-xl leading-relaxed font-light">
              {descriptions.filter(Boolean).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Images */}
        {project.gallery.length > 0 && (
          <div className="space-y-12 pt-8 border-t border-white/10">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
              {t("Architectural Photography Gallery", "Galeria e Fotografive Arkitektonike")}
            </h3>
            <div className="space-y-12">
              {project.gallery.map((img, idx) => (
                <figure key={idx} className="space-y-3">
                  <div className="overflow-hidden border border-white/10 bg-[#121110]">
                    <Media
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto object-cover max-h-[80vh]"
                    />
                  </div>
                  {(img.captionEn || img.captionSq) && (
                    <figcaption className="text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground font-light italic">
                      {lang === "sq" ? img.captionSq : img.captionEn}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
