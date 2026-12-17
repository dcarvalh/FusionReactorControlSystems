// All text content for the site lives here, as one plain object.

window.CONTENT = {
  site: {
    title: "Fusion Reactor Control Systems",
    author: "David Carvalho",
    repoUrl: "https://github.com/dcarvalh/FusionReactorControlSystems",
    repoLabel: "Source on GitHub",
    footer:
      "Simplified, TCV-inspired illustration for learning. " +
      "Not an official representation of TCV or EPFL."
  },

  nav: {
    home: "Select your machine",
    why: "Why I built this"
  },

  views: {
    home: {
      title: "Select your machine",
      intro:
        "Fusion companies are building different kinds of machines. " +
        "Pick one to see its main parts and how they are controlled."
    },
    tokamak: {
      back: "← All machines",
      title: "Tokamak",
      inspired:
        "Inspired by TCV (Tokamak à Configuration Variable) at EPFL's Swiss Plasma Center, Lausanne",
      intro:
        "The whole machine in 3D, and a poloidal cross-section: a slice through the doughnut. " +
        "Select a part in either view to see what it does.",
      overviewLabel: "3D cutaway · cyan plane = the slice below",
      overviewUnavailable:
        "The 3D view could not start in this browser. The cross-section below shows the same machine.",
      crossSectionLabel: "Cross-section · TCV-inspired · illustrative, not to scale",
      axisLabel: "axis of the doughnut",
      vesselLabel: "vacuum vessel",
      labels: {
        plasma: "Plasma",
        tf: "Toroidal field coil",
        pf: "Shaping coils",
        cs: "Central solenoid"
      },
      listTitle: "All parts",
      panelEmpty: "Click any part of the machine, in the 3D view or the cross-section, for more info.",
      panelEmptyTouch: "Tap any part of the machine, in the 3D view or the cross-section, for more info.",
      clickHint: "Click a part for more info",
      tapHint: "Tap a part for more info",
      panelLabels: {
        does: "What it does",
        tech: "Key technologies",
        control: "How it's controlled",
        testing: "How it's tested",
        monitoring: "What's monitored",
        diagram: "Block diagram",
        sources: "Sources"
      },
      modes: { simple: "Simple", complete: "Complete" },
      modeLabel: "Level of detail",
      sourcesLabel: "Sources"
    },
    why: {
      title: "Why I built this",
      intro:
        "I wanted to learn how nuclear fusion reactors really work."
    }
  },

  // Home page cards. Only the tokamak is active for now.
  machines: [
    {
      id: "tokamak",
      name: "Tokamak",
      active: true,
      summary:
        "A doughnut of plasma; a current flowing in the plasma helps hold it.",
      examples: "Example of a company building this type: Commonwealth Fusion Systems.",
      cta: "Explore the tokamak →"
    },
    {
      id: "stellarator",
      name: "Stellarator",
      active: false,
      summary:
        "Twisted 3D coils create the whole magnetic cage, so no plasma current is needed.",
      examples: "Examples of companies building this type: Proxima Fusion, Type One Energy."
    },
    {
      id: "mirror",
      name: "Magnetic mirror",
      active: false,
      summary:
        "A straight magnetic tube; strong magnets at both ends turn particles back, though some leak out.",
      examples: "Example of a company building this type: Realta Fusion."
    }
  ],
  comingSoon: "Coming soon",

  // "Why I built this" tab.
  why: {
    motivation: {
      title: "Why this page exists",
      points: [
        "Curiosity: I wanted to learn about nuclear fusion reactors. Science and " +
          "technology excite me, and fusion is one I wanted to understand properly.",
        "Understanding: I built the 3D cutaway and the cross-section from an " +
          "infographic of EPFL's TCV, to understand all the parts of the machine, then " +
          "corrected them against published papers.",
        "Motivation: I come from control software, so I wanted to map how a tokamak's " +
          "parts are controlled, tested and monitored."
      ]
    },
    showcase: {
      title: "What this page demonstrates",
      items: [
        {
          heading: "Fast learner.",
          text:
            "My knowledge of nuclear fusion reactors was quite limited. Building this " +
            "page was my way of learning how these machines work."
        },
        {
          heading: "Control systems approach.",
          text:
            "I looked at the machine the way I look at any control system: sensors, " +
            "estimation, controller, actuator, testing, monitoring. The same pattern as my " +
            "SCADA and hardware-in-the-loop work at CERN."
        },
        {
          heading: "Complex systems, explained simply.",
          text:
            "Written for an engineer outside fusion: the 3D view, the cross-section and " +
            "the shape picker do most of the explaining."
        },
        {
          heading: "Hands-on builder.",
          text:
            "A 3D cutaway, an interactive cross-section, drawn plasma shapes that morph: " +
            "plain HTML, CSS and JavaScript (three.js for the 3D), tested and deployed " +
            "like a small product."
        },
        {
          heading: "Accuracy first.",
          text:
            "Every number has a source, and every paper used is referenced. What I could " +
            "not check against a source, I left out or kept general: when unsure, I said less."
        }
      ]
    },
    // From David's CV (Sep 2026) and cover letter. Every line names a real
    // system, tool or deliverable.
    fit: {
      title: "Experience beyond this page",
      intro: "My experience, from supervision down to real-time control hardware.",
      columns: { layer: "Layer", done: "What I've done", status: "Status" },
      statusLabels: {
        shipped: "Shipped in production",
        adjacent: "Adjacent",
        learning: "Learning now",
        personal: "Personal project"
      },
      rows: [
        {
          layer: "Supervisory & SCADA",
          speed: "seconds",
          done: ["WinCC OA and CTRL++ at CERN; C# and SQL and zenon at SKAN"],
          status: "shipped"
        },
        {
          layer: "Distributed control & integration",
          speed: "ms",
          done: ["CERN power converter plants: tens of Siemens PLCs, thousands of IO points; IEC-104, MODBUS, PROFINET, PROFIBUS, OPC-UA"],
          status: "shipped"
        },
        {
          layer: "Testing & hardware-in-the-loop",
          done: ["Led CERN's Python CI/CD framework for HIL and functional tests (pytest, GitLab CI)"],
          status: "shipped"
        },
        {
          layer: "Validation & commissioning",
          done: ["GMP test plans and on-site acceptance at SKAN; SCADA testing through CERN's Long Shutdown 2"],
          status: "shipped"
        },
        {
          layer: "Operations & support",
          done: ["24/7 standby at CERN; coordinated a five-person support team"],
          status: "shipped"
        },
        {
          layer: "Real-time control hardware",
          done: ["Supported real-time control hardware by integrating PLCs and custom current-regulation hardware into the SCADA"],
          status: "shipped"
        }
      ],
      links: [
        { label: "Website", url: "https://davidcarvalho.work" },
        { label: "GitHub", url: "https://github.com/dcarvalh" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/dcarvalh/" },
        { label: "Email", url: "mailto:david.belo.carvalho@gmail.com" }
      ]
    }
  },

  // All sources, referenced by key from parts and shapes. Every number must come from one of these.
  // Sources without a url are cited as plain text: their links (ScienceDirect, EPFL Moodle)
  // fail for readers without a login, so they are not linked.
  sources: {
    tcvWiki: { title: "Wikipedia: Tokamak à configuration variable", url: "https://en.wikipedia.org/wiki/Tokamak_%C3%A0_configuration_variable" },
    epflShapes: { title: "EPFL Swiss Plasma Center: TCV plasma shapes", url: "https://www.epfl.ch/research/domains/swiss-plasma-center/tcv-plasma-shapes/" },
    ippTokamak: { title: "Max Planck Institute for Plasma Physics: Tokamak", url: "https://www.ipp.mpg.de/14869/tokamak" },
    ravensbergen2021: { title: "Ravensbergen et al., Real-time feedback control of the impurity emission front in tokamak divertor plasmas, Nature Communications (2021)", url: "https://www.nature.com/articles/s41467-021-21268-3" },
    degrave2022: { title: "Degrave et al., Magnetic control of tokamak plasmas through deep reinforcement learning, Nature 602 (2022)", url: "https://www.nature.com/articles/s41586-021-04301-9" },
    moret1996: { title: "Moret et al., Magnetic measurements on the TCV tokamak, CRPP report LRP 521/95 (1996)", url: "https://inis.iaea.org/records/fza6g-awz50/files/28024313.pdf" },
    hofmann1997: { title: "Hofmann et al., Feedback stabilization of axisymmetric modes in the TCV tokamak using active coils inside and outside the vacuum vessel (1997)", url: "https://www.osti.gov/etdeweb/biblio/587784" },
    dutch1995: { title: "Dutch et al., Comparison of experimental and theoretical growth rates of the vertical instability in TCV (1995)", url: "https://www.osti.gov/etdeweb/biblio/176266" },
    coda2010: { title: "Coda, Progress and scientific results in the TCV tokamak (2010)", url: "https://www.osti.gov/etdeweb/biblio/21562879" },
    porcelli2023: { title: "Porcelli et al., Vertical displacements close to ideal-MHD marginal stability in tokamak plasmas, Fundamental Plasma Physics 5 (2023)" },
    epflIntro: { title: "EPFL Swiss Plasma Center: Introduction to TCV", url: "https://www.epfl.ch/research/domains/swiss-plasma-center/introduction-to-tcv/" },
    epflHistory: { title: "EPFL Swiss Plasma Center: History of TCV", url: "https://www.epfl.ch/research/domains/swiss-plasma-center/history-of-tcv/" },
    tracey2023: { title: "Tracey et al., Towards practical reinforcement learning for tokamak magnetic control (2023)", url: "https://arxiv.org/abs/2307.11546" },
    grandin2026: { title: "Grandin et al., Experimental validation of a fast control-oriented, physics-informed surrogate model for plasma equilibrium reconstruction in the TCV tokamak (2026)", url: "https://arxiv.org/abs/2606.09487" },
    theiler2026: { title: "Theiler et al., Progress and innovations in the TCV tokamak research programme, Nuclear Fusion 66 (2026)", url: "https://www.osti.gov/biblio/3374926" },
    epflCourse2024: { title: "EPFL Swiss Plasma Center, Nuclear Fusion and Plasma Physics, Problem Set 7 (2024)" }
  },

  // The 4 tokamak parts, following EPFL's TCV infographic.
  // A section left out of a part (control, testing, monitoring, diagram) is not shown.
  parts: [
    {
      id: "plasma",
      name: "Plasma",
      summary:
        "The hot gas being controlled. It follows the magnetic " +
        "field lines, which wind around the doughnut on nested surfaces.",
      simple: {
        does:
          "Magnetic fields hold it away from the walls.",
        tech: ["Microwaves and particle beams heat it", "Gas valves add fuel"],
        control:
          "The control system keeps it in place, in the right shape and at the right " +
          "current, for the whole shot."
      },
      does:
        "Gas so hot its atoms split into ions and electrons, held away from the wall by " +
        "magnetic fields. It carries its own current (up to 1 MA on TCV). Its position, " +
        "shape, current and heating are what the control system steers.",
      tech: [
        "Microwave heating (ECRH) from gyrotrons, which can also drive current (ECCD)",
        "TCV: up to 7 launchers steerable in real time",
        "Neutral beam heating (NBI): the first TCV beam gives up to 1.3 MW",
        "Gas valves for fuelling"
      ],
      control: {
        text:
          "Through its actuators: coil voltages set position, shape and current; " +
          "launcher angles set where energy goes; gas valves set density. " +
          "The vertical position needs the fastest reaction."
      },
      testing:
        "TCV's free-boundary simulator (FGE) models how plasma and coil currents evolve, " +
        "and produces synthetic sensor signals.",
      monitoring:
        "Position and shape, rebuilt from magnetic sensors, and the plasma current. " +
        "Cameras can close loops too: on TCV, the MANTIS multi-spectral cameras track the " +
        "divertor's impurity emission front in real time (up to 800 Hz), and a gas valve " +
        "moves it.",
      diagram: {
        nodes: [
          { label: "Plasma" },
          { label: "Sensors", caption: "magnetic, optical" },
          { label: "Control system" },
          { label: "Actuators", caption: "coils, heating, gas" }
        ],
        loopRate: "in real time"
      },
      sources: ["tcvWiki", "epflIntro", "epflHistory", "theiler2026", "coda2010", "degrave2022", "ravensbergen2021", "grandin2026"]
    },
    {
      id: "tf",
      name: "Toroidal field coils",
      summary:
        "The large coils wrapped around the doughnut. They make the main magnetic " +
        "field, which runs the long way round.",
      simple: {
        does:
          "Big coils around the doughnut that make the main magnetic field.",
        tech: ["16 water-cooled copper coils"]
      },
      does:
        "Make the strong main field that runs the long way round the doughnut: about 1.5 T " +
        "on TCV. Charged particles spiral along the field lines.",
      tech: [
        "16 water-cooled copper coils, not superconducting",
        "Horizontal support bars at top and bottom tie the 16 coils together"
      ],
      sources: ["theiler2026", "moret1996", "epflCourse2024"]
    },
    {
      id: "pf",
      name: "Shaping coils (poloidal field)",
      summary:
        "Rings of coils that set the plasma's position and shape. " +
        "TCV has 16, each with its own power supply, plus a fast coil inside the vessel.",
      simple: {
        does:
          "Rings of coils that push and pull on the plasma to set where it sits and what " +
          "shape it has.",
        tech: ["16 coils, each powered separately", "A fast coil inside the vessel", "Magnetic sensors"],
        control:
          "A tall plasma wants to drift up or down. The coils catch it."
      },
      does:
        "Set the plasma's position and shape. TCV's 16 independently powered shaping " +
        "coils, plus the ohmic coils and one internal fast coil for vertical control " +
        "(with parts in the top and bottom corners of the vessel), give 19 control coils in all.",
      tech: [
        "16 shaping coils, each with its own power supply",
        "Thyristor power supplies, driven by voltage references",
        "A fast coil inside the vessel for vertical stability (one circuit, top and bottom parts)",
        "Magnetic sensors: flux loops and field probes feed the loop"
      ],
      control: {
        text:
          "Vertical position: tall plasmas are unstable, and TCV holds growth " +
          "rates up to 4400 per second, so the coils must react within a fraction of a " +
          "millisecond. Rule of thumb: you can't hold " +
          "an instability much faster than 1 / (power-supply response time)."
      },
      testing:
        "DeepMind's controller was trained on the FGE simulator and then ran on TCV " +
        "with no further tuning ('zero-shot').",
      monitoring:
        "Currents in all 19 control coils, plus limits on current.",
      diagram: {
        nodes: [
          { label: "Magnetic sensors" },
          { label: "Estimate shape" },
          { label: "Controller" },
          { label: "Power supplies" },
          { label: "Coils", caption: "19 on TCV" },
          { label: "Plasma" }
        ]
      },
      sources: ["tcvWiki", "moret1996", "degrave2022", "tracey2023", "hofmann1997", "dutch1995", "porcelli2023"]
    },
    {
      id: "cs",
      name: "Central solenoid",
      summary:
        "The transformer at the centre. Changing its current induces the electric " +
        "current that flows in the plasma.",
      simple: {
        does:
          "A transformer in the middle. Changing its current makes a current flow in the " +
          "plasma, which heats it and helps hold it together.",
        tech: ["Coils around the machine's axis", "The plasma acts as the transformer's second winding"],
        control: "The plasma current follows a planned ramp up, hold and ramp down, with feedback keeping it on track."
      },
      does:
        "Drives the plasma current. Ramping the current in the central coils induces a " +
        "voltage around the doughnut, which pushes up to 1 MA through the plasma on TCV.",
      tech: [
        "An ohmic coil on the central column, plus coils above and below",
        "The plasma acts as the transformer's single-turn secondary",
        "Coil currents measured in real time"
      ],
      control: {
        text:
          "The plasma current follows a programmed waveform (ramp-up, flat-top, " +
          "ramp-down), with feedback keeping it on target. A transformer can only ramp " +
          "so far, which is one reason tokamak pulses are short."
      },
      testing:
        "TCV's free-boundary simulator (FGE) models the plasma current with a circuit equation.",
      monitoring:
        "Plasma current and ohmic coil currents.",
      diagram: {
        nodes: [
          { label: "Current target" },
          { label: "Controller" },
          { label: "Power supply" },
          { label: "Central solenoid" },
          { label: "Plasma current" }
        ],
        loopRate: "measured plasma current"
      },
      sources: ["epflHistory", "moret1996", "theiler2026", "degrave2022", "ippTokamak"]
    }
  ],

  // "Shape the plasma": EPFL's TCV plasma shapes, simplified.
  shapes: {
    title: "Shape the plasma",
    aboutTitle: "About the shapes",
    intro:
      "Plasma follows the magnetic field lines, so changing the field changes its shape. " +
      "TCV's tall vessel and 16 independently powered shaping coils let it make many " +
      "shapes with the same hardware: only the coil currents change.",
    note:
      "Shapes are illustrative, not to scale. " +
      "The thin lines inside the plasma stand for magnetic surfaces: the field lines wind around " +
      "the doughnut on them.",
    defaultId: "diverted",
    items: [
      {
        id: "limited",
        name: "Limited",
        text: "The plasma's edge rests directly on a wall surface."
      },
      {
        id: "diverted",
        name: "Diverted",
        text:
          "The edge is set by an X-point, where the poloidal field vanishes. Exhaust heat " +
          "flows along the legs to the divertor, away from the main plasma."
      },
      {
        id: "elongated",
        name: "Elongated",
        text:
          "Stretched tall. TCV experiments showed extreme elongation helps raise plasma " +
          "pressure while keeping it stable. The catch: tall plasmas are vertically " +
          "unstable and need fast feedback to stay in place."
      },
      {
        id: "positive",
        name: "Positive triangularity",
        short: "D shape",
        text: "The classic D shape, with its flat side facing the machine's axis."
      },
      {
        id: "negative",
        name: "Negative triangularity",
        short: "Reversed D",
        text: "The D reversed. Same coils, different currents: TCV can make both."
      },
      {
        id: "doubleNull",
        name: "Double null",
        text: "Two X-points, one above and one below the plasma."
      },
      {
        id: "snowflake",
        name: "Snowflake",
        text:
          "First produced on TCV. A second-order null splits the exhaust into more legs, " +
          "to spread the heat."
      },
      {
        id: "droplets",
        name: "Droplets",
        text: "Two separate plasmas held at once in one vessel."
      }
    ],
    sources: ["epflShapes", "tcvWiki", "porcelli2023"]
  }
};
