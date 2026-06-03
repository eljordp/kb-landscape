import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Reviews } from "./components/Reviews";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Process } from "./components/Process";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-cream text-forest-900">
      <Nav />
      <main>
        <Hero />
        <Reviews />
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
