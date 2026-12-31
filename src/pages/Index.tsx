import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Deployment from "@/components/Deployment";
import Values from "@/components/Values";
import HumanInteraction from "@/components/HumanInteraction";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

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
