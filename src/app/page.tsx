import Hero from "@/components/Hero";
import Range from "@/components/Range";
import Precision from "@/components/Precision";
import Solution from "@/components/Solution";
import Applications from "@/components/Applications";
import Process from "@/components/Process";
import Company from "@/components/Company";
import Reach from "@/components/Reach";
import Resources from "@/components/Resources";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";

/**
 * One continuous story:
 * understand → explore → understand capability → see relevance → build trust
 * → learn more → request a quote.
 */
export default function Home() {
  return (
    <main id="main">
      {/* 01 HERO */}
      <Hero />
      {/* 02 MACHINE RANGE */}
      <Range />
      {/* 03 PRECISION */}
      <Precision />
      {/* 04 COMPLETE SOLUTION */}
      <Solution />
      {/* 05 APPLICATIONS */}
      <Applications />
      {/* 06 ENGINEERING / QUALITY */}
      <Process />
      {/* 07 COMPANY / STORY */}
      <Company />
      {/* 08 GLOBAL REACH */}
      <Reach />
      {/* 09 RESOURCES */}
      <Resources />
      {/* 10 REQUEST A QUOTE */}
      <Quote />
      {/* 11 FOOTER */}
      <Footer />
    </main>
  );
}
