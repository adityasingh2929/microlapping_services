"use client";

import { useEffect, useState } from "react";
import {
  Disc3, Cog, BriefcaseBusiness, Ruler, Gem, Droplets, Waves, ScanLine, Drill, Brush,
  Scissors, Orbit, Microscope, Settings2, Mountain, ChartNoAxesCombined, Wrench, History,
  Search, X, ArrowRight,
} from "lucide-react";
import { families } from "@/lib/catalogue";
import { PRODUCTS } from "@/lib/products";
import MachineDetailDemo from "./MachineDetailDemo";
import { useQuoteList } from "./quote-store";
import "./catalogue.css";

const icons = [Disc3, Cog, BriefcaseBusiness, Ruler, Gem, Droplets, Waves, ScanLine, Drill,
  Brush, Scissors, Orbit, Microscope, Settings2, Mountain, ChartNoAxesCombined, Wrench, History];
const groups = families.map((name, index) => ({
  name, index, Icon: icons[index], count: PRODUCTS.filter(p => p.listing?.family === index).length,
}));
const batch = 8;
const allowOpen = () => true;
const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const index = PRODUCTS.map(product => {
  const { family, description } = product.listing!;
  return { product, family, text: normalise([product.name, families[family], description,
    product.id, product.kind].join(" ")) };
});

export default function Catalogue({ photos, viewQuote }: {
  photos: Record<string, string>; viewQuote: () => void;
}) {
  const [family, setFamily] = useState(0);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(batch);
  const { items } = useQuoteList();
  const words = normalise(query).split(" ").filter(Boolean);
  const searching = words.length > 0;
  const results = index.filter(entry => searching
    ? words.every(word => entry.text.includes(word))
    : entry.family === family);
  useEffect(() => {
    function select(event: Event) {
      const choice = (event as CustomEvent<number>).detail;
      setFamily(choice);
      setQuery("");
      setLimit(batch);
      requestAnimationFrame(() => document.getElementById("catalogue")?.scrollIntoView());
    }
    window.addEventListener("amardeep:family", select);
    return () => window.removeEventListener("amardeep:family", select);
  }, []);

  function choose(value: number) {
    setQuery("");
    setFamily(value);
    setLimit(batch);
    const section = document.getElementById("catalogue");
    if (section && section.getBoundingClientRect().top < 0) section.scrollIntoView({ behavior: "instant" });
  }
  return <section id="catalogue" aria-labelledby="catalogue-title">
    <header className="catalogue-head">
      <div><p className="eyebrow">06 / {PRODUCTS.length} PRODUCTS / {families.length} SECTIONS</p>
        <h2 id="catalogue-title">Full product catalogue</h2></div>
      <button type="button" className="quote-list-control" onClick={viewQuote}>Quote list ({items.length})</button>
    </header>
    <div className="catalogue-layout">
      <nav aria-label="Product families">
        <label>Browse by process
          <select value={searching ? -1 : family} onChange={e => choose(Number(e.target.value))}>
            {searching && <option value={-1} disabled>Search across all sections</option>}
            {groups.map(group => <option key={group.index} value={group.index}>{group.name} ({group.count})</option>)}
          </select>
        </label>
        {groups.map(({ name, index, Icon, count }) => <button key={name} type="button"
          aria-pressed={!searching && family === index} onClick={() => choose(index)}>
          <Icon size={18} aria-hidden />{name}<span>{count}</span>
        </button>)}
      </nav>
      <div>
        <div className="catalogue-search">
          <Search size={21} aria-hidden />
          <input type="search" placeholder="Search all products" aria-label="Search all products"
            value={query} onChange={e => { setQuery(e.target.value); setLimit(batch); }} />
          {query && <button type="button" onClick={() => choose(family)} aria-label="Clear search"><X size={18}/></button>}
        </div>
        <div className="catalogue-results" role="status">
          <h3>{searching ? "Search results" : groups[family].name}</h3>
          <span>{results.length} {results.length === 1 ? "item" : "items"}</span>
        </div>
        {!results.length && <p>No matches. Try a shorter term such as “valve”, “diamond” or “MLP”.</p>}
        <div className="catalogue-grid">
          {results.slice(0,limit).map(({ product, family }) => {
            const Icon = icons[family];
            return <article className="product-card" key={product.id} aria-label={product.name}>
              <MachineDetailDemo product={photos[product.id] ? { ...product, image: photos[product.id] } : product}
                hold={allowOpen} disabled={false}
                badge={<div className="catalogue-symbol" aria-hidden><Icon strokeWidth={1.25}/></div>} />
            </article>;
          })}
        </div>
        {limit < results.length && <button type="button" className="catalogue-more" onClick={() => setLimit(limit + batch)}>
          Show {Math.min(batch, results.length - limit)} more products ↓
        </button>}
        <a className="catalogue-enquiry" href="#quote">Request a quotation <ArrowRight size={18} aria-hidden /></a>
      </div>
    </div>
  </section>;
}
