import { useLanguage } from "@/context/useLanguage";
import Media from "@/components/kit/Media";
import BlurReveal from "@/components/kit/BlurReveal";
import { ArrowUpRight } from "lucide-react";

export default function StudioPage() {
  const { t } = useLanguage();

  const leadership = [
    {
      name: "Artan Kelmendi",
      roleEn: "Founder & Principal Architect",
      roleSq: "Themelues & Arkitekt Kryesor",
      bioEn: "Trained in Switzerland and Prishtina, Artan founded DISENO STUDIO with a commitment to architectural essentialism, structural permanence, and raw natural materiality.",
      bioSq: "I arsimuar në Zvicër dhe Prishtinë, Artani themeloi DISENO STUDIO me përkushtim ndaj esencializmit arkitekonik, qëndrueshmërisë dhe materialitetit natyror.",
      image: "photo://minimalist architect portrait man standing concrete studio dark shirt monochrome",
      imageAlt: "Artan Kelmendi Founder Principal Architect DISENO STUDIO",
    },
    {
      name: "Elena Berisha",
      roleEn: "Design Director & Partner",
      roleSq: "Drejtoreshë e Dizajnit & Partnere",
      bioEn: "Specializing in interior architecture and bespoke spatial object fabrication, Elena oversees atmospheric interior cohesion and custom joinery detailing.",
      bioSq: "E specializuar në arkitekturë interieri dhe fabrikimin e objekteve me porosi, Elena udhëheq kohezionin e brendshëm hapësinor dhe detajet e mobiljeve.",
      image: "photo://minimalist architect portrait woman standing studio architectural drawing monochrome",
      imageAlt: "Elena Berisha Design Director Partner DISENO STUDIO",
    },
  ];

  const monographs = [
    {
      year: "2025",
      title: "Tactile Monoliths: Architectural Works in Kosovo",
      publisher: "Hatje Cantz Architecture Press",
      location: "Berlin / Prishtina",
    },
    {
      year: "2025",
      title: "Sharri Alpine Dwellings Feature",
      publisher: "El Croquis Kosovo Special Issue",
      location: "Madrid",
    },
    {
      year: "2023",
      title: "Essential Living: Spatial Tranquility",
      publisher: "Architectural Digest International",
      location: "Milan",
    },
  ];

  const awards = [
    { year: "2025", titleEn: "European Spatial Design Honor", titleSq: "Nderi Evropian i Dizajnit Hapësinor" },
    { year: "2025", titleEn: "Kosovo National Architecture Prize", titleSq: "Çmimi Kombëtar i Arkitekturës së Kosovës" },
    { year: "2023", titleEn: "Milan Design Week Objects Award", titleSq: "Çmimi i Objekteve në Javën e Dizajnit në Milano" },
  ];

  return (
    <div className="pb-[var(--section-space)] space-y-20">
      {/* Page Header */}
      <section className="w-[var(--container)] mx-auto space-y-6 pt-8 border-b border-white/10 pb-12">
        <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground">
          <span className="w-8 h-[1px] bg-foreground/40" />
          <span>DISENO STUDIO • ATELIER</span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-light text-foreground tracking-tight">
          {t("The Practice", "Praktika & Studio")}
        </h1>

        <p className="font-serif text-xl md:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
          {t(
            "An architectural practice based in Prishtina, Kosovo, dedicated to spatial restraint, raw materiality, and atmospheric calm.",
            "Një praktikë arkitekture me bazë në Prishtinë, Kosovë, e përkushtuar ndaj qetësisë hapësinore, materialitetit dhe disiplinës."
          )}
        </p>
      </section>

      {/* Main Studio Image Banner */}
      <section className="w-[var(--container)] mx-auto">
        <div className="w-full aspect-[21/9] overflow-hidden border border-white/10 bg-[#121110]">
          <Media
            src="photo://minimalist interior architecture office study studio desk raw stone wall architectural library"
            alt="DISENO STUDIO Prishtina Atelier interior"
            className="w-full h-full object-cover filter contrast-[1.02]"
          />
        </div>
      </section>

      {/* Philosophy Statement Essay */}
      <section className="w-[var(--container)] mx-auto">
        <BlurReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
                {t("Architectural Philosophy", "Filozofia Arkitektonike")}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
                {t("Form, Light & Permanence", "Forma, Drita & Qëndrueshmëria")}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8 font-serif text-xl md:text-2xl font-light text-foreground leading-relaxed">
              <p>
                {t(
                  "DISENO STUDIO was founded in Prishtina with the conviction that architecture should provide sensory sanctuary from noise. Inspired by the quiet essentialism of Vincent Van Duysen and European vernacular stone craft, our work strip away ornamental gestures to focus on proportional clarity and raw tactile surfaces.",
                  "DISENO STUDIO u themelua në Prishtinë me bindjen se arkitektura duhet të ofrojë strehë nga zhurma. Të frymëzuar nga esencializmi i qetë i Vincent Van Duysen dhe tradita e gurit evropian, punët tona zhveshin dekorin për t'u përqendruar në qartësinë e proporcioneve."
                )}
              </p>
              <p>
                {t(
                  "We embrace local Kosovo basalt stone, board-formed concrete, patinated bronze, and hand-troweled lime plasters. Natural light is treated as a primary building material—entering through deep apertures to cast evolving geometric shadows across silent rooms.",
                  "Ne përdorim gur bazalti të Kosovës, beton të ekspozuar, bronz të patinuar dhe suva gëlqereje. Drita natyrale trajtohet si material kryesor ndërtimi—duke hyrë përmes dritareve të thella për të krijuar lojë hije-dritash."
                )}
              </p>
            </div>
          </div>
        </BlurReveal>
      </section>

      {/* Leadership & Principal Profiles */}
      <section className="w-[var(--container)] mx-auto space-y-12 border-t border-white/10 pt-16">
        <div className="space-y-2">
          <span className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold">
            {t("Leadership", "Udhëheqja")}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground">
            {t("Principals & Directors", "Drejtuesit & Arkitektët")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {leadership.map((person, idx) => (
            <BlurReveal key={idx} delay={idx * 0.15}>
              <div className="space-y-6 border border-white/10 p-6 bg-[#121110]">
                <div className="aspect-[4/5] overflow-hidden bg-black/40">
                  <Media
                    src={person.image}
                    alt={person.imageAlt}
                    className="w-full h-full object-cover filter contrast-[1.05]"
                  />
                </div>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-serif text-3xl font-light text-foreground">{person.name}</h3>
                    <p className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground">
                      {t(person.roleEn, person.roleSq)}
                    </p>
                  </div>
                  <p className="font-sans text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
                    {t(person.bioEn, person.bioSq)}
                  </p>
                </div>
              </div>
            </BlurReveal>
          ))}
        </div>
      </section>

      {/* Monograph Publications & Awards */}
      <section className="w-[var(--container)] mx-auto border-t border-white/10 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Monographs */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Monographs & Publications", "Monografitë & Botimet")}
            </h3>
            <div className="space-y-6">
              {monographs.map((item, idx) => (
                <div key={idx} className="space-y-1 border-b border-white/10 pb-4">
                  <div className="flex items-center justify-between text-xs font-sans tracking-[0.15em] uppercase text-muted-foreground">
                    <span>{item.publisher}</span>
                    <span>{item.year}</span>
                  </div>
                  <h4 className="font-serif text-xl font-light text-foreground">{item.title}</h4>
                  <p className="text-[10px] font-sans tracking-widest text-muted-foreground uppercase">{item.location}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Honors & Awards */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground font-semibold border-b border-white/10 pb-3">
              {t("Honors & Recognition", "Çmimet & Vlerësimet")}
            </h3>
            <div className="space-y-6">
              {awards.map((award, idx) => (
                <div key={idx} className="flex items-start justify-between border-b border-white/10 pb-4">
                  <div>
                    <h4 className="font-serif text-xl font-light text-foreground">{t(award.titleEn, award.titleSq)}</h4>
                    <p className="text-[10px] font-sans tracking-widest text-muted-foreground uppercase pt-1">
                      DISENO STUDIO • PRISHTINA
                    </p>
                  </div>
                  <span className="text-xs font-sans tracking-widest text-foreground font-medium">{award.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Contact Teaser */}
      <section className="w-[var(--container)] mx-auto text-center border-t border-white/10 pt-16">
        <div className="max-w-2xl mx-auto space-y-6">
          <h3 className="font-serif text-3xl font-light text-foreground">
            {t("Visit the Prishtina Atelier", "Vizitoni Atelierin në Prishtinë")}
          </h3>
          <p className="font-sans text-xs text-muted-foreground tracking-[0.15em] uppercase">
            Rruga Luan Haradinaj 45 • 10000 Prishtina, Kosovo
          </p>
          <a
            href=""
            className="btn-link text-xs tracking-[0.2em]"
          >
            <span></span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
