"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Download, Expand, Minus, Plus } from "lucide-react";
import { COMPANY_CREDENTIALS, type CompanyCredential } from "@/lib/data";
import { DetailPanel } from "./DetailPanel";

function Information({ item, full = false }: { item: CompanyCredential; full?: boolean }) {
  const Title = full ? "h2" : "h4";
  return <>
    <p data-detail className="panel-label">{item.documentType}</p>
    <Title data-detail id={full ? "detail-heading" : undefined}>{item.title}</Title>
    <p data-detail className="issuer">{item.issuer}</p>
    <p data-detail className="scope">{item.detail}</p>
    {full && item.directives && <p data-detail className="scope">{item.directives}</p>}
    <dl data-detail>{item.facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
  </>;
}

function DocumentView({ item }: { item: CompanyCredential }) {
  const viewport = useRef<HTMLDivElement>(null);
  const pinch = useRef(0);
  const [zoom, setZoom] = useState(1);
  const ratio = item.preview ? .707 : .75;
  function magnify(value: number) {
    const area = viewport.current!;
    const next = Math.min(5, Math.max(1,value));
    const x = (area.scrollLeft+area.clientWidth/2)/area.scrollWidth;
    const y = (area.scrollTop+area.clientHeight/2)/area.scrollHeight;
    setZoom(next);
    requestAnimationFrame(() => {
      area.scrollLeft = area.scrollWidth*x-area.clientWidth/2;
      area.scrollTop = area.scrollHeight*y-area.clientHeight/2;
    });
  }
  function span(touches: React.TouchList) {
    return Math.hypot(touches[0].clientX-touches[1].clientX, touches[0].clientY-touches[1].clientY);
  }
  return <>
    <div className="reading-desk">
      <div className="paper-window" ref={viewport}
        onTouchStart={e => { if (e.touches.length === 2) pinch.current = span(e.touches)/zoom; }}
        onTouchMove={e => { if (e.touches.length === 2 && pinch.current) magnify(span(e.touches)/pinch.current); }}>
        <div className="paper" style={{ "--ratio": ratio, "--zoom": zoom } as CSSProperties}>
          <div className="paper-scroll" style={{backgroundImage: "url("+(item.preview ?? item.href)+")"}}>
            <Image unoptimized priority src={item.large ?? item.href} alt={item.title} fill/>
          </div>
        </div>
      </div>
      <div data-detail className="zoom-bar">
        <button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => magnify(zoom-.5)}><Minus size={17}/></button>
        <button aria-label="Reset zoom" onClick={() => magnify(1)}>{Math.round(zoom*100)}%</button>
        <button aria-label="Zoom in" disabled={zoom >= 5} onClick={() => magnify(zoom+.5)}><Plus size={17}/></button>
      </div>
    </div>
    <div className="credential-info">
      <Information item={item} full/>
      <a data-detail href={item.href} download>Download original {item.preview ? "PDF" : "image"} <Download size={17}/></a>
      <a data-detail href={item.href} target="_blank" rel="noopener noreferrer">Open original document <ArrowUpRight size={17}/></a>
    </div>
  </>;
}

export default function Credentials() {
  const [active, setActive] = useState<{ origin: HTMLButtonElement; item: CompanyCredential } | null>(null);
  return <section className="co-credentials" aria-labelledby="company-credentials-title">
    <div>
      <p className="panel-label">11 — Quality &amp; compliance</p>
      <h3 id="company-credentials-title">Certifications &amp; Credentials</h3>
      <p>Explore our quality management certification, machinery compliance documents and business credentials.</p>
    </div>
    <ul>{COMPANY_CREDENTIALS.map((item,i) =>
      <li key={item.id}>
        <button className="credential-trigger" aria-label={"View "+item.title} aria-haspopup="dialog"
          onClick={event => setActive({ item, origin: event.currentTarget })}>
          <span className="credential-mount">
            <span className="paper-index">0{i+1} / 03</span>
            <Image src={item.preview ?? item.href} unoptimized alt="" width={item.preview ? 744 : 300} height={item.preview ? 1053 : 400}/>
            <Expand size={17} aria-hidden/>
          </span>
        </button>
        <div className="credential-info"><Information item={item}/></div>
        <button className="view-paper" aria-haspopup="dialog" onClick={event => setActive({ item, origin: event.currentTarget })}>
          View certificate <ArrowUpRight size={18}/>
        </button>
        <a download href={item.href} aria-label={"Download "+item.title}><Download size={18}/></a>
      </li>
    )}</ul>
    {active && <DetailPanel documentView origin={active.origin} dismiss={() => setActive(null)}>
      <DocumentView item={active.item}/>
    </DetailPanel>}
  </section>;
}
