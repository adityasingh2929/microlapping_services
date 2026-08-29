export type SpecKey =
  | "lapPlateOd"
  | "ringOd"
  | "ringId"
  | "ringHt"
  | "rings"
  | "plateRpm"
  | "driveMotor"
  | "abrasivePumpMotor"
  | "timerRange"
  | "dimensions";

export const SPEC_LABELS: Record<SpecKey, string> = {
  lapPlateOd: "Lap Plate OD",
  ringOd: "Conditioning Ring OD",
  ringId: "Conditioning Ring ID",
  ringHt: "Conditioning Ring HT",
  rings: "No. of Rings",
  plateRpm: "Plate RPM",
  driveMotor: "Drive Motor",
  abrasivePumpMotor: "Abrasive Pump Motor",
  timerRange: "Timer Range (MTS)",
  dimensions: "Machine Dimensions",
};

export interface MlpModel {
  id: string;
  specs: Record<SpecKey, string>;
}

export const MLP_MODELS: MlpModel[] = [
  {
    id: "MLP-18",
    specs: {
      lapPlateOd: "457 mm",
      ringOd: "210 mm",
      ringId: "170 mm",
      ringHt: "89 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "2 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1100 x 845 x 865 mm",
    },
  },
  {
    id: "MLP-24",
    specs: {
      lapPlateOd: "610 mm",
      ringOd: "272 mm",
      ringId: "229 mm",
      ringHt: "89 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "3 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1100 x 915 x 865 mm",
    },
  },
  {
    id: "MLP-28",
    specs: {
      lapPlateOd: "712 mm",
      ringOd: "320 mm",
      ringId: "270 mm",
      ringHt: "89 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "3 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1100 x 1070 x 865 mm",
    },
  },
  {
    id: "MLP-36",
    specs: {
      lapPlateOd: "915 mm",
      ringOd: "410 mm",
      ringId: "360 mm",
      ringHt: "89 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "5 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1220 x 1220 x 865 mm",
    },
  },
  {
    id: "MLP-48",
    specs: {
      lapPlateOd: "1220 mm",
      ringOd: "560 mm",
      ringId: "500 mm",
      ringHt: "100 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "10 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1300 x 1550 x 915 mm",
    },
  },
  {
    id: "MLP-56",
    specs: {
      lapPlateOd: "1425 mm",
      ringOd: "595 mm",
      ringId: "530 mm",
      ringHt: "100 mm",
      rings: "3",
      plateRpm: "30 / 40 / 50",
      driveMotor: "15 HP",
      abrasivePumpMotor: "0.25 HP",
      timerRange: "0–99",
      dimensions: "1525 x 1580 x 1625 mm",
    },
  },
];

/**
 * Rows rendered by the Precision spec table, in order.
 *
 * INTENTIONALLY UNCHANGED. `ringHt`, `abrasivePumpMotor` and `timerRange` are
 * present in SPEC_LABELS and in every model's `specs` (all verified against the
 * printed brochure spec table) but are deliberately NOT listed here, so the
 * existing Precision UI renders exactly the rows it rendered before. Add them
 * here only as part of a deliberate Precision redesign.
 */
export const SPEC_ORDER: SpecKey[] = [
  "lapPlateOd",
  "ringOd",
  "ringId",
  "rings",
  "plateRpm",
  "driveMotor",
  "dimensions",
];

/**
 * Qualifiers printed on the brochure spec table. Render alongside the table
 * rather than restating them in prose.
 */
export const MLP_SPEC_NOTES: string[] = [
  "All models are available with pneumatic lift.",
  "Specifications are subject to change without notice.",
];

export interface RangeMachine {
  index: string;
  name: string;
  desc: string;
  meta: string;
  image: string;
  /** GLB served from /public/models — the interactive viewer source. */
  model: string;
  /**
   * glTF node / mesh / material names hidden at runtime so the baked studio
   * floor never appears in the viewer. The GLB itself is never modified.
   */
  hiddenNodes?: string[];
  /** Overrides the generated "INDEX nn" caption. */
  tag?: string;
}

