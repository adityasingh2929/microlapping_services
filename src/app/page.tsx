import Hero from "@/components/Hero";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import Range from "@/components/Range";
import Precision from "@/components/Precision";
import Solution from "@/components/Solution";
import Applications from "@/components/Applications";
import Process from "@/components/Process";
import Company from "@/components/Company";
import Reach from "@/components/Reach";
import Resources from "@/components/Resources";
import Quote from "@/components/Quote";
import Services from "@/components/Services";

import "./home.css";

export default function Home() {
  const photos: Record<string, string> = {};
  for (const file of readdirSync(join(process.cwd(), "public/images/catalogue"))) {
    const match = /^([a-z0-9-]+)\.(webp|png|jpe?g)$/i.exec(file);
    if (match) photos[match[1]] = "/images/catalogue/" + file;
  }
  return (
    <main id="main">
      <Hero />
      <Range photos={photos}>
        <Precision />
        <Applications />
        <Solution />
      </Range>
      <Resources />
      <Services />
      <Process />
      <Company />
      <Reach />
      <Quote />
    </main>
  );
}
