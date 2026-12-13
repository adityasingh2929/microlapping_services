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

import "./home.css";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Range />
      <Precision />
      <Solution />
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
