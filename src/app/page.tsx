import Hero from "@/components/sections/Hero";
import TwoWays from "@/components/sections/TwoWays";
import Clients from "@/components/sections/Clients";
import Method from "@/components/sections/Method";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      
      <main>
        <Hero />
        <TwoWays />
        <Clients />
        <Method />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      
    </>
  );
}