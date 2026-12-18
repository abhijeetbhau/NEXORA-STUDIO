export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  tagline: string;
  slug: "digital" | "content" | "production" | "events";
  description: string;
  longDescription: string;
  items: string[];
  capabilities: {
    name: string;
    description: string;
  }[];
  workflow: {
    step: string;
    title: string;
    details: string;
  }[];
}

export const SERVICES: ServicePillar[] = [
  {
    id: "digital",
    number: "01",
    title: "DIGITAL",
    tagline: "High-performance web applications, digital products, and tactile user interfaces.",
    slug: "digital",
    description: "We build bespoke digital experiences from the code up. No generic drag-and-drop builders. Fast, memorable, and conversion-engineered.",
    longDescription: "In an era of cookie-cutter templates, your digital presence should be an unmistakable reflection of your standard. Nexora Studio engineers custom web platforms combining editorial design, fluid micro-animations, and ironclad technical performance.",
    items: [
      "Website Development",
      "Landing Pages",
      "E-commerce",
      "Web Applications",
      "UI/UX Design",
    ],
    capabilities: [
      {
        name: "Website Development",
        description: "Bespoke Next.js and modern stack builds optimized for 95+ Core Web Vitals and lightning page loads.",
      },
      {
        name: "Landing Pages",
        description: "High-conversion product showcases and campaign pages structured to captivate visitors and drive action.",
      },
      {
        name: "E-commerce",
        description: "Modern headless digital storefronts engineered for smooth checkout journeys and zero cart friction.",
      },
      {
        name: "Web Applications",
        description: "Interactive dashboards, tools, and bespoke software portals built with scalable TypeScript architectures.",
      },
      {
        name: "UI/UX Design",
        description: "Complete design systems, tactile interaction models, wireframes, and production-ready Figma specs.",
      },
    ],
    workflow: [
      { step: "01", title: "Architecture & Wireframing", details: "Mapping user journeys, information hierarchy, and content requirements." },
      { step: "02", title: "Visual & Interaction Design", details: "Designing high-fidelity dark-mode layouts with custom typography and motion rules." },
      { step: "03", title: "Full-Stack Development", details: "Hand-coding in Next.js, React, and Tailwind CSS with strict semantic markup." },
      { step: "04", title: "Performance & Deployment", details: "Lighthouse audit, SEO metadata hardening, and zero-downtime deployment on Vercel." },
    ],
  },
  {
    id: "content",
    number: "02",
    title: "CONTENT",
    tagline: "Cinematic video editing, high-retention short-form, and dynamic motion graphics.",
    slug: "content",
    description: "We transform raw footage into rhythm-driven visual stories that command attention in overcrowded digital feeds.",
    longDescription: "Content is not about sheer volume; it is about resonance. We craft cinematic edits with surgical pacing, bespoke sound design, and color grading that turns casual viewers into dedicated followers.",
    items: [
      "Video Editing",
      "Reels",
      "Short-form Content",
      "Brand Films",
      "Motion Graphics",
    ],
    capabilities: [
      {
        name: "Video Editing",
        description: "Master timeline editing with rhythm-matched cuts, Foley sound design, and seamless narrative pacing.",
      },
      {
        name: "Reels & Short-Form",
        description: "High-retention 9:16 vertical storytelling engineered for maximum algorithmic watch time on Instagram and YouTube Shorts.",
      },
      {
        name: "Short-Form Content Strategy",
        description: "Hook creation, dynamic subtitles, and retention graphs tailored to creators and modern brands.",
      },
      {
        name: "Brand Films",
        description: "Cinematic statements, product reveals, and identity reels that communicate your story with emotional weight.",
      },
      {
        name: "Motion Graphics",
        description: "Kinetic typography, 2D/3D interface mockups, title cards, and animated logo reveals.",
      },
    ],
    workflow: [
      { step: "01", title: "Footage Ingestion & Logging", details: "Organizing raw camera cards, generating proxies, and selecting golden takes." },
      { step: "02", title: "Assembly & Beat-Matching", details: "Building the narrative spine synchronized to custom musical cues and sound stems." },
      { step: "03", title: "Sound Design & Color Grade", details: "Layering Foley textures, sub-hits, and applying ACES film-emulated color palettes." },
      { step: "04", title: "Master Exports", details: "Delivering multi-aspect exports (16:9, 9:16, 1:1, 4:5) optimized for each platform." },
    ],
  },
  {
    id: "production",
    number: "03",
    title: "PRODUCTION",
    tagline: "Commercial photography, on-location brand shoots, and high-fidelity visual capture.",
    slug: "production",
    description: "From concept boards to final color-managed deliverables, we handle professional camera shoots that capture real grit and beauty.",
    longDescription: "Great visuals require intention on set. Nexora Studio handles end-to-end production—lighting setups, camera operations, art direction, and post-production—delivering assets that stand out in editorial and commercial settings.",
    items: [
      "Photography",
      "Brand Shoots",
      "Product Shoots",
      "Corporate Shoots",
      "Event Coverage",
    ],
    capabilities: [
      {
        name: "Commercial Photography",
        description: "Crisp, intentional still imagery capturing architectural spaces, creative products, and fashion aesthetics.",
      },
      {
        name: "Brand Shoots",
        description: "On-location and studio visual campaigns designed to establish a definitive visual tone for your company.",
      },
      {
        name: "Product Shoots",
        description: "Controlled studio lighting, macro details, and clean compositions highlighting product craftsmanship.",
      },
      {
        name: "Corporate Shoots",
        description: "Authentic founder portraits, workplace environmental photography, and executive profiles without corporate stiffness.",
      },
      {
        name: "On-Ground Event Coverage",
        description: "Fast-moving multi-camera capture for conferences, festivals, and launch evenings.",
      },
    ],
    workflow: [
      { step: "01", title: "Pre-Production & Moodboard", details: "Shot lists, location scouting, lighting equipment prep, and talent coordination." },
      { step: "02", title: "Principal Shoot Day", details: "Execution with cinema lenses, professional lighting modifiers, and real-time monitoring." },
      { step: "03", title: "Curation & Proofing", details: "Immediate raw backup and client proofing gallery with zero quality degradation." },
      { step: "04", title: "Retouching & Color Mastery", details: "High-end skin retouching, color grading, and delivery in web and print resolutions." },
    ],
  },
  {
    id: "events",
    number: "04",
    title: "EXPERIENCES",
    tagline: "Live event planning, immersive stage coordination, and memorable brand activations.",
    slug: "events",
    description: "We bridge physical and digital spaces through calculated event planning, stage visual direction, and live atmosphere management.",
    longDescription: "Events should be unforgettable moments, not just gatherings. We bring together venue coordination, artist stage management, audiovisual cues, and live recap documentation under one unified production house.",
    items: [
      "Event Planning",
      "Event Management",
      "College Events",
      "Corporate Events",
      "Brand Activations",
    ],
    capabilities: [
      {
        name: "Event Planning & Architecture",
        description: "End-to-end timeline planning, vendor coordination, licensing, and floorplan layout engineering.",
      },
      {
        name: "Event Management",
        description: "On-the-ground operational command ensuring audio, lighting, guest flow, and stages execute without delay.",
      },
      {
        name: "College Cultural Events",
        description: "High-octane student festivals, battle of bands, sports tournaments, and stage productions for 1,000+ attendees.",
      },
      {
        name: "Corporate Events & Summits",
        description: "Polished tech summits, executive meetups, award galas, and investor demo days.",
      },
      {
        name: "Brand Activations",
        description: "Interactive physical installations, product sampling hubs, and experiential marketing pop-ups.",
      },
    ],
    workflow: [
      { step: "01", title: "Concept & Blueprint", details: "Theme development, venue feasibility checks, budget planning, and milestone schedules." },
      { step: "02", title: "Vendor & Tech Alignment", details: "Locking AV equipment, lighting trusses, stage design, and digital screen feeds." },
      { step: "03", title: "Live Show Calling", details: "Backstage cue management, artist run-of-show, crowd safety, and live coordination." },
      { step: "04", title: "Debrief & Post-Production", details: "Footage collection, aftermovie delivery, and attendee engagement wrap-up." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServicePillar | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
