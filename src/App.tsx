import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ConceptsIndex } from "./components/concepts/ConceptsIndex";
import { CoastalConcept } from "./components/concepts/CoastalConcept";
import { EstateConcept } from "./components/concepts/EstateConcept";
import { isThemeId, type ThemeId } from "./data/themes";

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Process />
      <Contact />
    </>
  );
}

function getPageForPath(pathname: string) {
  if (pathname.startsWith("/concepts/coastal")) {
    return <CoastalConcept />;
  }

  if (pathname.startsWith("/concepts/estate")) {
    return <EstateConcept />;
  }

  if (pathname === "/concepts" || pathname === "/concepts/") {
    return <ConceptsIndex />;
  }

  return <HomePage />;
}

function getThemeForPath(pathname: string): ThemeId {
  if (pathname.startsWith("/concepts/coastal")) return "coast";
  if (pathname.startsWith("/concepts/estate")) return "estate";
  return "garden";
}

function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === "undefined") return "garden";
    const saved = window.localStorage.getItem("kb-theme");
    return isThemeId(saved)
      ? saved
      : getThemeForPath(window.location.pathname);
  });

  useEffect(() => {
    window.localStorage.setItem("kb-theme", theme);
  }, [theme]);

  const pathname =
    typeof window === "undefined" ? "/" : window.location.pathname;
  const page = getPageForPath(pathname);

  return (
    <div className={`theme-shell theme-${theme} min-h-screen bg-cream text-forest-900`}>
      <Nav theme={theme} onThemeChange={setTheme} />
      <main>{page}</main>
      <Footer />
    </div>
  );
}

export default App;
