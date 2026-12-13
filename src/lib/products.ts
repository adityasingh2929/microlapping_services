import { RANGE_MACHINES, type ShowcaseMachine } from "./showcase";
export interface Product {
  id: string; name: string; description: string; kind: "machine" | "accessory";
  status: "verified" | "draft"; source: string; machine?: ShowcaseMachine; image?: string;
}
// Category names and scope are sourced from SOLUTION_GROUPS in data.ts.
export const PRODUCTS: Product[] = [
  ...RANGE_MACHINES.map(machine => ({ id: machine.key, name: machine.name, description: machine.intro, kind: "machine" as const, status: "verified" as const, source: "Supplied 3D asset and showcase.ts", machine })),
  ...[
    ["lapping", "Lapping machines", "Single side, tabletop, flat and pneumatic platforms."],
    ["double-lapping", "Double sided lapping machines", "Lapping both faces of a component in the same cycle."],
    ["fine-grinding", "Double sided fine grinding machines", "Fine grinding equipment for processing both component faces."],
    ["polishing", "Polishing machines", "Equipment for the polishing stage of surface finishing."],
  ].map(([id, name, description]) => ({ id, name, description, image: `/images/solution/${id}.${id === "lapping" || id === "polishing" ? "webp" : "svg"}`, kind: "machine" as const, status: "verified" as const, source: "data.ts: SOLUTION_GROUPS / PRECISION_OUTCOMES" })),
  ...[
    ["plates", "Lapping plates", "The working surface used in the lapping process.", "lapping-plate"],
    ["rings", "Conditioning rings", "Tooling that helps keep the lapping plate true as it wears.", "conditioning-rings"],
    ["paste", "Lapping paste", "A consumable for the lapping process; discuss the grade for your application.", "lapping-paste"],
    ["oil", "Lapping oil", "A carrier used in the lapping process.", "lapping-oil"],
    ["abrasives", "Abrasives", "Cutting and finishing media for surface processing.", "abrasive"],
    ["check-light", "Monochromatic check light", "Used with optical flats to inspect surface flatness.", "monochromatic-check-light"],
  ].map(([id, name, description, image]) => ({ id, name, description, image: `/images/solution/${image}.png`, kind: "accessory" as const, status: "verified" as const, source: "data.ts: SOLUTION_GROUPS; supplied solution images" })),
];
export interface QuoteItem { id: string; quantity: number }
export function normalizeQuote(value: unknown): QuoteItem[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.filter((item): item is QuoteItem => {
    if (!item || typeof item !== "object" || !PRODUCTS.some(p => p.id === item.id) || seen.has(item.id) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 9999) return false;
    seen.add(item.id); return true;
  }).map(({ id, quantity }) => ({ id, quantity }));
}
