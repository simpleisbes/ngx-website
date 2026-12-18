// Single source of truth for site content.
// Company facts: from the existing NXG project and the client brief.
// Product facts: general, publicly described Siemens capabilities — no NXG
// statistics, clients, awards or testimonials are invented here.

export const SITE = {
  name: 'NXG Hightech',
  legal: 'NXG Hightech (P) Ltd',
  url: 'https://simpleisbes.github.io/ngx-website/',
  partner: 'Siemens Digital Industries Software Solution Partner',
  email: 'info@nxghightech.com',
  phone: '+91 95400 94200',
  phoneTel: '+919540094200'
};

// Head office (full address) and the cities where NXG Hightech is present.
export const HEAD_OFFICE = {
  id: "greater-noida",
  city: "Greater Noida",
  region: "Uttar Pradesh",
  label: "Head Office",
  lines: ["827, T3, Golden-I, Tech Zone IV", "Near Amrapali Leisure Valley", "Greater Noida West, Uttar Pradesh – 201009, India"],
  query: "827, T3, Golden-I, Tech Zone IV, Greater Noida West, Uttar Pradesh 201009"
};
export const PRESENCE = [
  { city: "Gurugram", region: "Haryana" },
  { city: "Kolkata", region: "West Bengal" },
  { city: "Pune", region: "Maharashtra" },
  { city: "Bangalore", region: "Karnataka" }
];

export const mapsLink = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
export const mapsEmbed = (q) => 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=15&output=embed';

export const IMG = (name) => `assets/images/photos/${name}.webp`;
export const IMG_S = (name) => `assets/images/photos/${name}-800.webp`;
export const CO = (name) => `assets/images/company/${name}.webp`;
export const CO_S = (name) => `assets/images/company/${name}-800.webp`;

// Supplied YouTube videos (Siemens Software channel), mapped by inspected content.
export const VIDEOS = {
  designcenterAI: { id: 'Lu4Wh7KZyMw', title: 'Design and simulate next-gen products using AI-powered Designcenter', thumb: 'assets/images/video/designcenter-ai-design-simulation.webp', product: 'Siemens NX CAD', note: 'AI-assisted generative design and simulation in NX' },
  designcenterX: { id: 'HWlKcKqllvQ', title: 'Designcenter X Web Editing: Design wherever engineering happens', thumb: 'assets/images/video/designcenter-x-web-editing.webp', product: 'Siemens NX CAD', note: 'Browser-based design editing with Designcenter X' },
  solidEdge2027: { id: 'a-xooKq5w24', title: 'Designcenter Solid Edge 2027: simulation-driven design with Simcenter SimSolid', thumb: 'assets/images/video/solid-edge-2027-simsolid.webp', product: 'Solid Edge', note: 'Simulation-driven design with Simcenter SimSolid' }
};

