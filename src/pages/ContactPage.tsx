import { useLanguage } from "@/context/useLanguage";
import { useSiteForm } from "@/components/kit/submitForm";
import Media from "@/components/kit/Media";
import { MapPin, Mail, Phone, Clock, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const { t } = useLanguage();
  const form = useSiteForm();

  return (
    <div className="pb-[var(--section-space)] space-y-16">
      {/* Page Header */}
      <section className="w-[var(--container)] mx-auto space-y-6 pt-8 border-b border-white/10 pb-12">
        <div className="flex items-center space-x-3 text-xs font-sans tracking-[0.25em] uppercase text-muted-foreground">
          <span className="w-8 h-[1px] bg-foreground/40" />
          <span>DISENO STUDIO • CONTACT</span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-light text-foreground tracking-tight">
          {t("Initiate Dialogue", "Nisni Dialogun")}
        </h1>

        <p className="font-serif text-xl md:text-2xl italic text-muted-foreground max-w-3xl leading-relaxed">
          {t(
            "We invite inquiries for new architectural commissions, spatial interior transformations, and monograph press dialogue.",
            "Ftojmë kërkesa për projekte të reja arkitekonike, transformime interieri dhe bashkëpunime."
          )}
        </p>
      </section>

      {/* Main Grid: Details + Contact Form */}
      <section className="w-[var(--container)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Atelier Address & Contact Meta */}
          <div className="lg:col-span-5 space-y-10 border-b lg:border-b-0 lg:border-r border-white/10 pb-12 lg:pb-0 lg:pr-12">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-light text-foreground">
                {t("Prishtina Atelier", "Atelier në Prishtinë")}
              </h2>
              <p className="font-sans text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
                {t(
                  "Located in central Prishtina, our studio houses our draughting team and material library.",
                  "Në qendër të Prishtinës, studioja jonë mban ekipën e projektimit dhe bibliotekën e materialeve."
                )}
              </p>
            </div>

            <div className="space-y-6 text-xs font-sans tracking-[0.15em] uppercase text-foreground">
              <div className="flex items-start space-x-4 border-b border-white/10 pb-4">
                <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-muted-foreground text-[10px] block">{t("Address", "Adresa")}</span>
                  <p>DISENO STUDIO</p>
                  <p>Rruga Luan Haradinaj 45</p>
                  <p>10000 Prishtina, Kosovo</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-b border-white/10 pb-4">
                <Mail className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-muted-foreground text-[10px] block">{t("Direct Email", "E-mail Direkt")}</span>
                  <p className="text-foreground font-medium"></p>
                  <p className="text-muted-foreground font-normal"></p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-b border-white/10 pb-4">
                <Phone className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-muted-foreground text-[10px] block">{t("Telephone", "Telefoni")}</span>
                  <p className="text-foreground font-medium"></p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-muted-foreground text-[10px] block">{t("Hours", "Orari")}</span>
                  <p>{t("Mon - Fri: 09:00 - 18:00 CET", "Hën - Pre: 09:00 - 18:00 CET")}</p>
                </div>
              </div>
            </div>

            {/* Atelier Image Preview */}
            <div className="aspect-[16/10] overflow-hidden border border-white/10 bg-[#121110]">
              <Media
                src="https://img.b2bpic.net/free-photo/serious-busy-woman-working-laptop-office-interior-copyspace_1163-4328.jpg"
                alt="Serious busy woman working on laptop in office interior, copyspace"
                className="w-full h-full object-cover filter contrast-[1.02]"
              />
            </div>
          </div>

          {/* Right Column: Site Form (useSiteForm) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2 border-b border-white/10 pb-4">
              <span className="text-xs font-sans tracking-[0.2em] uppercase text-muted-foreground font-semibold">
                {t("Consultation Request", "Kërkesë për Konsultim")}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
                {t("Project Details Form", "Formulari i Projektit")}
              </h2>
            </div>

            <form onSubmit={form.onSubmit} className="space-y-6">
              {form.honeypot}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                    {t("Full Name *", "Emri & Mbiemri *")}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder={t("e.g. Caleb Vance", "sh.m. Caleb Vance")}
                    className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground placeholder-white/20 focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                    {t("Email Address *", "Adresa e E-mail-it *")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder=""
                    className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground placeholder-white/20 focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                    {t("Phone Number", "Numri i Telefonit")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder=""
                    className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground placeholder-white/20 focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>

                {/* Discipline */}
                <div className="space-y-2">
                  <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                    {t("Project Type", "Lloji i Projektit")}
                  </label>
                  <select
                    name="project_type"
                    className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground focus:outline-none focus:border-foreground transition-colors"
                  >
                    <option value="Residential Architecture">{t("Residential Architecture", "Arkitekturë Banim")}</option>
                    <option value="Commercial Architecture">{t("Commercial Architecture", "Arkitekturë Komerciale")}</option>
                    <option value="Interior Architecture">{t("Interior Architecture", "Arkitekturë Interieri")}</option>
                    <option value="Furniture & Object Commission">{t("Furniture & Spatial Objects", "Mobilje & Objekte")}</option>
                    <option value="Restoration">{t("Heritage Restoration", "Restaurim Trashëgimie")}</option>
                  </select>
                </div>
              </div>

              {/* Location & Estimated Area */}
              <div className="space-y-2">
                <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                  {t("Project Location & Estimated Area (m²)", "Lokacioni i Projektit & Sipërfaqja (m²)")}
                </label>
                <input
                  type="text"
                  name="location_area"
                  placeholder={t("e.g. Rugova Valley, 600 m²", "sh.m. Lugina e Rugovës, 600 m²")}
                  className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground placeholder-white/20 focus:outline-none focus:border-foreground transition-colors"
                />
              </div>

              {/* Details & Vision */}
              <div className="space-y-2">
                <label className="text-[11px] font-sans tracking-[0.2em] uppercase text-muted-foreground block">
                  {t("Architectural Vision & Timeline *", "Vizioni Arkitektonik & Afati *")}
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={t(
                    "Describe your site topography, functional requirements, and desired architectural timeline...",
                    "Përshkruani terrenin, kërkesat tuaja dhe afatin e dëshiruar..."
                  )}
                  className="w-full bg-[#121110] border border-white/15 px-4 py-3 text-xs font-sans text-foreground placeholder-white/20 focus:outline-none focus:border-foreground transition-colors resize-y"
                />
              </div>

              {/* Submit Button & Status Feedbacks */}
              <div className="pt-2">
                {form.sent ? (
                  <div className="p-4 border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-sans tracking-wider uppercase flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 shrink-0" />
                    <span>
                      {t(
                        "Thank you. Your architectural inquiry has been logged. Our Prishtina atelier will reply within two business days.",
                        "Ju faleminderit. Kërkesa juaj është regjistruar. Atelier i ynë në Prishtinë do t'ju përgjigjet brenda dy ditëve."
                      )}
                    </span>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <span>{form.sending ? t("Transmitting...", "Dërgimi...") : t("Submit Inquiry", "Dërgo Kërkesën")}</span>
                    <Send className="w-4 h-4" />
                  </button>
                )}

                {form.failed && (
                  <div className="mt-4 p-4 border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-sans tracking-wider uppercase flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{t("Not sent, please try again or email us directly.", "Dërgimi dështoi, ju lutem provoni përsëri apo na shkruani direct.")}</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