export const RANGE_MACHINES: RangeMachine[] = [
  {
    index: "01",
    name: "Single Side Lapping Machine",
    desc: "One plate, one pressure system — the workhorse for flatness-critical components.",
    meta: "PLATE Ø 300–1200 MM · CAST IRON",
    image: "/images/machine-single-side.jpg",
    model: "/models/single_side_lapping_machine.glb",
    hiddenNodes: ["STUDIO_FLOOR", "STUDIO_FLOOR_mesh", "MAT_STUDIO_FLOOR"],
  },
  {
    index: "02",
    name: "Tabletop Lapping Machine",
    desc: "Compact bench platform for toolrooms, laboratories and short production runs.",
    meta: "PLATE Ø 200–400 MM · BENCH MOUNT",
    image: "/images/machine-tabletop.jpg",
    model: "/models/tabletop_lapping_machine_v2.glb",
  },
  {
    index: "03",
    name: "Flat Lapping Machine",
    desc: "Continuous flat finishing for seal faces, gauges and precision flats.",
    meta: "OPEN FLAT · CONTINUOUS DUTY",
    image: "/images/machine-flat.jpg",
    model: "/models/flat_lapping_machine.glb",
    hiddenNodes: ["FLM_StudioFloor", "FLM_MAT_STUDIO_FLOOR"],
  },
  {
    index: "04",
    name: "Double Sided Lapping Machine",
    desc: "Both faces finished simultaneously for parallelism-critical parts.",
    meta: "TWIN PLATE · PARALLELISM ≤ 2 µM",
    image: "/images/machine-double-sided.png",
    model: "/models/double_sided_lapping_machine.glb",
    hiddenNodes: ["DSL_StudioFloor", "DSL_StudioFloor_mesh", "DSL_MAT_STUDIO_BG"],
  },
  {
    index: "05",
    name: "Pneumatic Lapping Machine",
    desc: "Pneumatic pressure control and PLC cycles for repeatable, unattended runs.",
    meta: "PLATE Ø 600 MM · PNEUMATIC PRESSURE CONTROL · PLC CYCLES",
    image: "/images/machine-pneumatic.jpg",
    model: "/models/pneumatic_lift_lapping_machine.glb",
    tag: "PN SERIES — FLAGSHIP PLATFORM",
  },
];

/* PROOF_STATS was removed in the quote/footer pass. Two of its four figures
   ("2002 Founded", "20+ Export Countries") were unverified: the brochure does
   not confirm a founding year, and REACH_COUNTRIES names ten export markets,
   not twenty. It had no consumer left once the Quote proof rail was dropped.
   Do not reinstate any of it without a source. */

/* ==========================================================================
   BUSINESS CONTENT DATA FOUNDATION
   --------------------------------------------------------------------------
   Structured content for sections 03-11 of the site journey.

   SOURCING RULE: every string below is either (a) supplied directly by the
   company for the new site, or (b) taken from the printed AMARDEEP ENTERPRISE
   / "Micro" Lapping Machines brochure (2 pages, see BROCHURE below). Nothing
   here asserts a tolerance, statistic, certification, customer, award or date
   that neither source supports. Remaining gaps are marked CONTENT GAP.
   ========================================================================== */

/* -------------------------------------------------------------------------
   03 PRECISION - conceptual outcomes
   ------------------------------------------------------------------------- */

export type PrecisionOutcomeId =
  | "flatness"
  | "parallelism"
  | "thickness-control"
  | "surface-finish"
  | "repeatability";

export interface PrecisionOutcome {
  id: PrecisionOutcomeId;
  label: string;
  /** One-line statement of what the outcome is. */
  description: string;
  /**
   * Supporting technical points. Process / equipment facts only - deliberately
   * free of numeric tolerance claims, which the company has not published.
   */
  points?: string[];
}

