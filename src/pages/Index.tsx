import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Deployment from "@/components/Deployment";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HumanInteraction from "@/components/HumanInteraction";
import Services from "@/components/Services";
import Values from "@/components/Values";

const Index = () => {
  return (
    <div id="top" className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Services />
        <Deployment />
        <Values />
        <HumanInteraction />
        <Community />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
