import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Proof } from "@/components/Proof";
import { Tiers } from "@/components/Tiers";
import { FinalCTA } from "@/components/FinalCTA";
import { BeatStore } from "@/components/BeatStore";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Tiers />
        <FinalCTA />
        <BeatStore />
      </main>
      <Footer />
    </>
  );
}