export const PRODUCTS = [
  {
    slug: 'nx-cad', file: 'nx-cad.html', name: 'Siemens NX CAD', short: 'NX CAD', icon: 'cube', category: 'Digital Engineering',
    tagline: 'Integrated product design, from concept to manufacturing-ready model.',
    menuSub: 'Product design & engineering',
    hero: 'engineer-cad-workstation', heroAlt: 'Design engineer reviewing a CAD model on a workstation',
    summary: 'Siemens NX is an integrated CAD solution that brings conceptual design, industrial design, detailed 3D modelling, assemblies, drafting and validation into a single environment — part of the Siemens Designcenter portfolio.',
    intro: [
      'NX gives engineering teams one connected environment for every stage of product design. Parametric and synchronous modelling let designers work with history-based precision or edit geometry directly — even on imported data from other CAD systems.',
      'Because design, validation and manufacturing preparation share the same model, changes flow downstream without rework. NXG Hightech helps you select the right NX configuration, deploy it on your infrastructure and build the templates, standards and skills your team needs.'
    ],
    gallery: [['nx-automotive-assembly-cad', 'product', 'Full-vehicle assembly modelled in NX CAD'], ['nx-mold-design', 'product', 'Injection mold tool design in NX'], ['precision-parts-drawings', 'photo', 'Machined parts alongside engineering drawings']],
    caps: [
      ['cube', 'Parametric & synchronous modelling', 'Combine history-based design intent with direct geometry editing for fast iteration on native and imported models.'],
      ['layers', 'Large assembly design', 'Manage complex product structures, configurations and top-down design with lightweight representations.'],
      ['spark', 'Freeform & industrial design', 'Create high-quality surfaces and styled forms alongside engineering geometry in one model.'],
      ['sheet', 'Sheet metal & routing', 'Dedicated tools for sheet metal parts, flat patterns, electrical harnesses and mechanical routing.'],
      ['ruler', 'Drafting & model-based definition', 'Produce drawings or annotate 3D models with PMI to drive manufacturing and inspection.'],
      ['mold', 'Mold & die design', 'Process-specific applications for injection molds and progressive dies built on the NX core.']
    ],
    benefits: [
      ['Shorter design cycles', 'Modelling flexibility and reuse of existing designs reduce the time from concept to release.'],
      ['One model, design to manufacture', 'CAD, validation and CAM work on the same associative data, so downstream teams stay in sync.'],
      ['Fewer late-stage changes', 'Validate fit, form and function digitally before tooling and prototypes are committed.'],
      ['Multi-CAD collaboration', 'Open and edit data from suppliers and partners with synchronous technology and standard formats.']
    ],
    videos: ['designcenterAI', 'designcenterX'],
    industries: ['Automotive', 'Aerospace & Defence', 'Industrial Machinery', 'Tool, Mold & Die', 'Medical Devices', 'Consumer Products'],
    related: ['nx-cam', 'teamcenter', 'solid-edge']
  },
  {
    slug: 'nx-cam', file: 'nx-cam.html', name: 'Siemens NX CAM', short: 'NX CAM', icon: 'mill', category: 'Smart Manufacturing',
    tagline: 'Program CNC machines faster — from 2.5-axis milling to 5-axis and mill-turn.',
    menuSub: 'CNC programming & machining',
    hero: 'cnc-milling-coolant', heroAlt: 'CNC milling machine cutting an aluminium part with coolant',
    summary: 'Siemens NX CAM is a comprehensive CNC programming solution covering 2.5-axis and 3-axis milling, simultaneous 5-axis machining, turning, mill-turn and hybrid manufacturing — fully associative with NX CAD.',
    intro: [
      'NX CAM connects part programming directly to the 3D model. When the design changes, toolpaths update with it — removing a major source of errors and rework between engineering and the shop floor.',
      'Feature-based machining, tool libraries and templates capture proven methods, while G-code-driven machine simulation verifies programs before they reach the machine. NXG Hightech supports deployment, machine-specific post-processors and shop-floor adoption.'
    ],
    gallery: [['cnc-lathe-turning', 'photo', 'CNC lathe turning a steel shaft'], ['cnc-milling-gear', 'photo', 'Precision milling of a machined component'], ['machine-shop-floor', 'photo', 'CNC machining centres on a shop floor']],
    caps: [
      ['mill', 'Milling from 2.5 to 5 axes', 'Roughing, finishing and simultaneous 5-axis strategies for prismatic parts, molds and complex surfaces.'],
      ['gear', 'Turning & mill-turn', 'Program lathes and multi-function machines, including synchronised multi-channel operations.'],
      ['eye', 'Machine simulation', 'Verify toolpaths with G-code-driven simulation and collision checking before machining.'],
      ['code', 'Post-processing', 'Generate machine-ready NC code with post-processors tailored to your machines and controllers.'],
      ['layers', 'Feature-based machining', 'Automate programming by recognising features and applying proven machining rules.'],
      ['link', 'CAD/CAM associativity', 'Toolpaths stay linked to the design model, so engineering changes propagate automatically.']
    ],
    benefits: [
      ['Reduced programming time', 'Templates, automation and feature-based machining cut the hours spent per part.'],
      ['Higher machine utilisation', 'Efficient toolpaths and verified programs keep spindles cutting instead of proving out.'],
      ['Fewer scrapped parts', 'Simulation catches collisions and gouges before they reach expensive machines and stock.'],
      ['Seamless design changes', 'Associativity with NX CAD means revisions do not restart programming from scratch.']
    ],
    videos: [],
    industries: ['Tool, Mold & Die', 'Automotive', 'Aerospace & Defence', 'Industrial Machinery', 'Medical Devices'],
    related: ['nx-cad', 'teamcenter', 'solid-edge']
  },
  {
    slug: 'teamcenter', file: 'teamcenter.html', name: 'Siemens Teamcenter', short: 'Teamcenter', icon: 'plm', category: 'Product Lifecycle Management',
    tagline: 'One trusted source of product data across engineering, manufacturing and service.',
    menuSub: 'Product lifecycle management',
    hero: 'engineering-team-cad-review', heroAlt: 'Engineering team reviewing product data together',
    summary: 'Siemens Teamcenter is a product lifecycle management (PLM) platform that connects people and processes with a single source of product information — from requirements and CAD data to BOMs, change and manufacturing.',
    intro: [
      'As products grow more complex, files, spreadsheets and email can no longer keep teams aligned. Teamcenter manages CAD data, bills of materials, documents and workflows in one secure environment with full traceability.',
      'Change and configuration management ensure everyone works on the right revision, while visualisation lets non-CAD users review designs. NXG Hightech plans and implements Teamcenter around your processes, integrates your CAD tools and migrates legacy data.'
    ],
    gallery: [['teamcenter-portfolio-wheel', 'product', 'Teamcenter portfolio overview'], ['precision-machined-parts', 'photo', 'Machined components and drawings managed through PLM'], ['factory-production-line', 'photo', 'Production line connected to engineering data']],
    caps: [
      ['layers', 'CAD data management', 'Manage NX, Solid Edge and other CAD data with check-in/out, revisions and access control.'],
      ['plm', 'BOM management', 'Build and synchronise engineering and manufacturing bills of materials across variants.'],
      ['migrate', 'Change & configuration', 'Formal change processes with impact analysis keep every stakeholder on the right revision.'],
      ['users', 'Workflow & collaboration', 'Route reviews and approvals across departments and suppliers with full traceability.'],
      ['eye', 'Visualisation', 'Lightweight 3D viewing lets managers, buyers and shop-floor teams review designs without CAD.'],
      ['shield', 'Secure, scalable platform', 'Deploy on-premise or as Teamcenter X SaaS, with role-based security and audit history.']
    ],
    benefits: [
      ['A single source of truth', 'Eliminate duplicate files and version confusion across engineering and manufacturing.'],
      ['Faster, controlled change', 'Structured change processes shorten approval cycles while preserving traceability.'],
      ['Better reuse', 'Find and reuse existing parts and designs instead of recreating them.'],
      ['Compliance & audit readiness', 'A complete history of who changed what, when and why.']
    ],
    videos: [],
    industries: ['Automotive', 'Aerospace & Defence', 'Industrial Machinery', 'Electronics & High-Tech', 'Medical Devices', 'Energy & Process'],
    related: ['nx-cad', 'solid-edge', 'nx-cam']
  },
  {
    slug: 'star-ccm', file: 'star-ccm.html', name: 'Simcenter STAR-CCM+', short: 'STAR-CCM+', icon: 'flow', category: 'Simulation',
    tagline: 'Multiphysics CFD that predicts real-world performance before you build.',
    menuSub: 'Multiphysics CFD simulation',
    hero: 'jet-engine-fan', heroAlt: 'Close-up of a jet engine fan',
    summary: 'Simcenter STAR-CCM+ is a multiphysics computational fluid dynamics (CFD) solution for simulating products operating under real-world conditions — fluid flow, heat transfer, multiphase, particles, structures and more in one environment.',
    intro: [
      'STAR-CCM+ brings geometry preparation, automated meshing, multiphysics solvers, post-processing and design exploration into a single integrated workflow. Engineers can study how air, liquids and heat move through and around their designs.',
      'By exploring design alternatives virtually, teams reduce physical prototyping and arrive at better-performing products sooner. NXG Hightech helps you deploy STAR-CCM+, set up simulation workflows and train engineers on the physics that matter to you.'
    ],
    gallery: [['simulation-contour-housing', 'product', 'Simulation results contour on a housing component'], ['aircraft-engine-tarmac', 'photo', 'Aircraft engine on an airport apron'], ['process-plant-piping', 'photo', 'Industrial process piping and valves']],
    caps: [
      ['flow', 'Fluid flow & aerodynamics', 'Steady and transient, laminar and turbulent flow for internal and external aerodynamics.'],
      ['thermal', 'Heat transfer', 'Conjugate heat transfer across fluids and solids, including radiation and thermal management.'],
      ['spark', 'Multiphase & particles', 'Free-surface, spray, boiling and discrete element (DEM) particle simulation.'],
      ['layers', 'Fluid–structure interaction', 'Couple flow and structural response to capture real operating loads.'],
      ['gear', 'Automated meshing', 'Robust surface wrapping and polyhedral meshing for complex, imperfect CAD geometry.'],
      ['chart', 'Design exploration', 'Automate parametric studies and optimisation to find better designs faster.']
    ],
    benefits: [
      ['Fewer physical prototypes', 'Virtual testing narrows options before committing to hardware and test rigs.'],
      ['Insight you cannot measure', 'See flow, temperature and pressure fields inside products where sensors cannot reach.'],
      ['One integrated workflow', 'CAD to mesh to results in one environment reduces hand-offs and errors.'],
      ['Better performing designs', 'Explore many variants to improve efficiency, cooling and durability.']
    ],
    videos: [],
    industries: ['Automotive', 'Aerospace & Defence', 'Energy & Process', 'Industrial Machinery', 'Electronics & High-Tech'],
    related: ['flotherm-xt', 'nx-cad', 'teamcenter']
  },
  {
    slug: 'flotherm-xt', file: 'flotherm-xt.html', name: 'Simcenter FloTHERM XT', short: 'FloTHERM XT', icon: 'thermal', category: 'Simulation',
    tagline: 'Electronics thermal design and cooling simulation, integrated with your CAD flow.',
    menuSub: 'Electronics cooling simulation',
    hero: 'circuit-board-electronics', heroAlt: 'Close-up of an electronic circuit board',
    summary: 'Simcenter FloTHERM XT is an electronics cooling simulation solution that helps engineers design thermally reliable enclosures, boards and components — from early concept through design verification.',
    intro: [
      'Heat is one of the main causes of electronic failure. FloTHERM XT combines robust CAD-based geometry handling with electronics-specific modelling so mechanical and electrical engineers can assess cooling throughout the design process.',
      'Fans, heatsinks, vents, PCBs and component models can be evaluated early, reducing late redesigns and over-engineered cooling. NXG Hightech supports deployment, model setup and engineer training.'
    ],
    gallery: [['engineer-testing-lab', 'photo', 'Engineer working on electronics in a test lab'], ['simulation-contour-housing', 'product', 'Thermal results contour on an enclosure component'], ['circuit-board-electronics', 'photo', 'Printed circuit board components']],
    caps: [
      ['thermal', 'Electronics cooling', 'Predict component, board and enclosure temperatures under real operating conditions.'],
      ['cube', 'CAD-centric modelling', 'Work with complex mechanical geometry from MCAD without heavy simplification.'],
      ['cpu', 'EDA & PCB data', 'Bring in board layouts and component power data from electronic design tools.'],
      ['flow', 'Airflow & fans', 'Model fans, vents, filters and heatsinks to optimise cooling strategies.'],
      ['gear', 'Robust meshing', 'Automatic meshing designed for intricate electronics assemblies.'],
      ['chart', 'Design-stage insight', 'Run what-if studies from concept to verification to avoid late surprises.']
    ],
    benefits: [
      ['Higher product reliability', 'Keep components within safe temperature limits to extend product life.'],
      ['Right-sized cooling', 'Avoid oversized fans and heatsinks that add cost, noise and weight.'],
      ['Earlier decisions', 'Thermal insight during concept design prevents costly late changes.'],
      ['MCAD–ECAD alignment', 'Mechanical and electronics teams evaluate cooling on shared models.']
    ],
    videos: [],
    industries: ['Electronics & High-Tech', 'Automotive', 'Aerospace & Defence', 'Energy & Process', 'Medical Devices'],
    related: ['star-ccm', 'nx-cad', 'teamcenter']
  },
  {
    slug: 'solid-edge', file: 'solid-edge.html', name: 'Solid Edge', short: 'Solid Edge', icon: 'ruler', category: 'Digital Engineering',
    tagline: 'Fast, flexible 3D CAD with synchronous technology and built-in simulation.',
    menuSub: 'Mainstream 3D CAD',
    hero: 'precision-parts-drawings', heroAlt: 'Precision machined parts on engineering drawings',
    summary: 'Solid Edge is a portfolio of accessible, easy-to-deploy product development tools — 3D design, simulation, manufacturing, data management and more — built around synchronous technology for fast, flexible modelling.',
    intro: [
      'Solid Edge combines the speed of direct modelling with the control of parametric design, so engineers can create and edit parts and assemblies quickly — including models received from other CAD systems.',
      'Integrated simulation, sheet metal, drafting and data management cover the needs of growing manufacturers. NXG Hightech helps teams license, deploy and adopt Solid Edge with practical, hands-on training.'
    ],
    gallery: [['sheet-metal-bracket-design', 'product', 'Sheet metal bracket designed in 3D CAD'], ['solid-edge-portfolio-wheel', 'product', 'Solid Edge portfolio overview'], ['laser-cutting-sheet-metal', 'photo', 'Laser cutting sheet metal parts']],
    caps: [
      ['cube', 'Synchronous technology', 'Edit geometry directly or with features and dimensions — no rebuild delays.'],
      ['layers', 'Part & assembly design', 'Model parts and large assemblies with intuitive, productive workflows.'],
      ['sheet', 'Sheet metal', 'Design formed parts, flanges and flat patterns ready for fabrication.'],
      ['ruler', 'Drafting', 'Create standards-compliant drawings that stay associated with the 3D model.'],
      ['flow', 'Simulation-driven design', 'Validate designs early, including Simcenter SimSolid in Solid Edge 2027.'],
      ['plm', 'Data management', 'Built-in and scalable options to manage design data and revisions.']
    ],
    benefits: [
      ['Quick to learn and deploy', 'An approachable interface gets designers productive fast.'],
      ['Faster design edits', 'Synchronous technology makes late changes and imported-model edits simple.'],
      ['Validate as you design', 'Integrated simulation reduces reliance on physical prototypes.'],
      ['Scales with your business', 'Add simulation, manufacturing and data management as you grow.']
    ],
    videos: ['solidEdge2027'],
    industries: ['Industrial Machinery', 'Consumer Products', 'Sheet Metal & Fabrication', 'Electronics & High-Tech', 'Medical Devices'],
    related: ['nx-cad', 'teamcenter', 'nx-cam']
  }
];
export const P = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

