import Hero from "@/components/Hero";
import Range from "@/components/Range";
import Precision from "@/components/Precision";
import Solution from "@/components/Solution";
import StoryPair from "@/components/StoryPair";
import Applications from "@/components/Applications";
import Process from "@/components/Process";
import Company from "@/components/Company";
import Reach from "@/components/Reach";
import Resources from "@/components/Resources";
import Quote from "@/components/Quote";
import Footer from "@/components/Footer";

/**
 * The site keeps normal document order. Precision and Complete Solution are
 * the first desktop storytelling prototype; all other sections stay normal.
 */
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Range />

      <StoryPair>
        <Precision />
        <Solution />
      </StoryPair>

      <Applications />
      <Process />
      <Company />
      <Reach />
      <Resources />
      <Quote />
      <Footer />
    </main>
  );
}
