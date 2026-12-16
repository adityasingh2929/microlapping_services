import { RANGE_MACHINES, type ShowcaseMachine } from "./showcase";
import { listings, type Listing } from "./catalogue";
export interface Product {
  id: string; name: string; description: string; kind: "machine" | "accessory";
  status: "verified" | "draft" | "enquiry"; source: string; machine?: ShowcaseMachine; image?: string;
  listing?: Listing;
}
// Order within each belt is independent of the searchable catalogue.
const photos: [string, string][] = [
  ["lap-18", "A 457 mm plate with three 170 mm ring openings."],
  ["lap-24", "A 610 mm lap with three 229 mm ring openings."],
  ["lap-28", "A 712 mm plate with three stations and a 3 HP drive."],
  ["pneumatic", "Three pressure heads over a single plate on the pneumatic MLP-24."],
  ["tabletop", "A compact three-ring station for bench work."],
  ["flat-lapping", "A floor machine with overhead abrasive feed and a separate console."],
  ["single-sided", "Three open rings for finishing one face at a time."],
  ["overhead", "A central head above a circular work area with front panel controls."],
  ["valve", "An overarm layout with side access for a flanged valve body."],
  ["valve-twin", "A central ram between two columns above the valve fixture."],
  ["diamond-paste", "Graded diamond compound for shaping and polishing."],
  ["diamond-powder", "Synthetic diamond abrasive in grades from 1 to 100 µm."],
  ["diamond-slurry", "Monocrystalline diamond in a liquid carrier."],
  ["flatness-gauges", "Dial indicators for checking wear across the lap."],
  ["check-light", "Single-wavelength illumination for flatness inspection."],
  ["optical-flats", "A 100 mm reference flat for inspecting reflective faces."],
  ["rings", "Slotted rings that help control wear on the lap."],
  ["plates", "A radial groove pattern around a central locating bore."],
  ["radial", "An annular plate with eight radial grooves."],
  ["grid", "Intersecting grooves across the working face."],
  ["plain", "A continuous working face without machined channels."],
  ["hand-plates", "A stationary round plate for manual lapping."],
  ["carbon", "A carbon hand lap for bench finishing."],
];
const byId = new Map(listings.map(item => [item.id, item]));
export const productViews: Partial<Record<string, [string, string][]>> = {
  lapping: [["guard-left", "Left side"]],
  "lap-18": [["lap-18-angle", "Three-quarter view"]],
  "lap-24": [["lap-24-front", "Front view"]],
  "lap-28": [["lap-28-air", "MLP-28 with pneumatic heads"]],
  pneumatic: [["pneumatic-angle", "Control panel view"]],
  "flat-lapping": [["flat-angle", "Side view"], ["flat-rear", "Rear view"]],
  valve: [["valve-front", "Front view"]],
};
export const FEATURED_PRODUCTS: Product[] = [
  ...RANGE_MACHINES.map(machine => ({
    id: machine.key, name: machine.name, description: machine.intro, kind: "machine" as const,
    status: "verified" as const, source: "Supplied 3D model", machine, listing: byId.get(machine.key),
  })),
  ...photos.map(([id, description]) => {
    const listing = byId.get(id);
    if (!listing) throw new Error(`Missing catalogue entry for ${id}`);
    return {
      id, name: listing.name, kind: listing.kind, description, listing,
      image: `/images/range/${id}.webp`, status: "enquiry" as const, source: "Supplied product photographs and catalogue",
    };
  }),
];
export const PRODUCTS: Product[] = listings.map(listing =>
  FEATURED_PRODUCTS.find(product => product.id === listing.id) ?? {
    id: listing.id, name: listing.name, kind: listing.kind, description: listing.description,
    image: listing.id === "lapping" ? "/images/range/views/guard-right.webp" : undefined,
    status: "enquiry", source: "Client range, configuration on request", listing,
  }
);
export interface QuoteItem { id: string; quantity: number }
export function normalizeQuote(value: unknown): QuoteItem[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter((item): item is QuoteItem => {
    if (!item || typeof item !== "object" || !PRODUCTS.some(p => p.id === item.id) || seen.has(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 9999) return false;
    seen.add(item.id); return true;
  }).map(({ id, quantity }) => ({ id, quantity }));
}
