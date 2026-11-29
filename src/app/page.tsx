import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TwoWays from "@/components/sections/TwoWays";
import Clients from "@/components/sections/Clients";
import Method from "@/components/sections/Method";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TwoWays />
        <Clients />
        <Method />
        <section
          id="work"
          className="flex min-h-screen items-center bg-charcoal px-5 sm:px-8 lg:px-12"
        >
          <h2 className="font-display text-4xl font-bold text-paper">Work</h2>
        </section>
        <section
          id="contact"
          className="flex min-h-screen items-center bg-paper-alt px-5 sm:px-8 lg:px-12"
        >
          <h2 className="font-display text-4xl font-bold">Contact</h2>
        </section>
      </main>
    </>
  );
}