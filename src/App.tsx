import { useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { isThemeId, type ThemeId } from "./data/themes";

function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === "undefined") return "garden";
    const saved = window.localStorage.getItem("kb-theme");
    return isThemeId(saved) ? saved : "garden";
  });

  useEffect(() => {
    window.localStorage.setItem("kb-theme", theme);
  }, [theme]);

  return (
    <div className={`theme-shell theme-${theme} min-h-screen bg-cream text-forest-900`}>
      <Nav theme={theme} onThemeChange={setTheme} />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
