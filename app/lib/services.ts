import type { Sector as SectorKind } from "../components/art/InfraArt";

export interface Service {
  image: string;
  alt: string;
  title: string;
  desc: string;
  points: string[];
}

export const services: Service[] = [
  {
    image: "/images/site/service-project.jpg",
    alt: "Two people in hard hats and high-vis vests reviewing plans on a tablet",
    title: "Project Management & Coordination",
    desc: "End-to-end delivery for SCADA, control, and telemetry projects.",
    points: [
      "Planning, scheduling & progress tracking",
      "Risk, issue & change management",
      "Vendor & subcontractor coordination",
    ],
  },
  {
    image: "/images/site/service-operations.jpg",
    alt: "Operator monitoring systems on a bank of screens",
    title: "Maintenance & Operational Support",
    desc: "Keeping your SCADA and control systems running smoothly.",
    points: [
      "Maintenance coordination & field support",
      "Incident tracking & resolution",
      "Power BI, Excel & SCADA dashboards",
    ],
  },
  {
    image: "/images/site/service-documents.jpg",
    alt: "Engineer checking technical drawings at a desk",
    title: "Administrative & Document Control",
    desc: "Structured document governance and records management.",
    points: [
      "Document control & records management",
      "Compliance tracking & governance",
      "Project documentation preparation",
    ],
  },
  {
    image: "/images/site/service-automation.jpg",
    alt: "Open industrial control cabinet with controllers and wiring",
    title: "Automation & Process Improvement",
    desc: "Smarter workflows and system enhancements for efficiency.",
    points: [
      "Workflow automation development",
      "Process optimisation & efficiency",
      "Integration & upgrade support",
    ],
  },
];

export const sectors: {
  art: SectorKind;
  image: string;
  alt: string;
  label: string;
}[] = [
  {
    art: "water",
    image: "/images/site/sector-water.jpg",
    alt: "Aerial view of a water treatment plant",
    label: "Water & Wastewater",
  },
  {
    art: "power",
    image: "/images/site/sector-power.jpg",
    alt: "Wind turbines on rolling hills",
    label: "Power & Renewable Energy",
  },
  {
    art: "mining",
    image: "/images/site/sector-mining-open-cut.jpg",
    alt: "Excavators and haul trucks working in an open-cut mine",
    label: "Mining & Resources",
  },
];
