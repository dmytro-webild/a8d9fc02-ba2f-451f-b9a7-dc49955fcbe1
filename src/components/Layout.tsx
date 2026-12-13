import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="grain">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="ARC & INT Studio"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Studio",
              href: "#about"
            },
            {
              name: "Works",
              href: "#shop"
            },
            {
              name: "Process",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="grain">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="ARC & INT Studio"
          note="Premier architecture and interior design studio crafting timeless, evocative spaces for visionary clients."
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Overview",
                  href: "#home"
                },
                {
                  text: "About Studio",
                  href: "#about"
                },
                {
                  text: "Selected Works",
                  href: "#shop"
                }
              ]
            },
            {
              title: "Practice",
              links: [
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Design Process",
                  href: "#faq"
                },
                {
                  text: "Consultation",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 ARC & INT Studio. All rights reserved."
          wordmark={[
            "ARC & INT",
            "STUDIO"
          ]}
        />
      </footer>
    </div>
  );
}
