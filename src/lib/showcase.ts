export const RANGE_MACHINES = [
  {
    "key": "original",
    "name": "Micro MLP 42 - Grey",
    "number": 1,
    "model": "micro-mlp42.glb?v=a433685b4d7c",
    "poster": "machine-poster.png?v=a433685b4d7c",
    "watermark": "MLP 42",
    "eyebrow": "MACHINE 1 / MICRO MLP 42",
    "intro": "Meet the Micro MLP 42 lapping machine. Explore its working assembly, pneumatic controls and every considered detail.",
    "strip": [
      [
        "MODEL",
        "MLP 42",
        ""
      ],
      [
        "SUPPLY",
        "415",
        "V"
      ],
      [
        "FREQUENCY",
        "50",
        "Hz"
      ],
      [
        "ELECTRICAL",
        "3",
        "phase"
      ]
    ],
    "tagline": [
      "Built around",
      "the working surface."
    ],
    "details": [
      {
        "image": "insert.png",
        "alt": "Isolated top view of the circular insert, with one central hole and six surrounding holes",
        "title": "The working insert",
        "description": "A circular perforated insert sits within the surrounding ring, beneath the suspended head."
      },
      {
        "image": "valve.png",
        "alt": "Close-up of a manual pneumatic valve, downward black lever, brass fittings and blue air lines",
        "title": "Individual pneumatic control",
        "description": "Three cylinder stations, each with its own manual valve, lever and connected air lines."
      },
      {
        "image": "console.png",
        "alt": "Sloped control panel with start and stop buttons, an emergency control and the original Micro nameplate",
        "title": "At the operator’s hand",
        "description": "A sloped console brings the machine’s buttons, selectors and speed control together."
      }
    ],
    "note": "Specifications shown on the supplied machine nameplate.",
    "specs": [
      [
        "Manufacturer",
        "Amardeep Enterprise"
      ],
      [
        "Machine",
        "Micro Lapping Machine"
      ],
      [
        "Model",
        "MLP 42"
      ],
      [
        "Supply voltage",
        "415 V"
      ],
      [
        "Frequency",
        "50 Hz"
      ],
      [
        "Phase",
        "3 phase"
      ],
      [
        "Serial number",
        "297"
      ]
    ]
  },
  {
    "key": "blue",
    "name": "Micro MLP 42 - Blue",
    "number": 2,
    "model": "micro-blue.glb?v=37145edd385e",
    "poster": "blue-poster.png?v=37145edd385e",
    "watermark": "MICRO",
    "eyebrow": "MACHINE 2 / MICRO",
    "intro": "Explore the blue Micro lapping machine, with three working stations, a silver working surface and air controls mounted at the operator’s side.",
    "strip": [
      [
        "MACHINE",
        "Machine 2",
        ""
      ],
      [
        "WORKING STATIONS",
        "3",
        ""
      ],
      [
        "FINISH",
        "RAL",
        "5002"
      ],
      [
        "CONTROLS",
        "Pneumatic",
        ""
      ]
    ],
    "tagline": [
      "Explore a different",
      "machine configuration."
    ],
    "details": [
      {
        "image": "blue-working.png",
        "alt": "Three plain slotted rings over a continuous silver working plate",
        "title": "The working assembly",
        "description": "Three slotted rings sit on a shared working surface beneath thin, raised pressure discs."
      },
      {
        "image": "blue-controls.png",
        "alt": "Gauge, filter and lubricator mounted below the front Micro nameplate",
        "title": "Air controls up front",
        "description": "The filter, regulator and lubricator face the operator, with the connected air line routed back to the machine."
      },
      {
        "image": "blue-poster.png",
        "alt": "Blue machine with its ivory control face and blue console",
        "title": "The blue machine",
        "description": "Ultramarine panels, a pale blue-grey frame and an ivory control face distinguish this machine."
      }
    ],
    "note": "Configuration shown for the blue machine. Contact us for its electrical and production specifications.",
    "specs": [
      [
        "Manufacturer",
        "Amardeep Enterprise"
      ],
      [
        "Machine",
        "Micro Lapping Machine"
      ],
      [
        "Configuration",
        "Blue machine"
      ],
      [
        "Working stations",
        "3"
      ],
      [
        "Panel finish",
        "RAL 5002 blue"
      ],
      [
        "Frame",
        "Pale blue-grey"
      ],
      [
        "Air controls",
        "Front, operator-facing"
      ]
    ]
  }
] as const;

export type ShowcaseMachine = (typeof RANGE_MACHINES)[number];