export const INDUSTRIES = [
  { id: 'automotive', name: 'Automotive', icon: 'car', img: 'automotive-body-robots', alt: 'Robotic welding cell on an automotive body line', desc: 'Vehicle and component design, tooling, CNC machining and PLM for OEMs and suppliers working to tight launch timelines.', products: ['nx-cad', 'nx-cam', 'teamcenter', 'star-ccm'] },
  { id: 'aerospace', name: 'Aerospace & Defence', icon: 'plane', img: 'aircraft-engine-tarmac', alt: 'Aircraft turbofan engine on an airport apron', desc: 'Complex surfaces, 5-axis machining, aerodynamic and thermal simulation, and the traceability regulated programmes demand.', products: ['nx-cad', 'nx-cam', 'star-ccm', 'teamcenter'] },
  { id: 'machinery', name: 'Industrial Machinery', icon: 'factory', img: 'industrial-machinery-row', alt: 'Row of industrial machinery in a modern facility', desc: 'Configurable machines and large assemblies, sheet metal and weldments, with BOM control from engineering to assembly.', products: ['nx-cad', 'solid-edge', 'teamcenter', 'nx-cam'] },
  { id: 'tooling', name: 'Tool, Mold & Die', icon: 'mold', img: 'cnc-milling-gear', alt: 'CNC milling of a precision component', desc: 'Mold and progressive die design with high-speed and 5-axis CNC programming for toolrooms and die shops.', products: ['nx-cad', 'nx-cam'] },
  { id: 'medical', name: 'Medical Devices', icon: 'medical', img: 'medical-operating-room', alt: 'Surgical team in a modern operating room', desc: 'Precise design, documentation and controlled change processes for regulated medical device development.', products: ['nx-cad', 'teamcenter', 'solid-edge'] },
  { id: 'electronics', name: 'Electronics & High-Tech', icon: 'cpu', img: 'circuit-board-electronics', alt: 'Close-up of a printed circuit board', desc: 'Enclosure design and electronics cooling simulation to keep compact, powerful products reliable.', products: ['flotherm-xt', 'solid-edge', 'teamcenter'] },
  { id: 'energy', name: 'Energy & Process', icon: 'bolt', img: 'wind-farm-energy', alt: 'Wind turbines on a hillside at dusk', desc: 'Flow, heat transfer and multiphase simulation for turbines, pumps, valves, heat exchangers and process equipment.', products: ['star-ccm', 'nx-cad', 'teamcenter'] },
  { id: 'fabrication', name: 'Sheet Metal & Fabrication', icon: 'sheet', img: 'laser-cutting-sheet-metal', alt: 'Laser cutting sheet metal with sparks', desc: 'Sheet metal design, flat patterns and drawings that move cleanly from CAD to cutting, bending and welding.', products: ['solid-edge', 'nx-cad', 'nx-cam'] }
];

