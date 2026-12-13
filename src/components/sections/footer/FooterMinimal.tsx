import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/useLanguage";
import { ArrowUpRight } from "lucide-react";

export default function FooterMinimal() {
  const { t } = useLanguage();
  const rowRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const word = wordRef.current;
    if (!row || !word) return;
    const fit = () => {
      const current = parseFloat(getComputedStyle(row).fontSize) || 16;
      const k = word.offsetWidth / current;
      const width = row.clientWidth;
      if (!k || !width) return;
      row.style.fontSize = `${Math.floor((width / k) * 10) / 10}px`;
    };
    fit();
    let alive = true;
    document.fonts?.ready.then(() => alive && fit());
    const observer = new ResizeObserver(fit);
    observer.observe(row);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { href: "/", labelEn: "Home", labelSq: "Kreu" },
    { href: "/projects", labelEn: "Projects", labelSq: "Projektet" },
    { href: "/studio", labelEn: "Studio", labelSq: "Studio" },
    { href: "/services", labelEn: "Services", labelSq: "Shërbimet" },
    { href: "/contact", labelEn: "Contact", labelSq: "Kontakt" },
  ];

  return (
    <footer aria-label="Footer" className="relative pb-[var(--gutter)] pt-[clamp(2.5rem,1.8rem+2.8vw,4rem)] text-foreground">
      <div className="kit-glass mx-auto flex w-[var(--container)] flex-col p-[1.375rem] lg:p-[clamp(2rem,3.5vw,3.5rem)]">
        {/* Large Brand Wordmark */}
        <div ref={rowRef} className="flex text-[length:var(--text-display)] border-b border-white/10 pb-6">
          <div ref={wordRef} aria-label="DISENO STUDIO" role="img" className="flex w-max shrink-0 items-start">
            <p aria-hidden="true" className="font-serif whitespace-nowrap font-light leading-[0.9] tracking-tight">
              DISENO STUDIO
            </p>
          </div>
        </div>

        {/* Monograph summary */}
        <div className="pt-8 pb-10 border-b border-white/10 max-w-3xl">
          <p className="font-serif text-lg md:text-xl text-muted-foreground leading-relaxed font-light italic">
            {t(
              "An inquiry into permanence, raw materiality and spatial tranquility. Crafting bespoke residential and commercial architecture across Kosovo and Europe.",
              "Një kërkim mbi qëndrueshmërinë, materialitetin natyror dhe qetësinë hapësinore. Projektim arkitekture private dhe komerciale në Kosovë dhe Evropë."
            )}
          </p>
        </div>

        {/* Links & Atelier Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10 border-b border-white/10">
          {/* Navigation Links */}
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground font-semibold">
              {t("Navigation", "Navigimi")}
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="btn-link w-full max-w-[12rem] justify-between">
                    <span>{t(link.labelEn, link.labelSq)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier Location */}
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground font-semibold">
              {t("Atelier", "Atelier")}
            </p>
            <div className="space-y-2 font-mono text-xs text-muted-foreground leading-relaxed uppercase tracking-wider">
              <p className="text-foreground font-medium">DISENO STUDIO</p>
              <p>Rruga Luan Haradinaj 45</p>
              <p>10000 Prishtina, Kosovo</p>
            </div>
          </div>

          {/* Press & Socials */}
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground font-semibold">
              {t("Press & Monograph", "Shtypi & Monografia")}
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link w-full max-w-[12rem] justify-between"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link w-full max-w-[12rem] justify-between"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://archdaily.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link w-full max-w-[12rem] justify-between"
                >
                  <span>ArchDaily</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <p>© {new Date().getFullYear()} DISENO STUDIO. ALL RIGHTS RESERVED.</p>
          <p className="md:text-right">PRISHTINA • KOSOVO</p>
        </div>
      </div>
    </footer>
  );
}