export const PRECISION_OUTCOMES: PrecisionOutcome[] = [
  {
    id: "flatness",
    label: "Flatness",
    description:
      "A face lapped flat across its whole area, not just at its high points.",
    points: [
      "Cast iron lap plate carries the abrasive across the full workpiece face.",
      "Conditioning rings keep the plate true as it wears.",
      "Verified with optical flats under monochromatic light.",
    ],
  },
  {
    id: "parallelism",
    label: "Parallelism",
    description:
      "Both faces of a component held true to one another across the part.",
    points: [
      "Double sided lapping finishes both faces in the same cycle.",
      "Double sided fine grinding applies the same principle at higher stock removal.",
    ],
  },
  {
    id: "thickness-control",
    label: "Thickness Control",
    description:
      "Stock removed evenly so finished parts arrive at a consistent thickness.",
    points: [
      "Workpieces run inside conditioning rings and fixtures that hold position.",
      "Plate speed and applied pressure govern the rate of removal.",
    ],
  },
  {
    id: "surface-finish",
    label: "Surface Finish",
    description:
      "The finish left on the face, from lapped matte through to polished.",
    points: [
      "Abrasive selection - lapping paste, diamond paste, slurry or powder - sets the finish.",
      "Polishing machines carry the same part through to a finer finish.",
    ],
  },
  {
    id: "repeatability",
    label: "Repeatability",
    description:
      "The same result on the first part and the last part of the batch.",
    points: [
      "Pneumatic pressure control and PLC cycles hold process settings run to run.",
      "Fixed plate speed steps rather than free-running adjustment.",
      "In-house calibration and testing before dispatch.",
    ],
  },
];

/* -------------------------------------------------------------------------
   04 COMPLETE SOLUTION - machinery, process, consumables, measurement
   ------------------------------------------------------------------------- */

export type SolutionGroupId =
  | "machinery"
  | "process"
  | "consumables"
  | "measurement";

export interface SolutionItem {
  name: string;
  /** Optional one-line note. Omitted where nothing verified can be said. */
  note?: string;
}

export interface SolutionGroup {
  id: SolutionGroupId;
  index: string;
  title: string;
  description: string;
  items: SolutionItem[];
}

export const SOLUTION_GROUPS: SolutionGroup[] = [
  {
    id: "machinery",
    index: "01",
    title: "Machinery",
    description:
      "The machines that do the work - lapping, fine grinding and polishing.",
    items: [
      {
        name: "Lapping machines",
        note: "Single side, tabletop, flat and pneumatic platforms.",
      },
      { name: "Double sided lapping machines" },
      { name: "Double sided fine grinding machines" },
      { name: "Polishing machines" },
    ],
  },
  {
    id: "process",
    index: "02",
    title: "Process",
    description:
      "The tooling that holds the workpiece and conditions the plate.",
    items: [
      { name: "Lapping plates", note: "Cast iron." },
      { name: "Conditioning rings" },
      { name: "Fixtures" },
      { name: "Lapping machine parts" },
    ],
  },
  {
    id: "consumables",
    index: "03",
    title: "Consumables",
    description: "The abrasives and carriers that cut and finish the face.",
    items: [
      { name: "Lapping paste" },
      { name: "Lapping oil" },
      { name: "Abrasives" },
      { name: "Diamond paste" },
      { name: "Diamond slurry" },
      { name: "Diamond powder" },
    ],
  },
  {
    id: "measurement",
    index: "04",
    title: "Measurement",
    description: "The instruments that prove the result before it ships.",
    items: [
      { name: "Optical flats" },
      { name: "Monochromatic check light" },
      { name: "Flatness gauge" },
      { name: "Straight edge" },
      { name: "Feeler gauges" },
    ],
  },
];

/* -------------------------------------------------------------------------
   05 APPLICATIONS
   ------------------------------------------------------------------------- */

export type ApplicationGroupId =
  | "automotive"
  | "seals-valves-hydraulics"
  | "precision-engineering"
  | "ceramics-semiconductor"
  | "optics-glass-quartz";

export interface ApplicationGroup {
  id: ApplicationGroupId;
  index: string;
  title: string;
  description: string;
  /** Components and parts finished on Amardeep machines. */
  components: string[];
  /** Materials, listed only where the industry itself defines them. */
  materials: string[];
  /**
   * The brochure's own sector wording that this group covers, verbatim. These
   * are the only application terms the company has actually published.
   */
  sourceSectors: string[];
}

