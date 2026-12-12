import { Nav } from "@/components/Nav";
import { GlobeStory } from "@/components/hero/GlobeStory";
import { LaFirma } from "@/components/sections/LaFirma";
import { Mercados } from "@/components/sections/Mercados";
import { Filosofia } from "@/components/sections/Filosofia";
import { GestionRiesgo } from "@/components/sections/GestionRiesgo";
import { Tecnologia } from "@/components/sections/Tecnologia";
import { Historia } from "@/components/sections/Historia";
import { Perspectivas } from "@/components/sections/Perspectivas";
import { RelacionesPrivadas } from "@/components/sections/RelacionesPrivadas";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <GlobeStory />
        <LaFirma />
        <Mercados />
        <Filosofia />
        <GestionRiesgo />
        <Tecnologia />
        <Historia />
        <Perspectivas />
        <RelacionesPrivadas />
      </main>
      <Footer />
    </>
  );
}
