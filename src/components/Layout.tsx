import { Outlet } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import NavbarMinimal from "@/components/navbars/NavbarMinimal";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function Layout() {
  return (
    <LanguageProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-[#0d0c0c] text-foreground">
        <header data-webild-section="Header">
          <NavbarMinimal />
        </header>
        <main className="flex-grow pt-24 md:pt-32">
          <Outlet />
        </main>
        <footer data-webild-section="Footer" data-section="footer">
          <FooterMinimal />
        </footer>
      </div>
    </LanguageProvider>
  );
}