/**
 * The brochure lists its applications as a single flat line:
 *
 *   "Automobile - Ceramics - Pumps & Valves - Mechanical Seals - Gen. Engg. -
 *    Tools & Gauges - Semiconductor - Glass, Optics & Quartz, and many more in
 *    Flat Surface Lapping & Polishing Applications."
 *
 * Those eight terms are carried verbatim in `sourceSectors` and are the
 * verified content. `components` below is an editorial grouping for the site
 * and is NOT brochure-verbatim - the brochure's parts grid is photographic and
 * uncaptioned, so no part names could be read off it. Confirm `components`
 * with the company before publishing.
 */
export const APPLICATION_GROUPS: ApplicationGroup[] = [
  {
    id: "automotive",
    index: "01",
    title: "Automotive",
    description:
      "Mating and sealing faces on engine, transmission and fuel-system parts.",
    components: [
      "Engine components",
      "Transmission components",
      "Fuel injection components",
    ],
    materials: [],
    sourceSectors: ["Automobile"],
  },
  {
    id: "seals-valves-hydraulics",
    index: "02",
    title: "Seals / Valves / Hydraulics",
    description:
      "Faces that have to seal - where flatness is the function, not a finish.",
    components: [
      "Mechanical seal faces",
      "Valve plates and seats",
      "Pump components",
    ],
    materials: [],
    // "Hydraulics" appears in the section title but not in the brochure.
    sourceSectors: ["Pumps & Valves", "Mechanical Seals"],
  },
  {
    id: "precision-engineering",
    index: "03",
    title: "Precision Engineering",
    description:
      "Toolroom, gauging and general precision work taken to a controlled face.",
    components: [
      "Gauges and gauge blocks",
      "Tooling and toolroom components",
      "Precision machined components",
    ],
    materials: [],
    sourceSectors: ["Gen. Engg.", "Tools & Gauges"],
  },
  {
    id: "ceramics-semiconductor",
    index: "04",
    title: "Ceramics / Semiconductor",
    description:
      "Hard and brittle materials taken flat without breaking the edge.",
    components: ["Ceramic components", "Substrates", "Wafers"],
    materials: ["Ceramics", "Silicon"],
    sourceSectors: ["Ceramics", "Semiconductor"],
  },
  {
    id: "optics-glass-quartz",
    index: "05",
    title: "Optics / Glass / Quartz",
    description: "Optical faces lapped and polished to a specified finish.",
    components: ["Optical components", "Optical flats", "Windows and blanks"],
    // "Sapphire" is not in the brochure and was removed.
    materials: ["Glass", "Quartz"],
    sourceSectors: ["Glass, Optics & Quartz"],
  },
];

/** Brochure's own catch-all, carried verbatim so the list never reads closed. */
export const APPLICATIONS_CATCH_ALL =
  "and many more in Flat Surface Lapping & Polishing Applications.";

/* -------------------------------------------------------------------------
   06 ENGINEERING / QUALITY - in-house process
   ------------------------------------------------------------------------- */

export interface ProcessStep {
  index: string;
  id: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    id: "design",
    title: "Design",
    description:
      "Machines are engineered and designed in-house, including customisation to a customer's component and process.",
  },
  {
    index: "02",
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Machines, lapping plates, conditioning rings and fixtures are manufactured at the Ahmedabad works.",
  },
  {
    index: "03",
    id: "quality-control",
    title: "Quality Control",
    description:
      "Each machine is checked in-house against its specification before it moves on.",
  },
  {
    index: "04",
    id: "calibration",
    title: "Calibration",
    description:
      "Machines and measuring equipment are calibrated in-house using optical flats, monochromatic light and flatness gauges.",
  },
  {
    index: "05",
    id: "testing",
    title: "Testing",
    description:
      "Machines are run and trial-lapped before dispatch to confirm they perform as specified.",
  },
  {
    index: "06",
    id: "training",
    title: "Training",
    description:
      "Operator and process training is provided so the machine delivers the same result in the customer's plant.",
  },
];

/* -------------------------------------------------------------------------
   07 COMPANY / STORY
   ------------------------------------------------------------------------- */

export interface CompanyCapability {
  id: string;
  label: string;
  description: string;
}