export const SERVICES = [
  { id: 'licensing', icon: 'key', title: 'Software Licensing', short: 'Genuine Siemens software', img: 'engineer-cad-workstation',
    text: 'Genuine Siemens Digital Industries Software licenses, renewals and subscriptions — configured to the modules your teams actually need.',
    points: ['Needs assessment and product demonstrations', 'Right-sized license configuration', 'Renewals, upgrades and subscription management'] },
  { id: 'implementation', icon: 'rocket', title: 'Implementation Projects', short: 'Deployment & integration', img: 'engineering-team-cad-review',
    text: 'Structured deployment of NX, Solid Edge, Teamcenter and Simcenter — including templates, standards, integrations and legacy data migration.',
    points: ['Installation and environment setup', 'Teamcenter PLM deployment and CAD integration', 'Legacy CAD data migration', 'CNC post-processor development for NX CAM'] },
  { id: 'training', icon: 'training', title: 'Training', short: 'Hands-on user enablement', img: 'dcu-delhi-audience-session', imgCo: true,
    text: 'Practical training for designers, CAM programmers, simulation engineers and PLM users — onsite or online, from fundamentals to advanced workflows.',
    points: ['Role-based courses for NX, Solid Edge, Teamcenter and Simcenter', 'Custom sessions built around your parts and processes', 'Workshops on new release capabilities'] },
  { id: 'support', icon: 'headset', title: 'Technical Support', short: 'Ongoing help & AMC', img: 'engineer-testing-lab',
    text: 'Responsive application support from engineers who use the tools — keeping your teams productive long after go-live.',
    points: ['Application and installation support', 'Annual maintenance contracts (AMC)', 'Version upgrades and troubleshooting'] }
];

