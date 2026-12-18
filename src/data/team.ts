export interface TeamMember {
  name: string;
  role: string;
  title: string;
  focus: string;
  responsibilities: string[];
  bio: string;
  avatar: string;
  links?: {
    platform: string;
    url: string;
  }[];
}

export const TEAM: TeamMember[] = [
  {
    name: "ABHIJEET",
    role: "Co-Founder",
    title: "Digital Lead",
    focus: "Code, Interfaces & Digital Systems",
    bio: "Leads technical architecture, web development, and digital experience engineering at Nexora Studio, bridging interactive design with robust code.",
    avatar: "/team/abhijeet.webp",
    responsibilities: [
      "Website Development",
      "UI/UX Design",
      "Digital Experiences",
      "Web Applications",
      "Creative Shoots",
    ],
    links: [
      { platform: "Portfolio", url: "#" },
      { platform: "LinkedIn", url: "#" },
    ],
  },
  {
    name: "ARYAN",
    role: "Co-Founder",
    title: "Client & Events Lead",
    focus: "Client Partnerships & Event Execution",
    bio: "Directs client communication, negotiations, and on-ground event management at Nexora Studio, ensuring seamless project delivery and live execution.",
    avatar: "/team/aryan.webp",
    responsibilities: [
      "Client Communication",
      "Client Meetings",
      "Sales",
      "Negotiation",
      "Event Management",
      "Event Coordination",
      "Video Editing",
    ],
    links: [
      { platform: "Contact", url: "#contact" },
      { platform: "LinkedIn", url: "#" },
    ],
  },
  {
    name: "SHRUSHTI",
    role: "Team Member",
    title: "Event Manager & Choreographer",
    focus: "Event Management, Coordination & Choreography",
    bio: "Handles event planning, event management, coordination, choreography, and performance management at Nexora Studio.",
    avatar: "/team/shrushti.webp",
    responsibilities: [
      "Event Planning",
      "Event Management",
      "Coordination",
      "Choreography",
      "Performance Management",
    ],
  },
];
