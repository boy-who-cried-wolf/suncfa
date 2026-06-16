import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { LifeStages } from "./components/sections/LifeStages";
import { Services } from "./components/sections/Services";
import { Team } from "./components/sections/Team";
import { Process } from "./components/sections/Process";
import { ServiceAreas } from "./components/sections/ServiceAreas";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <LifeStages />
        <Services />
        <Team />
        <Process />
        <ServiceAreas />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