export const NAV = {
  products: [
    { title: 'Digital Engineering', icon: 'cube', links: [['nx-cad.html', 'Siemens NX CAD'], ['solid-edge.html', 'Solid Edge'], ['services.html#implementation', 'Mold & Die Design Tools']] },
    { title: 'Simulation', icon: 'flow', links: [['star-ccm.html', 'Simcenter STAR-CCM+'], ['flotherm-xt.html', 'Simcenter FloTHERM XT']] },
    { title: 'PLM', icon: 'plm', links: [['teamcenter.html', 'Teamcenter'], ['services.html#implementation', 'PLM Implementation'], ['services.html#implementation', 'CAD Data Migration']] },
    { title: 'Smart Manufacturing', icon: 'mill', links: [['nx-cam.html', 'Siemens NX CAM'], ['services.html#implementation', 'CNC Post-Processors']] },
    { title: 'Training & Support', icon: 'headset', links: [['services.html#licensing', 'Software Licensing'], ['services.html#training', 'Training'], ['services.html#support', 'Technical Support & AMC']] }
  ],
  industries: INDUSTRIES.map((i) => [`industries.html#${i.id}`, i.name, i.icon]),
  insights: [['events.html', 'Events', 'calendar'], ['index.html#videos', 'Product Videos', 'play']],
  company: [['about.html', 'About NXG', 'users'], ['about.html#why', 'Why NXG Hightech', 'target'], ['contact-us.html#locations', 'Office Locations', 'pin'], ['contact-us.html', 'Contact Us', 'mail']]
};

