import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Values from "@/components/Values";
import HumanInteraction from "@/components/HumanInteraction";
import Community from "@/components/Community";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Values />
      <HumanInteraction />
      <Community />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
