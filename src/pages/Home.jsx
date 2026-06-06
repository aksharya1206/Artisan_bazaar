import Hero from "../components/Hero.jsx";
import Features from "../components/Features.jsx";
import USPSection from "../components/USPSection.jsx";
import Marketplace from "../components/Marketplace.jsx";
import Impact from "../components/Impact.jsx";
import Steps from "../components/Steps.jsx";
import Testimonials from "../components/Testimonials.jsx";
import CTA from "../components/CTA.jsx";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Features />
      <USPSection />
      <Marketplace />
      <Impact />
      <Steps />
      <Testimonials />
      <CTA />
    </main>
  );
}