export interface CompanyCredential {
  id: string;
  documentType: string;
  title: string;
  issuer: string;
  detail: string;
  dateLine: string;
  href: string;
}

export const COMPANY_CAPABILITIES: CompanyCapability[] = [
  {
    id: "engineering-design",
    label: "Engineering & Design",
    description: "Machines engineered and designed in-house.",
  },
  {
    id: "manufacturing",
    label: "Manufacturing",
    description: "Machines and tooling manufactured at the Ahmedabad works.",
  },
  {
    id: "quality-control",
    label: "Quality Control",
    description: "In-house inspection against specification.",
  },
  {
    id: "calibration",
    label: "Calibration",
    description:
      "In-house calibration using optical flats and flatness gauges.",
  },
  {
    id: "testing",
    label: "Testing",
    description: "Machines run and trial-lapped before dispatch.",
  },
  {
    id: "training",
    label: "Training",
    description: "Operator and process training for the customer's team.",
  },
  {
    id: "customisation-support",
    label: "Customisation & Support",
    description:
      "Machines specified to the customer's component, with after-sales support and spares.",
  },
];

/**
 * Visible document details transcribed from the three company-supplied images
 * in public/certificates. Dates are shown exactly because two documents have
 * expired; the site must not imply that either remains current.
 */
export const COMPANY_CREDENTIALS: CompanyCredential[] = [
  {
    id: "iso-9001-registration",
    documentType: "Quality management registration",
    title: "ISO 9001:2015",
    issuer: "Royal Stancert B.V.",
    detail: "Manufacturing and supply of lapping and polishing machines.",
    dateLine: "Issued 20 Jun 2018 · expired 19 Jun 2021",
    href: "/certificates/amardeep-enterprise-certificate-qcqiplpp4k256chixrirx0w699apf4d4ikwpx3z9nk.jpg",
  },
  {
    id: "machinery-compliance",
    documentType: "Compliance document",
    title: "Certificate of Compliance",
    issuer: "Allied Quality Standards Certification",
    detail: "2006/42/EC Machinery Directive · lapping and polishing machines.",
    dateLine: "Issued 10 Jun 2021 · expired 09 Jun 2024",
    href: "/certificates/AMARDEEP-ENTERPRISE-CE-qcqiqwpmm9uhaul9bbu4dp17yiv23zjpd1izwy1l0g.jpg",
  },
  {
    id: "indiamart-trust",
    documentType: "Platform trust credential",
    title: "Certificate of Trust",
    issuer: "IndiaMART InterMESH Ltd.",
    detail: "Trusted-member document with company details verified.",
    dateLine: "No issue or expiry date shown",
    href: "/certificates/2-qcqjb48pk1iex18hb2bczlfzqr95lpry52gtd42v8g.jpg",
  },
];

export const COMPANY_FACTS = {
  /**
   * Singular "Enterprise" - this is how the name is set on the brochure logo
   * and cover, and matches the Instagram handle. Do not pluralise it.
   */
  name: "Amardeep Enterprise",
  /** Product mark carried on the machines and the brochure masthead. */
  brand: "Micro",
  /** Stated on the company's official About Us page. */
  established: "2002",
  city: "Ahmedabad",
  state: "Gujarat",
  country: "India",
  positioning: "Manufacturer and exporter of lapping and polishing machines",
  summary:
    "Amardeep Enterprise manufactures and exports lapping machines, double sided fine grinding machines, polishing machines, and the plates, rings, fixtures, consumables and measuring equipment that go with them, from Ahmedabad, Gujarat, India.",
  /** In-house capabilities. Mirrors PROCESS_STEPS - see section 06. */
  capabilities: COMPANY_CAPABILITIES,
  /**
   * Domains printed on the brochure. Recorded for reference / redirect
   * planning only - not for linking from the new site without checking them.
   */
  legacyDomains: [
    "www.lappingmachinesindia.in",
    "www.lappingmachineindia.com",
  ],
  philosophy: {
    /** Concise distillations of the official About Us page, not new claims. */
    mission:
      "Meet rigorous customer requirements through sound engineering, dependable delivery, safety, environmental responsibility and continuous improvement.",
    vision:
      "Develop capability across design, manufacturing, installation and commissioning for domestic and international engineering markets.",
    quality:
      "Meet or exceed customer expectations through quality assurance, equipment reliability and continual process improvement.",
  },
} as const;

