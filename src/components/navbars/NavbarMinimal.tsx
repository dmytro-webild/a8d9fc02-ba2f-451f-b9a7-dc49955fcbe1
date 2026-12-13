import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/context/useLanguage";
import { Globe } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function NavbarMinimal() {
  const { lang, toggleLang, t } = useLanguage();
  const location = useLocation();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useMenuDialog(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navItems = [
    { href: "/", labelEn: "Home", labelSq: "Kreu" },
    { href: "/projects", labelEn: "Projects", labelSq: "Projektet" },
    { href: "/studio", labelEn: "Studio", labelSq: "Studio" },
    { href: "/services", labelEn: "Services", labelSq: "Shërbimet" },
    { href: "/contact", labelEn: "Contact", labelSq: "Kontakt" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav
        aria-label="Main Navigation"
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          open ? "z-[56]" : "z-50"
        } ${
          scrolled && !open
            ? "py-3 bg-[#0d0c0c]/80 backdrop-blur-md border-b border-white/10"
            : "py-5 md:py-7 bg-transparent"
        }`}
      >
        <div className="w-[var(--container)] mx-auto flex items-center justify-between">
          {/* Brand logo */}
          <Link
            to="/"
            className="group flex flex-col focus:outline-none"
            aria-label="DISENO STUDIO Home"
          >
            <span className="font-sans text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-foreground group-hover:text-white transition-colors">
              DISENO STUDIO
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-mono">
              PRISHTINA • KOSOVO
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-[11px] font-mono uppercase tracking-[0.2em] transition-colors relative py-1 ${
                    active
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t(item.labelEn, item.labelSq)}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-foreground" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Language Switcher & Menu Pill Trigger */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLang}
              className="flex items-center space-x-1.5 text-[10px] font-mono tracking-[0.18em] uppercase px-3 py-1.5 border border-white/15 hover:border-white/40 transition-colors text-muted-foreground hover:text-foreground"
              title="Switch Language / Ndërro Gjuhën"
            >
              <Globe className="w-3 h-3" />
              <span className={lang === "en" ? "text-foreground font-semibold" : ""}>
                EN
              </span>
              <span className="text-white/30">/</span>
              <span className={lang === "sq" ? "text-foreground font-semibold" : ""}>
                AL
              </span>
            </button>

            {/* Menu Pill Button */}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? t("Close Menu", "Mbyll") : t("Open Menu", "Menu")}
              onClick={() => setOpen((value) => !value)}
              className="flex h-[2.5rem] shrink-0 items-center justify-center gap-[0.5625rem] border border-foreground/30 px-[1rem] transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background text-foreground"
            >
              <div aria-hidden="true" className="font-mono text-[10px] uppercase tracking-[0.2em] font-medium">
                {open ? t("Close", "Mbyll") : t("Menu", "Menu")}
              </div>
              <div aria-hidden="true" className="relative h-[0.45rem] w-[1rem]">
                <div
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    open ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <div
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    open ? "top-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Full Sheet Overlay Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EXPO_OUT }}
            className="fixed inset-0 z-[55] flex flex-col bg-[#0d0c0c] px-[var(--gutter)] pb-[clamp(1.5rem,4svh,2.5rem)] pt-[clamp(6rem,14svh,8.5rem)] text-foreground border-b border-white/10"
          >
            <ul className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(0.25rem,1svh,0.75rem)] overflow-y-auto">
              {navItems.map((item, i) => (
                <li key={item.href} className="border-b border-white/10 pb-[clamp(0.5rem,1.2svh,1rem)]">
                  <Link
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-start gap-[clamp(0.75rem,2vw,1.5rem)]"
                  >
                    <p className="pt-[0.6em] font-mono text-xs text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
                      <motion.p
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.15 + i * 0.05 }}
                        className={`font-serif text-[length:var(--text-h2)] leading-none tracking-tight transition-colors duration-300 group-hover:text-muted-foreground ${
                          isActive(item.href) ? "text-foreground font-light" : "text-foreground/80 font-light"
                        }`}
                      >
                        {t(item.labelEn, item.labelSq)}
                      </motion.p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.4 }}
              className="mx-auto mt-auto flex w-[var(--container)] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-[2rem] font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground border-t border-white/10"
            >
              <p>DISENO STUDIO • ARCHITECTURE & INTERIORS</p>
              <p>Prishtina, Kosovo</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
