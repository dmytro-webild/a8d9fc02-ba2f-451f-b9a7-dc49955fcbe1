import { Outlet, useLocation } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import NavbarMinimal from "@/components/navbars/NavbarMinimal";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <LanguageProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-[#0d0c0c] text-foreground">
        <header data-webild-section="Header">
          <NavbarMinimal />
        </header>
        <main className={isHome ? "flex-grow" : "flex-grow pt-24 md:pt-32"}>
          <Outlet />
        </main>
        {!isHome && (
          <footer data-webild-section="Footer" data-section="footer">
            <FooterMinimal />
          </footer>
        )}
      </div>
    </LanguageProvider>
  );
}
