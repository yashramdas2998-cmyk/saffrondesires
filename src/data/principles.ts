import { CraftDiscipline, DesignPrinciple } from "../types/portfolio";

export const craftDisciplines: CraftDiscipline[] = [
  {
    id: "interaction",
    name: "Interaction Design",
    shortTag: "IXD",
    color: "yellow",
    iconType: "dots",
    statement: "Interfaces should feel physical, tactile, and immediately responsive to thought.",
    description: "I treat pixels as physical materials with mass, spring elasticity, and spatial hierarchy. Great interaction design eliminates the invisible friction between human intent and software execution.",
    principles: ["Spring physics over linear easing", "Optimistic state feedback", "Spatial orientation across viewports"],
    tools: ["Figma Variables", "Framer Motion", "Canvas 2D", "React Micro-interactions"]
  },
  {
    id: "prototyping",
    name: "Prototyping",
    shortTag: "PROTOTYPE",
    color: "green",
    iconType: "palette",
    statement: "If a picture is worth a thousand words, a working prototype is worth a thousand meetings.",
    description: "Static screens lie; live code tells the truth. I build high-fidelity interactive prototypes with real data states, edge cases, and network latency simulation to test assumptions with real humans before writing production code.",
    principles: ["Code-fidelity prototypes", "Real data states & edge cases", "Sub-millisecond tactile responsiveness"],
    tools: ["React + TypeScript", "Tailwind CSS", "Canvas / WebGL", "State Machine Engines"]
  },
  {
    id: "research",
    name: "User Research",
    shortTag: "STRATEGY",
    color: "pink",
    iconType: "puzzle",
    statement: "Design is not just how it looks; design is the operational engine of the business.",
    description: "I anchor every product decision in user cognitive load, unit economics, and defensible product loops. Building 0-to-1 taught me to ruthlessly prioritize what creates lasting value over superficial ornamentation.",
    principles: ["0-to-1 hypothesis validation", "Metric-driven iterative craft", "Friction reduction at high-dropoff cliffs"],
    tools: ["User Journey Mapping", "Cognitive Load Audits", "Funnel Analytics", "Contextual Inquiry"]
  },
  {
    id: "motion",
    name: "Motion Design",
    shortTag: "MOTION",
    color: "blue",
    iconType: "eyes",
    statement: "Motion is choreography that directs attention and communicates spatial relationships.",
    description: "I treat animation not as decoration, but as an orientation system that helps users maintain spatial continuity as complex systems change state.",
    principles: ["Choreographed reveals", "Intentional physical damping", "Respect prefers-reduced-motion"],
    tools: ["Framer Motion", "CSS Spring Timing", "Canvas Interpolation", "SVG Morphing"]
  }
];

export const designPrinciples: DesignPrinciple[] = [
  {
    id: "p1",
    number: "01",
    title: "Density with Extreme Clarity",
    statement: "Do not hide complexity behind blank whitespace — organize it into structured, understandable layers.",
    elaboration: "Professional tools require high information density. The designer craft is not stripping away power, but arranging high-dimensional data so the human mind absorbs it effortlessly."
  },
  {
    id: "p2",
    number: "02",
    title: "State Machines > Static Mockups",
    statement: "Design every state: empty, loading, error, partial, streaming, optimistic, and edge.",
    elaboration: "Software is alive. Real users live in edge cases, network hiccups, and partial states. Designing only the happy path is only 15% of the design job."
  },
  {
    id: "p3",
    number: "03",
    title: "Friction is a Deliberate Tool",
    statement: "Friction should be removed from repetitive operations, but intentionally introduced before irreversible decisions.",
    elaboration: "Good design removes friction from discovery and routine tasks, but introduces mindful confirmation steps when money, identity, or critical systems are at stake."
  },
  {
    id: "p4",
    number: "04",
    title: "Auditable Trust in AI",
    statement: "Never present an AI output as magic — show the citation, the confidence score, and the edit handle.",
    elaboration: "Users only adopt AI in critical workflows when they have the agency to inspect, verify, and override the machine decisions."
  },
  {
    id: "p5",
    number: "05",
    title: "No Boxy Design — Open Editorial Spatial Flow",
    statement: "Eliminate AI-slop boxes, heavy rounded borders, and nested cards. Use open editorial whitespace, left vertical accent rules, and clean typographic rhythm.",
    elaboration: "Real enterprise software and senior editorial design reject generic card-in-card enclosures. Content should flow naturally across subtle horizontal dividers and typographic hierarchy without claustrophobic box boundaries."
  }
];
