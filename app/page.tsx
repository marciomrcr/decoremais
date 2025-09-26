import Decoracao from "@/components/decoracoes";
import Footer from "@/components/footer";
import { Galeria } from "@/components/galeria";
import HeroCarousel from "@/components/hero-carousel";
import Navigation from "@/components/navigation";
import PageLoader from "@/components/page-loader";
import { Personalizados } from "@/components/personalizados";
import { Temas } from "@/components/Temas";
import contentData from "@/data/content.json";

export default function Home() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen bg-[#fff2f1] text-[#c41e92]">
        <Navigation />
        <section id="hero">
          <HeroCarousel slides={contentData.hero.slides} />
        </section>
        <section id="aluguel" className="py-4 md:py-8">
          <Temas />
        </section>
        <section id="aluguel" className="py-4 md:py-8">
          <Personalizados />
        </section>

        <section id="galeria" className="py-6 md:py-8">
          {/* <div className="container mx-auto px-4"> */}

          <Galeria />
          {/* </div> */}
        </section>

        <section id="decoracoes" className="py-6 md:py-12">
          <Decoracao decoracoes={contentData.decoracoes} />
        </section>

        <Footer />
      </main>
    </>
  );
}
