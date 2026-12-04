import { About } from "@/components/about/About";
import { Hero } from "@/components/hero/Hero";
import { Navbar } from "@/components/navbar/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* pt-16 keeps content below the 64px fixed navbar. */}
      <main className="pt-16">
        <Hero />
        <About />
      </main>
    </>
  );
}