/* -------------------------------------------------------------------------
   08 GLOBAL REACH
   ------------------------------------------------------------------------- */

export interface ReachCountry {
  /** ISO 3166-1 alpha-2 - for map and sorting use only. */
  code: string;
  name: string;
}

/** Home market. Held separately from the export list. */
export const HOME_COUNTRY: ReachCountry = { code: "IN", name: "India" };

/**
 * Named export markets only. The legacy "20+ Export Countries" claim is
 * deliberately NOT encoded here - this list is the supported set.
 */
export const REACH_COUNTRIES: ReachCountry[] = [
  { code: "AR", name: "Argentina" },
  { code: "BR", name: "Brazil" },
  { code: "ID", name: "Indonesia" },
  { code: "MY", name: "Malaysia" },
  { code: "MX", name: "Mexico" },
  { code: "OM", name: "Oman" },
  { code: "PE", name: "Peru" },
  { code: "QA", name: "Qatar" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates" },
];

export interface ExhibitionPhoto {
  /** Served from public/. */
  src: string;
  /** Describes only what is visible in the frame. */
  alt: string;
}

export interface Exhibition {
  year: string;
  /**
   * Every supplied photograph for that year, in filename order. The year is
   * taken from the supplied folder and filename, never inferred from the
   * picture.
   */
  photos: ExhibitionPhoto[];
}

/**
 * Exhibition history. Only the years are supported - event names, venues,
 * cities, awards and outcomes were not available and are intentionally absent.
 *
 * The folder and filename ("2015/Exhibition-year2015-image-3-1.jpg") are the
 * sole basis for the year. No photograph was assigned to a year by looking at
 * it, and none was moved between years.
 *
 * Two photographs appeared twice across the supplied folders. The company
 * confirmed each pair, and one copy of each was dropped rather than
 * reassigned: 2017 image 1 (kept as 2019 image 2) and 2019 image 6 (kept as
 * 2017 image 4). Five photographs now remain for each year.
 *
 * Alt text reports what is in the frame and nothing else. Where a photograph
 * contains legible signage the alt text may quote that signage as signage -
 * that is a description of the picture, not a claim made by this site. The
 * mementos in the 2017 set read "Participant"; they are described as
 * participation mementos and never as awards.
 */
export const EXHIBITIONS: Exhibition[] = [
  {
    year: "2015",
    photos: [
      {
        src: "/exhibition-images/2015/Exhibition-year2015-image-1-1.jpg",
        alt: "A lapping machine with two plates on an exhibition stand, beside a compressor and a control cabinet",
      },
      {
        src: "/exhibition-images/2015/Exhibition-year2015-image-2-1.jpg",
        alt: "Visitors gathered at the stand, talking with colleagues in Micro Lapping Machine shirts",
      },
      {
        src: "/exhibition-images/2015/Exhibition-year2015-image-3-1.jpg",
        alt: "An exhibition stand of lapping machines, with a colleague working at one of them",
      },
      {
        src: "/exhibition-images/2015/Exhibition-year2015-image-4-1.jpg",
        alt: "A stand under a Micro Lapping sign, with a lapping machine and boards of product photographs",
      },
      {
        src: "/exhibition-images/2015/Exhibition-year2015-image-5-1.jpg",
        alt: "Colleagues and visitors standing beside a lapping machine on the stand",
      },
    ],
  },
  {
    year: "2017",
    photos: [
      {
        src: "/exhibition-images/2017/Exhibition-year2017-image-2-1.jpg",
        alt: "The stand seen from across the aisle, with machines, seating and a meeting table",
      },
      {
        src: "/exhibition-images/2017/Exhibition-year2017-image-3-1.jpg",
        alt: "A colleague standing beside a large sign outside the venue reading Engimach 2017",
      },
      {
        src: "/exhibition-images/2017/Exhibition-year2017-image-4-1.jpg",
        alt: "The lit stand at an angle, with machines, product boards and a meeting table",
      },
      {
        src: "/exhibition-images/2017/Exhibition-year2017-image-5-1.jpg",
        alt: "Three exhibition participation mementos displayed together on a shelf",
      },
      {
        src: "/exhibition-images/2017/Exhibition-year2017-image-6-1.jpg",
        alt: "A close view of one participation memento, a disc marked Participant",
      },
    ],
  },
  {
    year: "2019",
    photos: [
      {
        src: "/exhibition-images/2019/Exhibition-year2019-image-1-1.jpg",
        alt: "Two lapping machines on the stand, in front of a board of finished components",
      },
      {
        src: "/exhibition-images/2019/Exhibition-year2019-image-2-1.jpg",
        alt: "The stand under Micro Lapping Machines signage, with machines and seating",
      },
      {
        src: "/exhibition-images/2019/Exhibition-year2019-image-3-1.jpg",
        alt: "Lapping machines with a control cabinet, backed by a board of finished components",
      },
      {
        src: "/exhibition-images/2019/Exhibition-year2019-image-4-1.jpg",
        alt: "Lapping machines on an exhibition stand, backed by a board of finished components",
      },
      {
        src: "/exhibition-images/2019/Exhibition-year2019-image-5-1.jpg",
        alt: "A colleague standing among the machines on the stand",
      },
    ],
  },
];

/* -------------------------------------------------------------------------
   09 RESOURCES - video, brochure, social
   ------------------------------------------------------------------------- */

export interface VideoResource {
  /** Canonical YouTube video ID - build embed and watch URLs from this. */
  youtubeId: string;
  url: string;
}

export const VIDEO: VideoResource = {
  youtubeId: "eZdEXj2m-Yw",
  url: "https://youtu.be/eZdEXj2m-Yw",
};

export interface BrochureResource {
  title: string;
  /** Public path to the brochure PDF, served from public/. */
  href: string;
  format: string;
  pages: number;
}

export const BROCHURE: BrochureResource = {
  title: "Amardeep Enterprise - Micro Lapping Machines",
  href: "/brochure/amardeep-enterprise-brochure.pdf",
  format: "PDF",
  pages: 2,
};

export type SocialPlatform = "facebook" | "x" | "instagram" | "blog";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/amardeepmicrolapping#",
  },
  { platform: "x", label: "X", url: "https://x.com/MachineLapping" },
  {
    platform: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/amardeepenterprise/",
  },
  {
    platform: "blog",
    label: "Blog",
    url: "https://lappingmachinemanufacturer.blogspot.com/",
  },
];