// Client-side search index (rendered into the page as JSON).
export const SEARCH = [
  ...PRODUCTS.map((p) => ({ t: p.name, d: p.menuSub, u: p.file, k: p.category })),
  { t: 'Industries', d: 'Automotive, aerospace, machinery, tooling, medical, electronics, energy', u: 'industries.html', k: 'Industries' },
  ...INDUSTRIES.map((i) => ({ t: i.name, d: 'Industry', u: `industries.html#${i.id}`, k: 'Industries' })),
  { t: 'Services', d: 'Licensing, implementation, training and support', u: 'services.html', k: 'Services' },
  ...SERVICES.map((s) => ({ t: s.title, d: s.short, u: `services.html#${s.id}`, k: 'Services' })),
  { t: 'About NXG Hightech', d: 'Siemens Digital Industries Software solution partner', u: 'about.html', k: 'Company' },
  { t: 'Events', d: 'Designcenter University — New Delhi', u: 'events.html', k: 'Insights' },
  { t: 'Product videos', d: 'NX and Solid Edge demonstrations', u: 'index.html#videos', k: 'Insights' },
  { t: 'Contact & office locations', d: 'Head office Greater Noida · Gurugram, Kolkata, Pune, Bangalore', u: 'contact-us.html', k: 'Company' }
];
