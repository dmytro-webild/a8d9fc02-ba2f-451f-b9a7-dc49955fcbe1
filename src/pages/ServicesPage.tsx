import { useLanguage } from "@/context/useLanguage";
import { Link } from "react-router-dom";
import Media from "@/components/kit/Media";
import BlurReveal from "@/components/kit/BlurReveal";
import { ArrowRight, Check } from "lucide-react";

export default function ServicesPage() {
  const { t, lang } = useLanguage();

  const services = [
    {
      id: "architecture",
      num: "01",
      titleEn: "Architectural Design & Master Planning",
      titleSq: "Projektim Arkitektonik & Master Plani",
      subtitleEn: "Private Residencies, Alpine Villas & Commercial Structures",
      subtitleSq: "Rezidenca Private, Vila Alpine & Struktura Komerciale",
      descriptionEn: "We develop architectural concepts from initial site topography studies to full structural execution. Every building is conceived through proportional harmony, spatial continuity, and deep integration with its surrounding natural terrain.",
      descriptionSq: "Ne zhvillojmë koncepte arkitekonike nga studimi i topografisë deri te ekzekutimi i plotë. Çdo ndërtesë mekohet përmes harmonisë së proporcioneve dhe lidhjes me terrenin natyror.",
      featuresEn: [
        "Comprehensive Site Analysis & Environmental Solar Studies",
        "Schematic Design & 3D Spatial Visualization",
        "Full Construction Technical Draughting & Permitting",
        "General Structural & Mechanical Coordination"
      ],
      featuresSq: [
        "Analizë e Plotë e Lokacionit & Studimi i Dritës Diellore",
        "Dizajn Skematik & Vizualizim 3D Hapësinor",
        "Dokumentacion i Plotë i Ndërtimit & Lejet Nukleare",
        "Koordinim i Plotë me Inxhinierët Strukturalë"
      ],
      image: "https://img.b2bpic.net/free-photo/view-city-building-with-daylight-shadows_23-2149080237.jpg",
      imageAlt: "View of city building with daylight shadows",
    },
    {
      id: "interior",
      num: "02",
      titleEn: "Interior Architecture & Spatial Transformation",
      titleSq: "Arkitekturë Interieri & Transformim Hapësinor",
      subtitleEn: "Unencumbered Layouts, Custom Joinery & Mineral Textures",
      subtitleSq: "Hapësira të Qeta, Mobilje me Porosi & Tekstura Minerale",
      descriptionEn: "Our interior practice approaches spaces as complete sensory environments. We design unencumbered layouts with continuous micro-cement floors, custom smoked timber joinery, concealed architectural lighting, and tactile lime plaster surfaces.",
      descriptionSq: "Praktika jonë e interierit u qaset hapësirave si mjedise të plota shqisore. Projektojmë dysheme mikro-sementi, mobilje me lis të tymosur, ndriçim të fshehur dhe suva gëlqereje.",
      featuresEn: [
        "Spatial Layout Optimization & Flow Planning",
        "Bespoke Smoked Oak & Walnut Millwork Design",
        "Integrated Architectural Lighting & Shadow Concepts",
        "Curated Textile, Mineral & Metal Specification"
      ],
      featuresSq: [
        "Optimizimi i Hapësirës & Planifikimi i Qarkullimit",
        "Dizajn i Mobiljeve me Lis të Tymosur & Arre",
        "Ndriçim Arkitektonik i Fshehur & Koncepte Hijesh",
        "Përzgjedhje e Tekstileve, Mineraleve & Metaleve"
      ],
      image: "https://img.b2bpic.net/free-photo/modern-living-room-with-natural-light-plants_9975-134630.jpg",
      imageAlt: "Modern Living Room with Natural Light and Plants",
    },
    {
      id: "objects",
      num: "03",
      titleEn: "Bespoke Furniture & Spatial Objects",
      titleSq: "Mobilje me Porosi & Objekte Hapësinore",
      subtitleEn: "Limited Monolithic Editions Sculptered from Kosovo Basalt & Bronze",
      subtitleSq: "Seri të Limituara të Skulpturuara nga Gur Bazalti & Bronz",
      descriptionEn: "We design and fabricate limited editions of architectural furniture anchored by physical weight and geometric purity. Each object—from carved basalt low tables to patinated bronze lighting—is produced in collaboration with Kosovo master artisans.",
      descriptionSq: "Projektojmë dhe prodhojmë seri të limituara mobiljesh arkitektonike me peshë fizike dhe pastërti gjeometrike. Çdo objekt punohet në bashkëpunim me zejtarët e Kosovës.",
      featuresEn: [
        "Limited Series Numbered Furniture Commissions",
        "Solid Kosovo Basalt Stone Carving",
        "Patinated Cast Bronze Architectural Hardware",
        "Mortise & Tenon Joinery without Mechanical Fasteners"
      ],
      featuresSq: [
        "Koleksione Mobiljesh të Limituara me Numër",
        "Skulpturim i Gurit të Bazaltit të Kosovës",
        "Detaje Prej Bronzi të Patinuar për Arkitekturë",
        "Montim Me Dru Masiv Pa Vida të Dukshme"
      ],
      image: "https://images.pexels.com/photos/1179863/pexels-photo-1179863.jpeg?auto=compress&cs=tinysrgb&w=1600",
      imageAlt: "minimalist stone furniture coffee table solid basalt sculpted object museum exhibition studio",
    },
    {
      id: "restoration",
      num: "04",
      titleEn: "Heritage Restoration & Adaptive Reuse",
      titleSq: "Restaurim Trashëgimie & Ri-përdorim",
      subtitleEn: "Consolidating Historic Stone Masonry with Minimalist Interventions",
      subtitleSq: "Restaurim Gurësh Historikë me Intervenime Minimaliste",
      descriptionEn: "Respecting cultural memory in Prizren and Prishtina, we restore Ottoman-era masonry using traditional lime mortars while inserting precise minimalist glass and weathered steel elements for modern functionality.",
      descriptionSq: "Duke respektuar kujtesën kulturore në Prizren dhe Prishtinë, ne restaurojmë ndërtesat historike me mortajë gëlqereje natyrore dhe ndërhyjmë me pavilion xhami dhe çeliku.",
      featuresEn: [
        "Historical River Stone & Brick Consolidation",
        "Natural Lime Mortar & Plaster Restoration",
        "Structural Glass & Weathered Steel Pavilion Integration",
        "Cultural Heritage Adaptive Reuse Planning"
      ],
      featuresSq: [
        "Konsolidim i Gurit Historik të Lumit & Tullave",
        "Restaurim me Mortajë Gëlqereje Natyrore",
        "Integrim i Pavilionit të Xhamit & Çelikut Corten",
        "Planifikim i Ri-përdorimit të Ndërtesave Historike"
      ],
      image: "photo://minimalist historical stone courtyard architecture glass pavilion steel restoration prizren",
      imageAlt: "DISENO STUDIO Heritage Restoration Service",
    },
  ];

  const processSteps = [
    {
      step: "01",
      titleEn: "Analysis & Topography",
      titleSq: "Analiza & Topografia",
      descEn: "We begin with rigorous site studies, sunlight mapping, orientation, and understanding the client's functional patterns.",
      descSq: "E nisim me studime të lokacionit, hartën e dritës, orientimin dhe kuptimin e nevojave të klientit."
    },
    {
      step: "02",
      titleEn: "Spatial Concept & Daylight",
      titleSq: "Koncepti Hapësinor & Drita",
      descEn: "Developing 3D models and hand sketches exploring spatial hierarchy, volume proportions, and daylight penetration.",
      descSq: "Zhvillimi i modeleve 3D dhe skicave me dorë që hulumtojnë hierarkinë hapësinore dhe depërtimin e dritës."
    },
    {
      step: "03",
      titleEn: "Material Selection",
      titleSq: "Përzgjedhja e Materialeve",
      descEn: "Curating raw basalt stones, smoked timbers, custom metals, and line plasters from our Prishtina material library.",
      descSq: "Përzgjedhja e gurëve bazalt, drurëve të tymosur dhe suvasë në bibliotekën tonë të materialeve."
    },
    {
      step: "04",
      titleEn: "Execution & Craft",
      titleSq: "Ekzekutimi & Zejtaria",
      descEn: "Direct on-site architectural administration collaborating with master stonecutters and craftsmen for exact detailing.",
      descSq: "Supervizim i drejtpërdrejtë në ndërtim me zejtarët e gurit për zbatimin e saktë të çdo detaji."
    }
  ];

  return (
    <div className="pb-[var(--section-space)] space-y-20">
      {/* Page Header */}
      <section className="w-[var(--container)] mx-auto space-y-6 pt-8 border-b border-white/10 pb-12">
        <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground">
          <span className="w-8 h-[1px] bg-foreground/40" />
          <span>DISENO STUDIO • SERVICES</span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-light text-foreground tracking-tight">
          {t("Architectural Disciplines", "Disiplinat Arkitektonike")}
        </h1>

        <p className="font-serif text-xl md:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
          {t(
            "From ground-up private residences to bespoke furniture fabrication and heritage restorations.",
            "Nga projektimi i rezidencave private deri te prodhimi i mobiljeve dhe restaurimi i trashëgimisë."
          )}
        </p>
      </section>

      {/* Services Detailed List */}
      <section className="w-[var(--container)] mx-auto space-y-24">
        {services.map((item, idx) => (
          <BlurReveal key={item.id} delay={idx * 0.1}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center border-b border-white/10 pb-20">
              {/* Text Side */}
              <div className={`lg:col-span-6 space-y-6 ${idx % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
                  <span>{item.num}</span>
                  <span>•</span>
                  <span>{t(item.subtitleEn, item.subtitleSq)}</span>
                </div>

                <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground leading-tight">
                  {t(item.titleEn, item.titleSq)}
                </h2>

                <p className="font-serif text-lg text-muted-foreground leading-relaxed font-light">
                  {t(item.descriptionEn, item.descriptionSq)}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-3 pt-2 text-xs font-sans uppercase tracking-[0.12em] text-foreground/80">
                  {(lang === "sq" ? item.featuresSq : item.featuresEn).map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-3">
                      <Check className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Link to="/contact" className="btn-primary">
                    <span>{t("Inquire for Service", "Kërkoni këtë Shërbim")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Image Side */}
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}>
                <div className="aspect-[4/3] overflow-hidden border border-white/10 bg-[#121110]">
                  <Media
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover filter contrast-[1.02]"
                  />
                </div>
              </div>
            </div>
          </BlurReveal>
        ))}
      </section>

      {/* Architectural Methodology / Process */}
      <section className="w-[var(--container)] mx-auto space-y-16 border-t border-white/10 pt-16">
        <div className="space-y-3 max-w-2xl border-b border-white/10 pb-8">
          <span className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
            {t("Methodology", "Metodologjia")}
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground">
            {t("The Architectural Process", "Procesi Arkitektonik")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, idx) => (
            <BlurReveal key={idx} delay={idx * 0.1}>
              <div className="border border-white/10 p-8 space-y-6 bg-[#121110] h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="font-sans text-xs tracking-[0.25em] text-muted-foreground uppercase font-semibold">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-foreground">
                    {t(step.titleEn, step.titleSq)}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
                    {t(step.descEn, step.descSq)}
                  </p>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </section>

      {/* Contact Prompt */}
      <section className="w-[var(--container)] mx-auto text-center border-t border-white/10 pt-16">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="font-serif text-3xl font-light text-foreground">
            {t("Discuss Your Architectural Vision", "Bisedoni Vizionin tuaj Arkitektonik")}
          </h3>
          <p className="font-sans text-xs text-muted-foreground uppercase tracking-widest">
            {t("Prishtina Atelier • DISENO STUDIO", "Atelier i Prishtinës • DISENO STUDIO")}
          </p>
          <div className="flex justify-center pt-2">
            <Link to="/contact" className="btn-primary">
              <span>{t("Initiate Project Inquiry", "Nisni Kërkesën për Projekt")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