/* -------------------------------------------------------------------------
   10 REQUEST A QUOTE / 11 FOOTER - contacts
   ------------------------------------------------------------------------- */

export interface ContactPerson {
  name: string;
  /** Display form. */
  phone: string;
  /** Dial form, for tel: hrefs. */
  phoneHref: string;
}

export interface PostalAddress {
  lines: string[];
  city: string;
  state: string;
  postalCode: string;
  country: string;
  /** Single-line form for meta tags and compact UI. */
  oneLine: string;
}

export const CONTACT_PEOPLE: ContactPerson[] = [
  {
    name: "Mr. Ranjit Singh",
    phone: "+91-93761 75732",
    phoneHref: "+919376175732",
  },
  {
    name: "Mr. Ishwar Shrimali",
    phone: "+91-97373 39090",
    phoneHref: "+919737339090",
  },
];

/**
 * Current address supplied by the company for the new website. Older brochure
 * material carries a previous office address - this supersedes it.
 */
export const COMPANY_ADDRESS: PostalAddress = {
  lines: [
    "Plot No.94, Amarnath Industrial Park",
    "Bhavda Village Road, Bhavda",
  ],
  city: "Ahmedabad",
  state: "Gujarat",
  postalCode: "382433",
  country: "India",
  oneLine:
    "Plot No.94, Amarnath Industrial Park, Bhavda Village Road, Bhavda, Ahmedabad, Gujarat-382433",
};

export const CONTACTS = {
  people: CONTACT_PEOPLE,
  emails: ["micro.works9@gmail.com", "info@amardeepmicrolapping.com"],
  address: COMPANY_ADDRESS,
} as const;
