export const families = [
  "Lapping & polishing",
  "Plates & machine tooling",
  "Portable kits",
  "Flatness inspection",
  "Diamond products",
  "Abrasives & fluids",
  "Industrial cleaning",
  "Surface preparation & inspection",
  "Toolroom equipment",
  "Polishing tools & stones",
  "Sectioning & mounting",
  "Grinding & laboratory polishing",
  "Microscopy & hardness",
  "CNC deburring",
  "Petrography",
  "Spectroscopy",
  "Portable valve equipment",
  "Used & demonstration equipment"
];

export interface Listing {
  id: string;
  family: number;
  name: string;
  kind: "machine" | "accessory";
  description: string;
  ask: string;
  question?: string;
  answer?: string;
}

export const listings: Listing[] = [
  {
    "id": "overhead",
    "family": 0,
    "name": "Central-head machine",
    "kind": "machine",
    "description": "A single vertical head sits above the circular work area. The front panel combines a display with physical controls. Identify the faces to finish so we can confirm tooling and machine configuration.",
    "ask": "Part diameter, thickness, parallelism and batch size"
  },
  {
    "id": "valve",
    "family": 0,
    "name": "Overarm valve workstation",
    "kind": "machine",
    "description": "A side column leaves room to position the valve flange under the head. The distance from the column to the working axis limits the body size that fits.",
    "ask": "Valve drawing, flange diameter, centre distance and height"
  },
  {
    "id": "valve-twin",
    "family": 0,
    "name": "Twin-column valve workstation",
    "kind": "machine",
    "description": "Two columns support a crosshead with a central ram. The fixture must locate the valve body under the ram while clearing both columns.",
    "ask": "Flange width, body height, fixture dimensions and stroke"
  },
  {
    "id": "carbon",
    "family": 1,
    "name": "Carbon hand lap plate",
    "kind": "accessory",
    "description": "A round carbon lap provides a stationary surface for manual finishing. Allow room for a full stroke with the component supported throughout.",
    "ask": "Contact area, material, abrasive and plate diameter"
  },
  {
    "id": "grid",
    "family": 1,
    "name": "Cross-grooved lapping plate",
    "kind": "accessory",
    "description": "Intersecting channels divide the face into square lands. These channels distribute slurry and carry spent abrasive away from the contact area.",
    "ask": "Plate diameter, grid pitch, groove width and depth, mounting drawing"
  },
  {
    "id": "plain",
    "family": 1,
    "name": "Plain lapping plate",
    "kind": "accessory",
    "description": "An uninterrupted face supports the part across its contact area. Consider the work material and abrasive delivery method when choosing between plain and grooved surfaces.",
    "ask": "Outside diameter, thickness, mounting pattern and abrasive"
  },
  {
    "id": "radial",
    "family": 1,
    "name": "Annular lapping plate",
    "kind": "accessory",
    "description": "Eight channels extend from the open centre to the outer edge. Check the bore and working track width against the machine and fixture.",
    "ask": "Bore, outside diameter, plate material, groove dimensions and fixing pattern"
  },
  {
    "id": "lapping",
    "family": 0,
    "name": "Lapping machines",
    "kind": "machine",
    "description": "A seal ring, a gauge block and a batch of spacers can all need flat faces. What changes is how the part sits on the plate, how much material must come off and how the finished face is checked. Amardeep Enterprise builds lapping machines in Ahmedabad. Compare the six MLP sizes in our precision section, or send the drawing if you are unsure which configuration fits.",
    "ask": "Part drawing, material, starting condition, target flatness and parts per batch",
    "question": "How do I compare two machines?",
    "answer": "Check the space inside a conditioning ring and the required fixture layout first. The outside diameter of the plate alone cannot tell you how many parts will fit."
  },
  {
    "id": "single-sided",
    "family": 0,
    "name": "Single-sided lapping machines",
    "kind": "machine",
    "description": "A mechanical seal ring has a narrow face that meets its mating ring. On a single-sided machine that face rests against the lap while the opposite side is supported. The plate, abrasive and load are selected together. For parts with a step, recess or thin wall, a section drawing helps us assess how the load reaches the face.",
    "ask": "Contact face dimensions, support face, material and inspection method",
    "question": "Can I finish both sides?",
    "answer": "The part can be presented again for a second operation where suitable. If the relationship between opposite faces is critical, include the parallelism tolerance so we can compare approaches."
  },
  {
    "id": "flat-lapping",
    "family": 0,
    "name": "Flat lapping machines",
    "kind": "machine",
    "description": "Two faces can look equally smooth and still make contact in different places. Flat lapping addresses the form of the face. For a valve seat, a precision spacer or a gauge face, mark the exact area that must lie within the flatness tolerance. Include any holes or grooves that interrupt the surface.",
    "ask": "Dimensioned face, flatness limit, roughness parameter and stock allowance",
    "question": "Is a roughness value enough?",
    "answer": "Flatness and roughness describe different features of a surface. Give each its own limit and unit if both affect the part."
  },
  {
    "id": "tabletop",
    "family": 0,
    "name": "Tabletop lapping machines",
    "kind": "machine",
    "description": "A compact machine is worth considering when a part needs its own finishing station close to inspection or assembly. Start with the largest part and the quantity you want to process together. Allow space around the machine for loading, cleaning and checking parts between runs.",
    "ask": "Bench dimensions, part envelope, batch size, electrical supply and work material",
    "question": "Will the smallest floor machine fit my bench?",
    "answer": "The tabletop range needs its own installation drawing. Check the proposed machine dimensions, weight and service connections against your available bench."
  },
  {
    "id": "pneumatic",
    "family": 0,
    "name": "Pneumatic lapping machines",
    "kind": "machine",
    "description": "The pictured MLP-24 has a 610 mm plate and three pneumatic heads. Its nameplate specifies 415 V, 50 Hz, three-phase power. When you load and unload batches throughout a shift, the way the pressure heads lift matters. The MLP range offers pneumatic lift. On the grey Micro MLP 42, each of the three cylinders has a separate manual valve.",
    "ask": "Station count, part thickness, available air supply and required control functions",
    "question": "Does pneumatic lift mean automatic pressure control?",
    "answer": "Lift describes how a head is raised. Specify any requirement for adjustable working pressure, individual station control or automatic sequencing separately."
  },
  {
    "id": "double-lapping",
    "family": 0,
    "name": "Double-sided lapping machines",
    "kind": "machine",
    "description": "A spacer may have to meet three separate requirements. Each face must be flat, the two faces must be parallel and the final thickness must fall within tolerance. Double-sided lapping places the parts in carriers between two working surfaces. The part profile and thickness determine what support the carrier needs.",
    "ask": "Outside profile, thickness range, parallelism, flatness per face and batch volume",
    "question": "What should the drawing show?",
    "answer": "Mark both faces, the thickness range before finishing and the allowed variation after finishing. Include any edge or bore that must remain untouched."
  },
  {
    "id": "fine-grinding",
    "family": 0,
    "name": "Double-sided fine grinding machines",
    "kind": "machine",
    "description": "For parts arriving with excess material on two faces, the first question is how much thickness the process must remove. Fine grinding uses bonded abrasive working surfaces. Compare the incoming thickness spread with the finished tolerance and specify whether another lapping or polishing operation follows.",
    "ask": "Material and hardness, thickness extremes, removal allowance, finish and daily production",
    "question": "Where does fine grinding fit?",
    "answer": "It can be considered as a sizing step before a finer finish. Material, surface condition and inspection requirements determine whether a separate finishing step is needed."
  },
  {
    "id": "polishing",
    "family": 0,
    "name": "Polishing machines",
    "kind": "machine",
    "description": "A polished face may need a particular roughness, a controlled appearance or freedom from visible scratches under an agreed inspection method. Tell us how the part looks after the previous operation. A photo of the current finish paired with a drawing makes it easier to discuss the polishing surface, abrasive and support.",
    "ask": "Current process, work material, incoming finish, inspection conditions and target roughness",
    "question": "Can I specify a mirror finish?",
    "answer": "Include a reference sample or inspection conditions alongside that description. If the face must also meet a flatness tolerance, state that limit separately."
  },
  {
    "id": "original",
    "family": 0,
    "name": "Micro MLP 42 · Grey",
    "kind": "machine",
    "description": "The Micro MLP 42 is a single-sided pneumatic lapping machine with three independently operated heads over one plate. The grey machine features the perforated insert inside the ring. Three manual valves connect to the pneumatic lines beside the sloping control panel. The nameplate on this machine shows a 415 V, 50 Hz, three-phase supply. Include your site supply when asking for a quotation.",
    "ask": "Site supply, working face, tooling requirement and station loading",
    "question": "Does 42 identify the plate diameter?",
    "answer": "Use the dimensional drawing for the quoted configuration. The separate six-size MLP comparison does not include this model."
  },
  {
    "id": "blue",
    "family": 0,
    "name": "Micro MLP 42 · Blue",
    "kind": "machine",
    "description": "This blue Micro MLP 42 uses three pneumatic stations to lap one face of each component at a time. Three slotted rings share a working plate beneath raised pressure discs. The filter, regulator and lubricator sit together on the operator side. The illustrated machine has RAL 5002 blue panels and a pale blue-grey frame.",
    "ask": "Site supply, component drawing, preferred controls and batch size",
    "question": "Can I use the grey model’s electrical figures?",
    "answer": "Ask for the electrical and production specifications for this configuration when requesting a quote."
  },
  {
    "id": "plates",
    "family": 1,
    "name": "Lapping plates",
    "kind": "accessory",
    "description": "The lap supports the component and carries the abrasive across its working face. On the cast iron arrangement described by Amardeep, grooves give the mixture room to move and help carry spent material away. When replacing a plate, identify the mounting face as carefully as the working face.",
    "ask": "Machine model, plate diameter and thickness, locating bore, hole pattern, groove layout and abrasive",
    "question": "Can I order by outside diameter alone?",
    "answer": "Two plates of the same diameter may have different locating features or fastener positions. Include an underside photograph or mounting drawing."
  },
  {
    "id": "hand-plates",
    "family": 1,
    "name": "Hand lapping plates",
    "kind": "accessory",
    "description": "A hand lap gives the operator a stationary surface for working on an individual face. A small ring and a wide, thin plate place different demands on that surface. Include the full contact area and the amount of room needed to move the part across the lap.",
    "ask": "Largest face dimensions, work material, abrasive grade and bench space",
    "question": "Can I use one plate for several abrasive grades?",
    "answer": "Residual coarse particles can mark a finer finish. Describe your grade changes and cleaning arrangements when specifying plates."
  },
  {
    "id": "rings",
    "family": 1,
    "name": "Conditioning rings",
    "kind": "accessory",
    "description": "Conditioning rings move over the lap as it rotates. Their contact with the working surface helps manage the wear pattern. On Amardeep’s illustrated arrangement the guide rollers locate the rings while allowing them to rotate. A replacement must suit the plate and the guides as well as the work inside it.",
    "ask": "Machine model, ring OD, ID, height, quantity, guide arrangement and photo of the contact face",
    "question": "Which ring dimension matters most?",
    "answer": "The inside diameter limits the space for parts and tooling. The outside diameter and height affect the way the ring fits the machine."
  },
  {
    "id": "fixtures",
    "family": 1,
    "name": "Workholding fixtures",
    "kind": "accessory",
    "description": "A fixture locates the component while keeping the working face exposed. For a thin ring the challenge can be supporting the back face. For an irregular part it may be keeping adjacent edges apart. Mark where the fixture may touch the part and which surfaces must remain free of marks.",
    "ask": "Part drawing, permitted contact areas, orientation, ring dimensions and parts per load",
    "question": "What if the part has no flat back?",
    "answer": "Send a side view and identify the datum used for inspection. Those details help us assess where the part can be supported."
  },
  {
    "id": "spares",
    "family": 1,
    "name": "Lapping machine spares",
    "kind": "accessory",
    "description": "Start with a photograph of the machine nameplate. Add a wider view showing where the component sits and a close view of the worn item. For a guide roller, spindle-related part or feed component, show its attachment points. Matching the interfaces can prevent confusion between similar-looking parts.",
    "ask": "Model, serial number, assembly location, part marking, dimensions and quantity",
    "question": "Can you identify a spare from a picture?",
    "answer": "A picture helps locate it. A drawing or measured dimensions and the serial number help confirm the version."
  },
  {
    "id": "weights",
    "family": 1,
    "name": "Pressure weights and felt pads",
    "kind": "accessory",
    "description": "The illustrated weighted arrangement pairs a machined weight with a felt pad at the ring. The weight supplies the load and the pad sits between the loading assembly and the parts. Tell us how the parts are arranged, especially if the batch contains pieces of different heights.",
    "ask": "Ring ID, current weight, pad dimensions, component heights and contact area",
    "question": "Is the weight alone enough to specify loading?",
    "answer": "The contact area matters. The same load applied to a narrow sealing band and a solid disc produces different average pressures."
  },
  {
    "id": "slurry-feed",
    "family": 1,
    "name": "Slurry feed equipment",
    "kind": "accessory",
    "description": "The pump supplies abrasive mixture to the plate through an adjustable jet. If delivery varies during a cycle, the fluid, abrasive and outlet arrangement are all relevant. Include a photo of the feed point and describe whether the change affects one outlet or the entire plate.",
    "ask": "Model, mixture, number of outlets, pump identification and feed layout",
    "question": "Does pump motor power specify flow?",
    "answer": "Motor power does not establish the delivered volume. Report the fluid type and measured delivery rate if available."
  },
  {
    "id": "rollers",
    "family": 1,
    "name": "Guide rollers and yokes",
    "kind": "accessory",
    "description": "The yoke holds the guide rollers in position as the conditioning ring turns. A roller replacement depends on the mounting and contact profile as well as its outside diameter. A photograph from above helps identify the arrangement relative to the plate.",
    "ask": "Ring OD, roller width, shaft or bore size, spacing and machine identification",
    "question": "Should I send the worn diameter?",
    "answer": "Send it with the original drawing if you have one. Note which surfaces show wear so the measurement can be interpreted correctly."
  },
  {
    "id": "paste",
    "family": 5,
    "name": "Lapping paste",
    "kind": "accessory",
    "description": "Paste carries abrasive in a form that can be applied to a selected area. For a mating pair, describe the material on both sides and how the compound will be removed after finishing. If you already use a paste, send the grade and a picture of its label.",
    "ask": "Material pair, contact area, present grade, target result and pack quantity",
    "question": "How do I choose a grade?",
    "answer": "Start with the condition of the face and the amount left to remove. A finishing grade may be unsuitable for removing deeper marks from a previous operation."
  },
  {
    "id": "valve-paste",
    "family": 5,
    "name": "Valve grinding paste",
    "kind": "accessory",
    "description": "The width and shape of the contact band matter when choosing a compound for valve work. Indicate whether you are working on the seat, the mating component or both. Include the materials and any coating, as well as the contact pattern or test used to accept the finished pair.",
    "ask": "Valve type, seat material, angle, contact width and required grade",
    "question": "Is this the same enquiry as a valve machine?",
    "answer": "A paste enquiry concerns the abrasive and carrier. If equipment is also required, include a section drawing of the valve and explain how the seat is accessed."
  },
  {
    "id": "oil",
    "family": 5,
    "name": "Lapping oil",
    "kind": "accessory",
    "description": "Lapping oil carries loose abrasive across the plate. The mixture needs to reach the working area through the machine’s feed system and leave a residue that the next cleaning step can remove. Tell us whether the compound is mixed on site or supplied ready to use.",
    "ask": "Abrasive type and grade, feed method, current oil, cleaning process and consumption",
    "question": "Can I use the same oil with a diamond product?",
    "answer": "Check the carrier in that product first. A prepared suspension may call for a different compatible fluid."
  },
  {
    "id": "abrasives",
    "family": 5,
    "name": "Abrasive powders",
    "kind": "accessory",
    "description": "Two parts with the same final drawing can arrive at lapping with very different machining marks. Describe the previous operation and the stock left on each face. If you are replacing an existing powder, identify its material and grading system so the comparison is meaningful.",
    "ask": "Work material, hardness, powder type, grade standard, stock and quantity",
    "question": "Is a grit number the same as a micron size?",
    "answer": "A grit designation depends on the grading standard. A micron value describes a particle dimension. Include the supplier’s complete designation when requesting an equivalent."
  },
  {
    "id": "diamond-paste",
    "family": 4,
    "name": "Diamond paste",
    "kind": "accessory",
    "description": "The photo shows 10 g oil-soluble compounds in 90, 30 and 1 µm grades. The Micro brochures describe a separate range. Micro grey synthetic diamond paste comes in 5 g syringes and 100 g, 200 g or 500 g containers. Choose a grade based on the material, marks left by the previous operation and the finish required.",
    "ask": "Current label, work material, polishing tool and required appearance",
    "question": "What should I send for a repeat order?",
    "answer": "Give the particle size, concentration designation, carrier and pack weight. A colour code alone can mean different things across suppliers."
  },
  {
    "id": "diamond-slurry",
    "family": 4,
    "name": "Diamond slurry",
    "kind": "accessory",
    "description": "The 1 litre bottle shown contains Micro MONO-ECO monocrystalline diamond liquid graded 2–4 µm. Diamond slurry distributes fine abrasive through a liquid carrier. In a machine process, the delivery arrangement matters alongside particle size. Tell us if the feed uses a pump, a spray head or another method, and identify the plate or pad that receives the liquid.",
    "ask": "Substrate, plate or pad, present grade, carrier, delivery method and finish",
    "question": "Can I replace my slurry using only its micron grade?",
    "answer": "The concentration, carrier and abrasive type can differ at the same particle size. Include the existing product sheet when comparing liquids."
  },
  {
    "id": "diamond-powder",
    "family": 4,
    "name": "Diamond powder",
    "kind": "accessory",
    "description": "The jars shown contain monocrystalline powder in two packs, 500 g MONO-ECO RUFF (03) and 1,000 carats of MONO-ECO 2–4 µm. Micro grey synthetic diamond powder is available in 100 carat packs in sizes from 1 to 100 µm. It can be used to lap metals, ceramics, glass and gemstones. The hard particles remove material to produce a smooth, flat surface.",
    "ask": "Particle specification, current powder type, carrier, batch quantity and inspection target",
    "question": "What if my drawing specifies only the finish?",
    "answer": "Include the material and current preparation sequence. These help distinguish a request for a powder from one for a prepared paste or slurry."
  },
  {
    "id": "optical-flats",
    "family": 3,
    "name": "Optical flats",
    "kind": "accessory",
    "description": "The 100 mm optical flat provides a polished reference surface for inspecting reflective parts under monochromatic light. Reflections from the flat and the component produce bands that show how the gap varies across the face.",
    "ask": "Face diameter, reflective condition, required flatness, light source and certificate needs",
    "question": "Will this method work on a dull surface?",
    "answer": "A readable interference pattern depends on the surface and the optical arrangement. Share a photo of the finish and your present method before selecting a reference."
  },
  {
    "id": "check-light",
    "family": 3,
    "name": "Monochromatic check lights",
    "kind": "accessory",
    "description": "A monochromatic check light illuminates a reflective component under a 100 mm optical flat. A single wavelength produces distinct light and dark interference bands for comparing the component with the reference surface.",
    "ask": "Reference flat size, largest part, available bench space and electrical supply",
    "question": "Does the lamp give a flatness reading?",
    "answer": "The lamp provides illumination. Interpreting the band pattern requires the reference flat, the wavelength and an agreed inspection method."
  },
  {
    "id": "flatness-gauges",
    "family": 3,
    "name": "Lap plate flatness checking gauge (610 mm)",
    "kind": "accessory",
    "description": "The 610 mm lap plate flatness checking gauge measures wear across the working face of a lapping or polishing plate. Dial indicators compare the surface with a precision reference to reveal concave or convex areas.",
    "ask": "Plate diameter, measurement span, indicator resolution and reference arrangement",
    "question": "Can a plate gauge certify my finished component?",
    "answer": "A reading on the plate describes the plate at the measured positions. Component acceptance requires its own inspection plan."
  },
  {
    "id": "straight-edges",
    "family": 3,
    "name": "Straight edges",
    "kind": "accessory",
    "description": "A straight edge provides a reference across a plate or another accessible surface. The span determines how much of the face you can compare in one position. For routine checks, record the locations and directions so successive inspections cover the same paths.",
    "ask": "Required length, working clearance, reference grade and certificate needs",
    "question": "Does one line establish flatness?",
    "answer": "One position represents only that line. The full surface requirement and inspection procedure determine what additional checks are needed."
  },
  {
    "id": "feeler-gauges",
    "family": 3,
    "name": "Feeler gauges",
    "kind": "accessory",
    "description": "A feeler blade lets an inspector compare a local gap with a known blade thickness. For use with a straight edge, tell us the smallest clearance you need to distinguish and the length of blade that can reach it.",
    "ask": "Minimum and maximum thickness, increments, blade length and unit system",
    "question": "How do I choose between two sets?",
    "answer": "Compare the individual thicknesses around the acceptance limit. Sets with the same minimum and maximum can have different increments."
  },
  {
    "id": "spherical-lapping-machines",
    "family": 0,
    "name": "Spherical lapping machines",
    "kind": "machine",
    "description": "A ball and its seat are defined by radius as well as diameter. Mark the contact band on a section drawing and indicate whether the two parts are supplied as a pair.",
    "ask": "Ball diameter, seat radius and contact width"
  },
  {
    "id": "match-lapping-machines",
    "family": 0,
    "name": "Match lapping machines",
    "kind": "machine",
    "description": "If two components are finished together, the next question is whether that pair must stay together in service. Identify the mating material and acceptance test before choosing the process.",
    "ask": "Pair dimensions, materials and leak test"
  },
  {
    "id": "chemical-mechanical-polishing-cmp-machines",
    "family": 0,
    "name": "Chemical mechanical polishing (CMP) machines",
    "kind": "machine",
    "description": "The liquid, pad and substrate form a process together. State which layer must be removed and which adjacent materials must remain intact.",
    "ask": "Substrate, film stack, removal target and pad"
  },
  {
    "id": "multi-process-lapping-and-polishing-machines",
    "family": 0,
    "name": "Multi-process lapping and polishing machines",
    "kind": "machine",
    "description": "Some parts move from stock removal to a final polish on different surfaces. Identify each stage and the cleaning steps between them.",
    "ask": "Required conventional, diamond or CMP stages and batch volume"
  },
  {
    "id": "custom-lapping-machines",
    "family": 0,
    "name": "Custom lapping machines",
    "kind": "machine",
    "description": "A non-standard fixture, unusual part envelope or automated loading requirement can change the whole machine layout. Plan the working stations around a representative batch.",
    "ask": "Drawing, cycle target, floor plan and handling requirements"
  },
  {
    "id": "helical-lapping-tools",
    "family": 0,
    "name": "Helical lapping tools",
    "kind": "machine",
    "description": "An expanding cylindrical lap follows an internal bore. The working length and any blind end determine the usable stroke and the clearance for the tool.",
    "ask": "Bore range, depth, taper and final tolerance"
  },
  {
    "id": "gate-valve-lapping-machines",
    "family": 0,
    "name": "Gate valve lapping machines",
    "kind": "machine",
    "description": "For a valve wedge or seat, start with the sealing geometry and the space available to reach it. A workshop machine and an in-place repair tool call for different information.",
    "ask": "Wedge dimensions, seat angle and access"
  },
  {
    "id": "digital-double-sided-lapping-machines",
    "family": 0,
    "name": "Digital double-sided lapping machines",
    "kind": "machine",
    "description": "Digital cycle settings help operators return to a particular process when batches change. Compare parameter storage and monitoring against your production records.",
    "ask": "Part family, carrier layout and cycle data required"
  },
  {
    "id": "analogue-double-sided-lapping-machines",
    "family": 0,
    "name": "Analogue double-sided lapping machines",
    "kind": "machine",
    "description": "A dedicated batch process can use direct operator controls. Consider the adjustments needed between loads and how operators record the settings.",
    "ask": "Thickness range, batch size and control requirements"
  },
  {
    "id": "composite-lapping-plates",
    "family": 1,
    "name": "Composite lapping plates",
    "kind": "accessory",
    "description": "A change in work material may call for a different working surface. Record the current lap, the abrasive and the defect you want to correct before comparing alternatives.",
    "ask": "Plate diameter, groove pattern, abrasive and part material"
  },
  {
    "id": "shoulder-lapping-plates",
    "family": 1,
    "name": "Shoulder lapping plates",
    "kind": "accessory",
    "description": "A recessed shoulder can prevent a full plate from reaching the working band. A section through the shoulder shows how much clearance a raised track would need.",
    "ask": "Annular track width, shoulder depth and clearance"
  },
  {
    "id": "lift-off-plate-discs",
    "family": 1,
    "name": "Lift-off plate discs",
    "kind": "accessory",
    "description": "Separate discs can give different grades their own working surfaces. Check the mounting interface and how the face will be checked after a change.",
    "ask": "Base plate, fixing pattern and disc diameter"
  },
  {
    "id": "faced-conditioning-rings",
    "family": 1,
    "name": "Faced conditioning rings",
    "kind": "accessory",
    "description": "The material against the lap affects how the ring and plate wear together. Include the present face material and the way the ring is guided.",
    "ask": "Inside and outside diameters, height and facing"
  },
  {
    "id": "diamond-dressing-rings",
    "family": 1,
    "name": "Diamond dressing rings",
    "kind": "accessory",
    "description": "A plate profile reading helps distinguish a correction requirement from routine conditioning. Include readings across the track and the plate material.",
    "ask": "Working track, plate profile and abrasive system"
  },
  {
    "id": "workholder-linings",
    "family": 1,
    "name": "Workholder linings",
    "kind": "accessory",
    "description": "When a thin part slips or takes a mark, the support behind it deserves attention. Identify which face may contact a liner and what residue is acceptable.",
    "ask": "Holder dimensions, backing and permissible contact areas"
  },
  {
    "id": "composite-lapping-rods",
    "family": 1,
    "name": "Composite lapping rods",
    "kind": "accessory",
    "description": "Small bores and slots can call for a shaped tool. A section through the feature shows the access, reach and profile the tool needs.",
    "ask": "Feature drawing, rod profile and working length"
  },
  {
    "id": "electronic-dispensing-systems",
    "family": 1,
    "name": "Electronic dispensing systems",
    "kind": "accessory",
    "description": "For a repeatable dispensing cycle, record how many outlets run together and how often each one delivers fluid. Name the liquid and any settling issue.",
    "ask": "Abrasive, lubricant, dose and outlet count"
  },
  {
    "id": "lapping-machine-maintenance-kits",
    "family": 1,
    "name": "Lapping machine maintenance kits",
    "kind": "accessory",
    "description": "A service set is easiest to identify from the machine serial number and the assembly being serviced. A parts list lets the workshop check what is included.",
    "ask": "Model, serial number and service history"
  },
  {
    "id": "lapping-trolleys",
    "family": 1,
    "name": "Lapping trolleys",
    "kind": "accessory",
    "description": "A mobile workstation must accommodate the machine footprint and the space for material handling. Include the loaded weight and the required working height.",
    "ask": "Machine footprint, loaded weight and available space"
  },
  {
    "id": "portable-hand-lapping-kits",
    "family": 2,
    "name": "Portable hand lapping kits",
    "kind": "accessory",
    "description": "For work away from the machine, identify the largest face to be finished and how it will be checked. The plate, abrasive and inspection tools need separate entries on the kit list.",
    "ask": "Face dimensions, material and final inspection method"
  },
  {
    "id": "portable-lapping-and-polishing-kits",
    "family": 2,
    "name": "Portable lapping and polishing kits",
    "kind": "accessory",
    "description": "A combined kit takes a part from initial correction through polishing. Separate working surfaces help keep coarse grains away from the finishing stage.",
    "ask": "Starting condition, final finish and working area"
  },
  {
    "id": "three-plate-hand-lapping-kits",
    "family": 2,
    "name": "Three-plate hand lapping kits",
    "kind": "accessory",
    "description": "Three separate laps let the operator dedicate a surface to each stage of a hand process. The largest contact face determines the usable plate size.",
    "ask": "Part outline, stage sequence and preferred grades"
  },
  {
    "id": "pressure-relief-valve-lapping-kits",
    "family": 2,
    "name": "Pressure relief valve lapping kits",
    "kind": "accessory",
    "description": "A narrow sealing land needs a lap that reaches the full seat without fouling the surrounding body. Match the kit to the smallest and largest seats in service.",
    "ask": "Valve series, seat diameters and recess depth"
  },
  {
    "id": "carbon-seal-lapping-kits",
    "family": 2,
    "name": "Carbon seal lapping kits",
    "kind": "accessory",
    "description": "A thin carbon ring can need support behind the sealing band. A section drawing should show the back face and any recess that limits where the load can be applied.",
    "ask": "Ring section, sealing width and flatness tolerance"
  },
  {
    "id": "optical-flat-stands",
    "family": 3,
    "name": "Optical flat stands",
    "kind": "accessory",
    "description": "A stand positions the reference over the part. Specify the reference diameter, part height and viewing arrangement together.",
    "ask": "Flat size, work height and lamp position"
  },
  {
    "id": "optical-parallels",
    "family": 3,
    "name": "Optical parallels",
    "kind": "accessory",
    "description": "When the relationship between two faces matters, identify the reference surfaces, separation and required parallelism. These are different purchasing criteria from flatness alone.",
    "ask": "Measuring faces, gap and tolerance"
  },
  {
    "id": "diamond-suspensions",
    "family": 4,
    "name": "Diamond suspensions",
    "kind": "accessory",
    "description": "For a liquid abrasive, the carrier and the way the particles remain dispersed affect the feed system. Include your existing liquid designation and delivery method.",
    "ask": "Particle size, concentration, base liquid and pack volume"
  },
  {
    "id": "diamond-sprays",
    "family": 4,
    "name": "Diamond sprays",
    "kind": "accessory",
    "description": "A spray distributes abrasive over a working area. Indicate the surface size and the amount normally applied at each interval.",
    "ask": "Micron grade, tool surface and pack size"
  },
  {
    "id": "diamond-compound-sticks",
    "family": 4,
    "name": "Diamond compound sticks",
    "kind": "accessory",
    "description": "A solid stick can transfer compound directly to a polishing tool. Identify the tool material and the finish required on the part.",
    "ask": "Tool type, compound grade and quantity"
  },
  {
    "id": "diamond-gels",
    "family": 4,
    "name": "Diamond gels",
    "kind": "accessory",
    "description": "For a large surface or a local repair, how far the compound spreads can matter as much as particle size. State the tool and application area.",
    "ask": "Grade, work material and polishing area"
  },
  {
    "id": "diamond-lubricating-fluids",
    "family": 4,
    "name": "Diamond lubricating fluids",
    "kind": "accessory",
    "description": "Lubricant controls how the diamond compound travels across the lap or cloth. The base must suit the existing compound and the cleaning process that follows.",
    "ask": "Compound designation, delivery method and cleaning restrictions"
  },
  {
    "id": "diamond-lapping-film",
    "family": 4,
    "name": "Diamond lapping film",
    "kind": "accessory",
    "description": "A fixed diamond layer gives hard components a fresh abrasive surface when the film is replaced. The supporting platen influences how the film follows an edge.",
    "ask": "Micron grade, sheet or disc size and adhesive backing"
  },
  {
    "id": "polishing-pads-and-cloths",
    "family": 5,
    "name": "Polishing pads and cloths",
    "kind": "accessory",
    "description": "A pad that improves appearance may also change the edge profile. Specify the finish and the edge condition together, along with disc size and backing.",
    "ask": "Diameter, backing, nap and edge requirements"
  },
  {
    "id": "lapping-film",
    "family": 5,
    "name": "Lapping film",
    "kind": "accessory",
    "description": "A film carries abrasive on a backing. Sheet dimensions, abrasive type and attachment method help identify a replacement for the existing working surface.",
    "ask": "Abrasive, micron grade and format"
  },
  {
    "id": "aluminium-oxide-lapping-film",
    "family": 5,
    "name": "Aluminium oxide lapping film",
    "kind": "accessory",
    "description": "A coated film supports staged finishing with a defined particle grade. Match the film shape to the platen and the backing to the mounting method.",
    "ask": "Grade, disc diameter or sheet size and backing"
  },
  {
    "id": "silicon-carbide-lapping-paste",
    "family": 5,
    "name": "Silicon carbide lapping paste",
    "kind": "accessory",
    "description": "Sharp silicon carbide grains cut through machining marks on mating surfaces. The paste carrier affects how the compound stays on a narrow band.",
    "ask": "Contact materials, grade, carrier and pack weight"
  },
  {
    "id": "aluminium-oxide-lapping-paste",
    "family": 5,
    "name": "Aluminium oxide lapping paste",
    "kind": "accessory",
    "description": "Alumina paste carries abrasive directly to a contact face. Compare the scratch pattern left by the previous process with the finish required after cleaning.",
    "ask": "Work material, grit, carrier and quantity"
  },
  {
    "id": "treated-abrasive-slurries",
    "family": 5,
    "name": "Treated abrasive slurries",
    "kind": "accessory",
    "description": "Prepared abrasive mixtures can simplify dosing across repeated loads. Settling behaviour and solids content matter when a feed line pauses between cycles.",
    "ask": "Abrasive type, particle distribution and feed arrangement"
  },
  {
    "id": "final-polishing-suspensions",
    "family": 5,
    "name": "Final polishing suspensions",
    "kind": "accessory",
    "description": "When a fine scratch pattern survives polishing, describe the surface before and after the final step. Identify the pad and any limits on residue.",
    "ask": "Substrate, pad type and allowable surface residue"
  },
  {
    "id": "industrial-degreasers",
    "family": 5,
    "name": "Industrial degreasers",
    "kind": "accessory",
    "description": "Residue can collect in bores and grooves. Identify the carrier, component material and cleanliness requirement for the next operation.",
    "ask": "Residue type, substrate and next process"
  },
  {
    "id": "industrial-ultrasonic-cleaners",
    "family": 6,
    "name": "Industrial ultrasonic cleaners",
    "kind": "machine",
    "description": "Small components may trap abrasive residue in bores that are difficult to inspect. Describe how parts are loaded and which areas must be clean after drying.",
    "ask": "Component envelope, basket load and hourly volume"
  },
  {
    "id": "benchtop-ultrasonic-cleaners",
    "family": 6,
    "name": "Benchtop ultrasonic cleaners",
    "kind": "machine",
    "description": "A bench tank keeps small batches close to the inspection station. Check usable basket depth with the parts held in their cleaning orientation.",
    "ask": "Largest component, liquid type and bench space"
  },
  {
    "id": "custom-ultrasonic-baths",
    "family": 6,
    "name": "Custom ultrasonic baths",
    "kind": "machine",
    "description": "Extra-long parts or blind cavities can require a special tank layout. Loading direction and the position of fixtures determine the working volume.",
    "ask": "Loaded fixture drawing, bath sequence and floor area"
  },
  {
    "id": "ultrasonic-process-controllers",
    "family": 6,
    "name": "Ultrasonic process controllers",
    "kind": "accessory",
    "description": "Cycle controls coordinate ultrasonic exposure with the rest of the wash programme. Existing generators and monitoring requirements determine the interface.",
    "ask": "Generator model, stages and records required"
  },
  {
    "id": "submersible-ultrasonic-transducers",
    "family": 6,
    "name": "Submersible ultrasonic transducers",
    "kind": "accessory",
    "description": "Immersible units add ultrasonic energy to a compatible tank. Their position must leave room for the basket and avoid interference with handling equipment.",
    "ask": "Tank dimensions, bath chemistry and generator details"
  },
  {
    "id": "basket-transport-systems",
    "family": 6,
    "name": "Basket transport systems",
    "kind": "machine",
    "description": "A transfer system carries loads through wash, rinse and drying stations. The slowest stage and the drain time between baths affect line capacity.",
    "ask": "Station spacing, loaded weight and cycle times"
  },
  {
    "id": "hot-air-dryers",
    "family": 6,
    "name": "Hot air dryers",
    "kind": "machine",
    "description": "Trapped rinse water can survive on an otherwise dry part. Orientations that expose recesses to airflow help determine the drying chamber layout.",
    "ask": "Basket dimensions, temperature limit and dryness test"
  },
  {
    "id": "filtration-and-fluid-handling-units",
    "family": 6,
    "name": "Filtration and fluid handling units",
    "kind": "accessory",
    "description": "Filtering particles and separating floating oil address different sources of contamination. Match the circulation arrangement to what enters the bath.",
    "ask": "Tank volume, contaminant and fluid temperature"
  },
  {
    "id": "cleaning-baskets",
    "family": 6,
    "name": "Cleaning baskets",
    "kind": "accessory",
    "description": "Mesh openings retain small components while letting liquid reach the load. Individual nests can separate polished surfaces during transport.",
    "ask": "Smallest part, basket envelope and load weight"
  },
  {
    "id": "rinse-tanks",
    "family": 6,
    "name": "Rinse tanks",
    "kind": "accessory",
    "description": "A rinse stage removes wash solution carried out on parts and fixtures. Deep cavities and water quality requirements influence the number of stages.",
    "ask": "Carryover, rinse water quality and final residue limit"
  },
  {
    "id": "ultrasonic-mould-cleaners",
    "family": 6,
    "name": "Ultrasonic mould cleaners",
    "kind": "machine",
    "description": "Mould inserts can retain deposits around vents, fine textures and recesses. Support points must protect polished faces during loading.",
    "ask": "Mould weight, deposits and surface treatment"
  },
  {
    "id": "vacuum-solvent-cleaning-machines",
    "family": 6,
    "name": "Vacuum solvent cleaning machines",
    "kind": "machine",
    "description": "A cleaning cycle must suit the residue, part material and subsequent operation. Record the existing cleaner and how the component is inspected after cleaning.",
    "ask": "Solvent compatibility, load geometry and residue limits"
  },
  {
    "id": "vapour-degreasing-systems",
    "family": 6,
    "name": "Vapour degreasing systems",
    "kind": "machine",
    "description": "Solvent vapour condenses on cooler components and carries away soluble soils. The process depends on the contaminant and the permitted solvent system.",
    "ask": "Part material, oil type and site solvent requirements"
  },
  {
    "id": "spray-washers",
    "family": 6,
    "name": "Spray washers",
    "kind": "machine",
    "description": "A basket of open components presents different surfaces to a spray than a deep housing. Provide a loaded basket photograph to help assess access.",
    "ask": "Basket layout, soil and throughput"
  },
  {
    "id": "degreasing-fluids",
    "family": 6,
    "name": "Degreasing fluids",
    "kind": "accessory",
    "description": "Machining oil, grease and polishing wax each place different demands on a cleaner. Consider the residue left on the part before coating or assembly.",
    "ask": "Soil, material, wash method and rinse limits"
  },
  {
    "id": "ultrasonic-cleaning-fluids",
    "family": 6,
    "name": "Ultrasonic cleaning fluids",
    "kind": "accessory",
    "description": "Bath chemistry helps lift residues from recesses during ultrasonic cleaning. Include every exposed material when evaluating compatibility with a mixed load.",
    "ask": "Alloys, coatings, contamination and bath conditions"
  },
  {
    "id": "passivation-lines",
    "family": 7,
    "name": "Passivation lines",
    "kind": "machine",
    "description": "Where a drawing calls for passivation, the finishing route must account for the specified material and acceptance test. Identify the process specification and revision.",
    "ask": "Alloy, acceptance standard and basket capacity"
  },
  {
    "id": "pvd-preparation-systems",
    "family": 7,
    "name": "PVD preparation systems",
    "kind": "machine",
    "description": "A surface can look polished and still carry residue that affects the next operation. Define the coating process and the cleanliness requirement at handover.",
    "ask": "Substrate, coating route and contaminant limits"
  },
  {
    "id": "manual-fluorescent-penetrant-inspection-fpi-stations",
    "family": 7,
    "name": "Manual fluorescent penetrant inspection (FPI) stations",
    "kind": "machine",
    "description": "A workshop checking individual components has different handling needs from a line receiving repeat batches. Describe the parts, inspection sequence and reporting requirements.",
    "ask": "Part envelope, penetrant method and inspection standard"
  },
  {
    "id": "automated-fpi-lines",
    "family": 7,
    "name": "Automated FPI lines",
    "kind": "machine",
    "description": "Repeated inspection batches can move through penetrant application, removal, development and viewing on a timed line. Traceability needs shape the control system.",
    "ask": "Process specification, dwell requirements, load and reporting"
  },
  {
    "id": "flexible-shaft-drive-systems",
    "family": 8,
    "name": "Flexible shaft drive systems",
    "kind": "machine",
    "description": "Access to a narrow rib or a deep pocket can determine the handpiece before the abrasive is chosen. Mark the direction of access and the finish area on a drawing.",
    "ask": "Handpiece, tool shank and access depth"
  },
  {
    "id": "toolroom-magnifiers",
    "family": 8,
    "name": "Toolroom magnifiers",
    "kind": "accessory",
    "description": "The working distance must leave room for the tool and the operator’s hands. A wider field helps when following a long parting line.",
    "ask": "Feature size, viewing distance and lighting"
  },
  {
    "id": "portable-in-situ-grinders-and-polishers",
    "family": 8,
    "name": "Portable in-situ grinders and polishers",
    "kind": "machine",
    "description": "Local preparation lets an inspector examine a fixed component at its installed location. Access around the area determines the head and support needed.",
    "ask": "Surface orientation, preparation area and clearance"
  },
  {
    "id": "magnetic-chucks",
    "family": 8,
    "name": "Magnetic chucks",
    "kind": "accessory",
    "description": "A magnetic chuck holds suitable ferromagnetic work while leaving the upper face accessible. Thin sections and interrupted bases reduce the effective contact area.",
    "ask": "Material, base footprint and part thickness"
  },
  {
    "id": "ultrasonic-polishing-systems",
    "family": 8,
    "name": "Ultrasonic polishing systems",
    "kind": "machine",
    "description": "Small oscillating tools reach mould ribs and narrow cavities where a rotary tool may round an edge. Match the tip profile to the feature.",
    "ask": "Slot width, depth, material and finish"
  },
  {
    "id": "electric-micromotors-and-handpieces",
    "family": 8,
    "name": "Electric micromotors and handpieces",
    "kind": "machine",
    "description": "Compact rotary drives accept different handpieces for detail grinding and polishing. Compare the working speed and torque at the tool with the intended duty.",
    "ask": "Tool shank, speed range and working time"
  },
  {
    "id": "reciprocating-polishing-machines",
    "family": 8,
    "name": "Reciprocating polishing machines",
    "kind": "machine",
    "description": "A short linear stroke follows a groove or flat wall. Stroke clearance at the end of a pocket limits how far the stone can travel.",
    "ask": "Tool size, stroke and pocket geometry"
  },
  {
    "id": "mould-repair-welding-equipment",
    "family": 8,
    "name": "Mould repair welding equipment",
    "kind": "machine",
    "description": "Local build-up can restore a worn feature before re-machining and polishing. The repair area and base metal guide equipment selection.",
    "ask": "Tool steel grade, repair dimensions and finish"
  },
  {
    "id": "laser-marking-systems",
    "family": 8,
    "name": "Laser marking systems",
    "kind": "machine",
    "description": "A permanent part identifier needs enough contrast for the intended reader. Curved faces and varying part heights influence the fixture and focus arrangement.",
    "ask": "Material, mark area, code format and cycle time"
  },
  {
    "id": "toolroom-polishing-accessories",
    "family": 9,
    "name": "Toolroom polishing accessories",
    "kind": "accessory",
    "description": "A broad face may take a felt tool while a narrow feature needs a different shape. Identify the profile to preserve and how close the tool must work to an edge.",
    "ask": "Tool profile, shank size and work material"
  },
  {
    "id": "needle-files",
    "family": 9,
    "name": "Needle files",
    "kind": "accessory",
    "description": "Flat, round and shaped files reach different portions of a mould cavity. Match the cross-section to the smallest internal corner.",
    "ask": "Profile, cut and length"
  },
  {
    "id": "abrasive-sheets-and-strips",
    "family": 9,
    "name": "Abrasive sheets and strips",
    "kind": "accessory",
    "description": "Flexible strips follow contours where a rigid stone would bridge the surface. The backing determines how tightly the strip can bend.",
    "ask": "Width, grit and backing flexibility"
  },
  {
    "id": "polishing-felts",
    "family": 9,
    "name": "Polishing felts",
    "kind": "accessory",
    "description": "A felt bob carries compound into contact with the work. Firm felt supports a defined edge while softer felt conforms to curved surfaces.",
    "ask": "Shape, hardness, diameter and shank"
  },
  {
    "id": "rotary-brushes",
    "family": 9,
    "name": "Rotary brushes",
    "kind": "accessory",
    "description": "Filament material and trim length control how a brush reaches contours and recesses. Consider where loose residue can collect.",
    "ask": "Brush profile, diameter and spindle"
  },
  {
    "id": "wooden-sticks-bobs-and-cones",
    "family": 9,
    "name": "Wooden sticks, bobs and cones",
    "kind": "accessory",
    "description": "Shaped wood carries polishing compound into a groove or corner. A tip shaped to the profile can keep the abrasive away from adjacent details.",
    "ask": "Tip shape, wood preference and dimensions"
  },
  {
    "id": "tungsten-carbide-rotary-burrs",
    "family": 9,
    "name": "Tungsten carbide rotary burrs",
    "kind": "accessory",
    "description": "The cutting head profile controls access to corners, welds and internal radii. Tooth geometry depends on the material being removed.",
    "ask": "Head shape, cut, diameter and shank"
  },
  {
    "id": "rubberised-abrasives",
    "family": 9,
    "name": "Rubberised abrasives",
    "kind": "accessory",
    "description": "An elastic bond allows abrasive points and wheels to follow a contour during blending. The contact width affects how much of an edge is exposed.",
    "ask": "Shape, grit, bond and spindle size"
  },
  {
    "id": "slot-finish-inspection-tools",
    "family": 9,
    "name": "Slot finish inspection tools",
    "kind": "accessory",
    "description": "A recessed surface can hide tool marks from a straight viewing angle. The slot opening and depth determine which inspection tool can reach the face.",
    "ask": "Slot section, viewing direction and finish criterion"
  },
  {
    "id": "abrasive-polishing-stones",
    "family": 9,
    "name": "Abrasive polishing stones",
    "kind": "accessory",
    "description": "Select the shape to reach the marks without changing the surrounding profile. Report the work material and the previous machining operation.",
    "ask": "Stone profile, grit and length"
  },
  {
    "id": "ceramic-fibre-stones",
    "family": 9,
    "name": "Ceramic fibre stones",
    "kind": "accessory",
    "description": "Slender ceramic tools fit narrow grooves and ribs. Unsupported length and the holder affect control at the tip.",
    "ask": "Rib depth, section size and holder"
  },
  {
    "id": "mounted-grinding-stones",
    "family": 9,
    "name": "Mounted grinding stones",
    "kind": "accessory",
    "description": "A shank-mounted stone reaches internal profiles with a rotary handpiece. Check the maximum head size that can pass through the opening.",
    "ask": "Head profile, grit, shank and drive speed"
  },
  {
    "id": "specialty-profiling-stones",
    "family": 9,
    "name": "Specialty profiling stones",
    "kind": "accessory",
    "description": "A shaped stone can follow a non-standard radius or taper while protecting the adjoining flat. A section drawing helps define its working edge.",
    "ask": "Profile drawing, bond and abrasive"
  },
  {
    "id": "stone-holders",
    "family": 9,
    "name": "Stone holders",
    "kind": "accessory",
    "description": "A holder supports the stone near the work and determines how much length remains exposed. Match the clamping slot to the stone section.",
    "ask": "Stone dimensions and hand or machine use"
  },
  {
    "id": "stoning-oil",
    "family": 9,
    "name": "Stoning oil",
    "kind": "accessory",
    "description": "Oil carries loose particles away from the contact between stone and steel. Check compatibility with the stone bond and downstream cleaning.",
    "ask": "Stone type, substrate and pack volume"
  },
  {
    "id": "toolroom-polishing-compounds",
    "family": 9,
    "name": "Toolroom polishing compounds",
    "kind": "accessory",
    "description": "Compounds transfer abrasive from felt, wood or a brush to the mould surface. Choose a grade in relation to the marks left by stoning.",
    "ask": "Tool material, previous grit and target appearance"
  },
  {
    "id": "abrasive-cut-off-machines",
    "family": 10,
    "name": "Abrasive cut-off machines",
    "kind": "machine",
    "description": "Plan where the cut must pass before choosing a machine. Mark the region that must remain available for examination and the stock left for preparation.",
    "ask": "Section size, alloy and clamping area"
  },
  {
    "id": "precision-sectioning-saws",
    "family": 10,
    "name": "Precision sectioning saws",
    "kind": "machine",
    "description": "A fine cut preserves a small region for microscopy. Blade width, feed control and fixture alignment matter when very little material can be lost.",
    "ask": "Specimen size, cut location and permissible material loss"
  },
  {
    "id": "cut-off-wheels-blades-and-coolants",
    "family": 10,
    "name": "Cut-off wheels, blades and coolants",
    "kind": "accessory",
    "description": "A cutting consumable must suit both the sample and the spindle. The wheel bond and coolant influence how much preparation the cut face needs.",
    "ask": "Machine, wheel diameter, bore and sample material"
  },
  {
    "id": "hot-mounting-presses",
    "family": 10,
    "name": "Hot mounting presses",
    "kind": "machine",
    "description": "Mounting can support an edge and give small specimens a consistent shape for later operations. Identify any heat-sensitive features or pores that must be preserved.",
    "ask": "Mount diameter, resin, sample height and daily volume"
  },
  {
    "id": "vacuum-impregnation-systems",
    "family": 10,
    "name": "Vacuum impregnation systems",
    "kind": "machine",
    "description": "Resin can support pores and cracks in a fragile specimen before grinding. The voids that need filling and the working time of the resin shape the process.",
    "ask": "Porosity, sample count and resin type"
  },
  {
    "id": "hot-mounting-resins",
    "family": 10,
    "name": "Hot mounting resins",
    "kind": "accessory",
    "description": "The mount can support a fragile edge or provide a conductive path for examination. Select the resin around the preparation and imaging methods.",
    "ask": "Press, specimen material and edge retention needs"
  },
  {
    "id": "cold-mounting-resins-and-acrylics",
    "family": 10,
    "name": "Cold mounting resins and acrylics",
    "kind": "accessory",
    "description": "A cast mount surrounds irregular specimens without a press. Cure temperature and clarity matter for sensitive samples and visible alignment marks.",
    "ask": "Sample sensitivity, mould size and cure requirements"
  },
  {
    "id": "mounting-moulds-and-clips",
    "family": 10,
    "name": "Mounting moulds and clips",
    "kind": "accessory",
    "description": "Clips hold the examination plane in position while resin sets. The outside shape of the finished mount must also fit the grinding holder.",
    "ask": "Mount diameter, sample thickness and orientation"
  },
  {
    "id": "laboratory-grinding-and-polishing-machines",
    "family": 11,
    "name": "Laboratory grinding and polishing machines",
    "kind": "machine",
    "description": "Preparing a section for examination starts with the damage left by cutting. State which features must remain visible at the edge and how the sample is held.",
    "ask": "Number of mounts, platen size and preparation sequence"
  },
  {
    "id": "grinding-papers-and-discs",
    "family": 11,
    "name": "Grinding papers and discs",
    "kind": "accessory",
    "description": "The first grinding stage makes a common plane across the mount. Later grades remove the marks left by that stage before polishing.",
    "ask": "Platen diameter, attachment and abrasive grades"
  },
  {
    "id": "grinding-heads-and-specimen-holders",
    "family": 11,
    "name": "Grinding heads and specimen holders",
    "kind": "accessory",
    "description": "A holder keeps mounts positioned across a moving platen. The head and loading method affect how samples of different heights contact the disc.",
    "ask": "Machine model, mount count, diameter and load method"
  },
  {
    "id": "metallographic-polishing-cloths-and-suspensions",
    "family": 11,
    "name": "Metallographic polishing cloths and suspensions",
    "kind": "accessory",
    "description": "The aim is to reveal the structure of a sample without confusing preparation marks with features of the material. Include a representative micrograph if available.",
    "ask": "Material, feature of interest, cloth and particle size"
  },
  {
    "id": "electrolytic-polishing-and-etching-machines",
    "family": 11,
    "name": "Electrolytic polishing and etching machines",
    "kind": "machine",
    "description": "Electrolytic preparation can expose a metal surface for structural examination with minimal mechanical contact. Define the area to be polished and the detail to reveal.",
    "ask": "Alloy, exposed area and examination method"
  },
  {
    "id": "high-volume-sample-preparation-lines",
    "family": 11,
    "name": "High-volume sample preparation lines",
    "kind": "machine",
    "description": "Repeat batches can share a sequence of grinding, polishing and cleaning stations. Changes in specimen size and material determine how often the setup changes.",
    "ask": "Samples per shift, mount sizes and process sequence"
  },
  {
    "id": "hardness-testers",
    "family": 12,
    "name": "Hardness testers",
    "kind": "machine",
    "description": "The required test scale and usable test area determine what instrument to consider. Include the smallest feature and its distance from an edge.",
    "ask": "Test method, load range, part size and reporting"
  },
  {
    "id": "inverted-metallurgical-microscopes",
    "family": 12,
    "name": "Inverted metallurgical microscopes",
    "kind": "machine",
    "description": "A prepared face rests over the objective, leaving space above the stage for a tall specimen. The contact area must support the part securely.",
    "ask": "Sample mass, flat area and magnification"
  },
  {
    "id": "upright-microscopes",
    "family": 12,
    "name": "Upright microscopes",
    "kind": "machine",
    "description": "An objective above the specimen gives access to an upward-facing feature. Check the working clearance with the tallest mounted sample.",
    "ask": "Sample height, field size and lighting"
  },
  {
    "id": "semiconductor-inspection-microscopes",
    "family": 12,
    "name": "Semiconductor inspection microscopes",
    "kind": "machine",
    "description": "Reflected illumination reveals surface features on wafers and patterned substrates. Stage travel determines how much of the sample can be inspected in one setup.",
    "ask": "Wafer size, feature width and imaging needs"
  },
  {
    "id": "trinocular-microscopes",
    "family": 12,
    "name": "Trinocular microscopes",
    "kind": "machine",
    "description": "A separate camera port supports documentation alongside binocular viewing. Match the port and adapter to the sensor and required field.",
    "ask": "Camera format, field size and observation mode"
  },
  {
    "id": "stereo-microscopes",
    "family": 12,
    "name": "Stereo microscopes",
    "kind": "machine",
    "description": "Two viewing paths give depth cues for examining fractures, burrs and assembled parts. Working distance matters when manipulating the sample.",
    "ask": "Part size, working clearance and zoom range"
  },
  {
    "id": "polarising-microscopes",
    "family": 12,
    "name": "Polarising microscopes",
    "kind": "machine",
    "description": "Polarised light helps distinguish optical properties in mineral sections. Choose illumination and stage arrangements for the specimen and observation method.",
    "ask": "Slide format, transmitted or reflected light and objectives"
  },
  {
    "id": "microscope-cameras",
    "family": 12,
    "name": "Microscope cameras",
    "kind": "accessory",
    "description": "Start with the smallest feature the operator must distinguish and the area that must appear in one view. Specify whether images need to be recorded.",
    "ask": "Microscope port, sensor, image scale and software"
  },
  {
    "id": "self-adjusting-sleeves-and-floating-holders",
    "family": 13,
    "name": "Self-adjusting sleeves and floating holders",
    "kind": "accessory",
    "description": "Compliance allows a finishing tool to follow small variations in a machined path. The direction of movement must suit the feature being finished.",
    "ask": "Spindle interface, tool diameter and required travel"
  },
  {
    "id": "cnc-lathe-deburring-tools",
    "family": 13,
    "name": "CNC lathe deburring tools",
    "kind": "accessory",
    "description": "A turning centre can finish an edge during the machining cycle. Tool approach depends on turret clearance and the direction of rotation.",
    "ask": "Turret interface, part drawing and burr location"
  },
  {
    "id": "cnc-deburring-brushes",
    "family": 13,
    "name": "CNC deburring brushes",
    "kind": "accessory",
    "description": "Brush filaments reach several edges of a contoured face in one path. Trim length and contact width affect access around raised features.",
    "ask": "Material, brush diameter and edge condition"
  },
  {
    "id": "cnc-deburring-wheels",
    "family": 13,
    "name": "CNC deburring wheels",
    "kind": "accessory",
    "description": "A wheel presents a narrow contact band to a long edge. Wheel thickness and mounting clearance limit access near shoulders.",
    "ask": "Edge length, wheel envelope and spindle"
  },
  {
    "id": "cross-hole-deburring-tools",
    "family": 13,
    "name": "Cross-hole deburring tools",
    "kind": "accessory",
    "description": "For a cross-hole burr, the intersection can matter more than the outside profile. Mark both bores, the burr location and the allowed edge break.",
    "ask": "Bore diameters, intersection angle and material"
  },
  {
    "id": "back-burr-cutters",
    "family": 13,
    "name": "Back burr cutters",
    "kind": "accessory",
    "description": "A cutter reaching through the bore can finish the reverse edge from the accessible side. Check the space beyond the hole for the cutting path.",
    "ask": "Through diameter, rear clearance and edge break"
  },
  {
    "id": "burrless-chamfering-tools",
    "family": 13,
    "name": "Burrless chamfering tools",
    "kind": "accessory",
    "description": "A controlled bevel can finish the mouth of a hole in the machining cycle. The permissible chamfer width governs the tool profile.",
    "ask": "Chamfer angle, diameter and tolerance"
  },
  {
    "id": "hole-deburring-tools",
    "family": 13,
    "name": "Hole deburring tools",
    "kind": "accessory",
    "description": "The entry and exit of a drilled hole can carry different burrs. Identify the edges that need finishing and any nearby step that restricts access.",
    "ask": "Hole depth, diameter and edge limits"
  },
  {
    "id": "stone-mounted-points",
    "family": 13,
    "name": "Stone mounted points",
    "kind": "accessory",
    "description": "A profiled point reaches local burrs inside a pocket. The largest usable stone is limited by both the entry and the radius at the bottom.",
    "ask": "Point shape, grit and shank"
  },
  {
    "id": "machining-mark-removal-tools",
    "family": 13,
    "name": "Machining mark removal tools",
    "kind": "accessory",
    "description": "A finishing pass blends cutter tracks on a milled surface. Preserve critical edges by identifying the allowable change to the profile.",
    "ask": "Step height, surface finish and dimensional allowance"
  },
  {
    "id": "geological-cutting-machines",
    "family": 14,
    "name": "Geological cutting machines",
    "kind": "machine",
    "description": "A rock saw divides a core or block while preserving the orientation required for examination. Fragile layers can require support close to the cut.",
    "ask": "Core diameter, mineral type and cutting plane"
  },
  {
    "id": "thin-section-mounting-fixtures",
    "family": 14,
    "name": "Thin-section mounting fixtures",
    "kind": "accessory",
    "description": "A bonding fixture positions a slice on a slide while the adhesive cures. Even support across the slide helps keep the assembly aligned.",
    "ask": "Slide size, specimen footprint and adhesive"
  },
  {
    "id": "multi-sample-thin-section-machines",
    "family": 14,
    "name": "Multi-sample thin-section machines",
    "kind": "machine",
    "description": "Multiple slide positions let a laboratory prepare batches together. The holder must accommodate incoming thickness differences across the batch.",
    "ask": "Slides per batch, starting thickness and variation limit"
  },
  {
    "id": "thin-section-cutting-and-grinding-machines",
    "family": 14,
    "name": "Thin-section cutting and grinding machines",
    "kind": "machine",
    "description": "A section prepared for microscopy needs support from the first cut to the final polish. Provide the slide dimensions, specimen type and required thickness variation.",
    "ask": "Rock type, glass dimensions and finished thickness"
  },
  {
    "id": "thin-section-polishers",
    "family": 14,
    "name": "Thin-section polishers",
    "kind": "machine",
    "description": "An exposed section intended for reflected light needs a polish that preserves boundaries between hard and soft phases.",
    "ask": "Minerals, surface requirement and slide size"
  },
  {
    "id": "geological-lapping-machines",
    "family": 14,
    "name": "Geological lapping machines",
    "kind": "machine",
    "description": "Lapping brings a bonded section toward its target thickness across the slide. Abrasive choice depends on the mineral mix and the stock left by cutting.",
    "ask": "Starting thickness, target, slide holder and mineral phases"
  },
  {
    "id": "vacuum-jigs",
    "family": 14,
    "name": "Vacuum jigs",
    "kind": "accessory",
    "description": "A vacuum jig holds a slide against a reference face during preparation. The sealing area must fit the glass without covering the working section.",
    "ask": "Glass dimensions, mounting face and machine"
  },
  {
    "id": "vibratory-polishers",
    "family": 14,
    "name": "Vibratory polishers",
    "kind": "machine",
    "description": "Gentle relative movement between specimen and cloth supports extended final polishing. Sample mass and holder stability affect contact across the face.",
    "ask": "Sample size, material, holder and final examination"
  },
  {
    "id": "petrography-consumables",
    "family": 14,
    "name": "Petrography consumables",
    "kind": "accessory",
    "description": "Slides, bonding resins and graded abrasives support the section from mounting through final polish. Optical requirements can influence the choice of adhesive.",
    "ask": "Slide format, resin properties and abrasive sequence"
  },
  {
    "id": "spectroscopy-surface-grinders",
    "family": 15,
    "name": "Spectroscopy surface grinders",
    "kind": "machine",
    "description": "The analytical method determines what surface condition and contamination controls are needed. State the alloy and how the specimen arrives at the preparation station.",
    "ask": "Analysis method, sample geometry and abrasive restrictions"
  },
  {
    "id": "automatic-specimen-milling-machines",
    "family": 15,
    "name": "Automatic specimen milling machines",
    "kind": "machine",
    "description": "Milling exposes a fresh metal face for analysis. Fixture repeatability and the available depth of cut matter when cast samples vary in shape.",
    "ask": "Alloy, sample range and required analysis area"
  },
  {
    "id": "pendulum-grinders",
    "family": 15,
    "name": "Pendulum grinders",
    "kind": "machine",
    "description": "The swinging grinding head sweeps over a clamped sample. The sample seat and abrasive must suit the shape and composition of the metal.",
    "ask": "Specimen diameter, alloy and surface requirement"
  },
  {
    "id": "handheld-flat-seat-valve-grinders",
    "family": 16,
    "name": "Handheld flat-seat valve grinders",
    "kind": "machine",
    "description": "A hand-guided head reaches flat sealing tracks in gate valves. Available clearance inside the body determines the head diameter and reach.",
    "ask": "Seat range, depth and access opening"
  },
  {
    "id": "globe-control-and-safety-valve-grinders",
    "family": 16,
    "name": "Globe, control and safety valve grinders",
    "kind": "machine",
    "description": "Interchangeable tooling can address flat or conical seats in different bodies. The seat angle and the centring surface determine which head fits.",
    "ask": "Valve type, cone angle and seat diameter"
  },
  {
    "id": "universal-face-disc-and-wedge-grinders",
    "family": 16,
    "name": "Universal face, disc and wedge grinders",
    "kind": "machine",
    "description": "A workshop handling seats and loose wedges needs a way to locate each face. Compare the mounting arrangement for the body with the support needed for a loose disc.",
    "ask": "Component drawings, face sizes and mounting points"
  },
  {
    "id": "compact-portable-valve-grinders",
    "family": 16,
    "name": "Compact portable valve grinders",
    "kind": "machine",
    "description": "Short access paths and surrounding pipework can restrict the drive position. A compact unit suits locations with limited space over the opening.",
    "ask": "Headroom, entry diameter and seat depth"
  },
  {
    "id": "gate-and-parallel-slide-valve-grinders",
    "family": 16,
    "name": "Gate and parallel slide valve grinders",
    "kind": "machine",
    "description": "Opposing flat seats leave a restricted space for a grinding head. Include the separation between faces as well as the diameter of each track.",
    "ask": "Seat gap, wedge angle and working depth"
  },
  {
    "id": "multi-valve-grinding-systems",
    "family": 16,
    "name": "Multi-valve grinding systems",
    "kind": "machine",
    "description": "A shared drive with application-specific heads helps a service team cover several valve types. Group the fleet by seat form and access requirements.",
    "ask": "Valve list, seat ranges and drive preference"
  },
  {
    "id": "flat-and-angled-seat-grinders",
    "family": 16,
    "name": "Flat and angled seat grinders",
    "kind": "machine",
    "description": "The grinding head must follow the seat inclination across the contact band. A section drawing establishes the angle relative to the valve axis.",
    "ask": "Seat angle, band width and centring diameter"
  },
  {
    "id": "portable-valve-cutting-milling-and-grinding-machines",
    "family": 16,
    "name": "Portable valve cutting, milling and grinding machines",
    "kind": "machine",
    "description": "A damaged seat may require machining before final grinding. The body must provide a mounting reference for the cutting and finishing heads.",
    "ask": "Body drawing, damage depth and machining allowance"
  },
  {
    "id": "valve-grinding-discs-and-consumables",
    "family": 16,
    "name": "Valve grinding discs and consumables",
    "kind": "accessory",
    "description": "Replacement discs and abrasive components must match the drive head and the seat geometry. Include the tool identification and a photograph of the mounting face.",
    "ask": "Drive model, attachment, disc size and grade"
  },
  {
    "id": "used-and-ex-demo-cleaning-equipment",
    "family": 17,
    "name": "Used and ex-demo cleaning equipment",
    "kind": "machine",
    "description": "Compare previously demonstrated wash systems against your loaded basket and cleaning process. Request the current inventory and a condition report.",
    "ask": "Basket size, process and installation location"
  },
  {
    "id": "refurbished-metallography-machines",
    "family": 17,
    "name": "Refurbished metallography machines",
    "kind": "machine",
    "description": "A previously used laboratory machine needs the correct holders and consumables for your samples. Ask which accessories and service records accompany the available unit.",
    "ask": "Preparation stage, sample sizes and utilities"
  },
  {
    "id": "second-hand-lapping-machines",
    "family": 17,
    "name": "Second-hand lapping machines",
    "kind": "machine",
    "description": "Check available machines against the ring capacity and plate condition your process needs. Request a current list with tooling and inspection records.",
    "ask": "Plate range, part drawing and required accessories"
  },
  {
    "id": "lap-300",
    "family": 0,
    "name": "300 mm lapping machine",
    "kind": "machine",
    "description": "A 300 mm benchtop layout keeps small-part lapping close to a measuring station. Allow room beside the plate for a clean tray and the inspection tools.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-15",
    "family": 0,
    "name": "15 inch lapping machine",
    "kind": "machine",
    "description": "Compare a 15 inch machine with the fixture for your smallest repeat batches. A ring layout should allow each part to move without hitting the next.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-18",
    "family": 0,
    "name": "18 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-18 carries three rings with a 170 mm internal diameter on a 457 mm plate. Leave space within each ring for the fixture wall when estimating capacity.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-20",
    "family": 0,
    "name": "20 inch lapping machine",
    "kind": "machine",
    "description": "A 20 inch plate can serve a dedicated production cell. Mark the full batch on a layout drawing, including the gaps needed to unload thin components.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-24",
    "family": 0,
    "name": "24 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-24 pairs a 610 mm plate with three rings of 229 mm internal diameter. Compare the space inside one ring with your largest seal and its backing fixture.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-28",
    "family": 0,
    "name": "28 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-28 uses a 712 mm plate and a 3 HP drive. Each of its three rings has a 270 mm opening for work and tooling.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-36",
    "family": 0,
    "name": "36 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-36 gives each station a 360 mm ring opening on a 915 mm plate. A section through the component helps establish how a pressure pad will meet the back face.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-40",
    "family": 0,
    "name": "40 inch lapping machine",
    "kind": "machine",
    "description": "For a 40 inch machine, compare the working track with the contact band on your largest component. A broad disc and a narrow seal of equal diameter put different demands on the lap.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-48",
    "family": 0,
    "name": "48 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-48 has a 1220 mm plate driven by a 10 HP motor. Check the loaded fixture envelope against the 500 mm opening in each ring.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-56",
    "family": 0,
    "name": "56 inch lapping machine",
    "kind": "machine",
    "description": "The MLP-56 combines a 1425 mm plate with three 530 mm ring openings. Include the weight of the loaded holder when planning how parts will move on and off the machine.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-72",
    "family": 0,
    "name": "72 inch lapping machine",
    "kind": "machine",
    "description": "On a 72 inch machine, handling can take a significant part of the batch cycle. Include the loading method, lift clearance and operator access with your part layout.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-84",
    "family": 0,
    "name": "84 inch lapping machine",
    "kind": "machine",
    "description": "An 84 inch lapping station needs space for plate maintenance as well as production. Show where the plate and fixtures can be lifted clear of the surrounding equipment.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  },
  {
    "id": "lap-120",
    "family": 0,
    "name": "120 inch lapping machine",
    "kind": "machine",
    "description": "For a 120 inch plate, plan the route from the workshop entrance to the installation area early. Include site access, available lifting capacity and a drawing of the largest workpiece.",
    "ask": "Largest part, quantity per ring, working load and site supply"
  }
];
