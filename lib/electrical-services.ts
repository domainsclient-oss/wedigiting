import type { LucideIcon } from "lucide-react";
import {
  Building,
  Building2,
  Cable,
  Camera,
  Cctv,
  Droplets,
  EthernetPort,
  HardDrive,
  House,
  HousePlus,
  MonitorSmartphone,
  Network,
  Server,
  ServerCog,
  Spline,
  Toilet,
  Warehouse,
  Waves,
  Wifi,
  Zap,
} from "lucide-react";

/** One part of a service (a building type or a system), shown as its own chapter on the service's page. */
export type ServiceSegment = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  scope: string[];
  image: { src: string; alt: string };
};

export type ElectricalService = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  items: string[];
  image: { src: string; alt: string };
  /** Hero of the service's page: one entry per line, the accent words in ember. */
  page: { title: string[]; accent: string[]; intro: string };
  /** One chapter per entry of `items`, in the same order: the page's sections and the menu's flyout. */
  segments: ServiceSegment[];
};

/** Each service has its own page at the site root, e.g. /electrical-contracting. */
export function electricalServiceHref(service: Pick<ElectricalService, "slug">) {
  return `/${service.slug}`;
}

/** Wedigiting's electrical and infrastructure services, in the client's own words. */
export const electricalServices: ElectricalService[] = [
  {
    slug: "electrical-contracting",
    title: "Electrical Contracting Works",
    shortTitle: "Electrical",
    icon: Zap,
    description: "Complete electrical installation, wiring and electrical infrastructure solutions.",
    items: [
      "Individual Houses",
      "Villas & Bungalows",
      "Residential Apartments",
      "Commercial Buildings",
      "Warehouses & Industrial Building",
    ],
    image: {
      src: "/images/svc-electrical.jpg",
      alt: "Gloved hands of an electrician wiring circuit breakers in a distribution board, lit by a warm orange glow",
    },
    page: {
      title: ["Electrical", "contracting works."],
      accent: ["works."],
      intro:
        "Complete electrical installation, wiring and infrastructure for every kind of building, from a single house to a warehouse: planned, wired, tested and handed over by one team.",
    },
    segments: [
      {
        slug: "individual-houses",
        title: "Individual Houses",
        shortTitle: "Houses",
        icon: House,
        description:
          "New wiring or a full rewire for independent homes, planned room by room around how your family lives.",
        scope: [
          "Concealed wiring & conduiting",
          "Distribution board & MCB/RCCB setup",
          "Lighting, fan & power points",
          "Earthing & surge protection",
          "Inverter & UPS wiring",
          "Testing & handover",
        ],
        image: {
          src: "/images/elec-houses.jpg",
          alt: "A two-storey house at dusk with warm light glowing from its windows, wall lamps and eaves",
        },
      },
      {
        slug: "villas-bungalows",
        title: "Villas & Bungalows",
        shortTitle: "Villas",
        icon: HousePlus,
        description:
          "Larger homes with more circuits, outdoor areas and feature lighting, wired neatly and safely from the main panel to the garden.",
        scope: [
          "Three-phase supply & load balancing",
          "Main & sub-distribution boards",
          "Facade, landscape & pool lighting",
          "Generator & solar changeover",
          "Smart switches & automation wiring",
          "Earthing & lightning protection",
        ],
        image: {
          src: "/images/elec-villas.jpg",
          alt: "A two-storey villa at night with wall washers lighting its balconies, beside a lit swimming pool",
        },
      },
      {
        slug: "residential-apartments",
        title: "Residential Apartments",
        shortTitle: "Apartments",
        icon: Building2,
        description:
          "Electrical works for apartment blocks, covering every flat and the shared services that keep the building running.",
        scope: [
          "Flat-wise wiring & distribution boards",
          "Meter room & rising mains",
          "Common area & corridor lighting",
          "Lift, pump & motor power supply",
          "Backup generator distribution",
          "Earthing for the whole block",
        ],
        image: {
          src: "/images/elec-apartments.jpg",
          alt: "A modern apartment block with balconies, seen from below against a clear evening sky",
        },
      },
      {
        slug: "commercial-buildings",
        title: "Commercial Buildings",
        shortTitle: "Commercial",
        icon: Building,
        description:
          "Power and lighting for offices, shops and showrooms, built to carry heavier loads and keep the business running.",
        scope: [
          "LT panels & power distribution",
          "Office & retail lighting layouts",
          "Raw power & UPS circuits",
          "Cable trays & raceways",
          "HVAC & equipment power supply",
          "Emergency & exit lighting",
        ],
        image: {
          src: "/images/elec-commercial.jpg",
          alt: "Glass office towers seen from street level, their floors lit against an overcast sky",
        },
      },
      {
        slug: "warehouses-industrial",
        title: "Warehouses & Industrial Building",
        shortTitle: "Industrial",
        icon: Warehouse,
        description:
          "Heavy-duty electrical works for warehouses, factories and industrial sheds, sized for machinery and long working hours.",
        scope: [
          "HT/LT panels & power distribution",
          "High-bay & flood lighting",
          "Machine & motor connections",
          "Armoured cabling & cable trays",
          "Capacitor banks & power factor correction",
          "Earthing & lightning arrestors",
        ],
        image: {
          src: "/images/elec-warehouses.jpg",
          alt: "A long warehouse aisle between tall racks of stock under a line of bright ceiling lights",
        },
      },
    ],
  },
  {
    slug: "plumbing-contracting",
    title: "Plumbing Contracting Works",
    shortTitle: "Plumbing",
    icon: Droplets,
    description: "Complete water supply, drainage and plumbing installation solutions.",
    items: [
      "Residential Plumbing",
      "Villa & Bungalow Plumbing",
      "Commercial Plumbing",
      "Underground & Overhead Water Pipelines",
      "Drainage & Sanitary Systems",
    ],
    image: {
      src: "/images/svc-plumbing.jpg",
      alt: "A plumber tightening a fitting on new copper water pipes with a wrench",
    },
    page: {
      title: ["Plumbing", "contracting works."],
      accent: ["works."],
      intro:
        "Complete water supply, drainage and plumbing installation for homes, villas and commercial buildings, from the sump and overhead tank to every tap.",
    },
    segments: [
      {
        slug: "residential-plumbing",
        title: "Residential Plumbing",
        shortTitle: "Residential",
        icon: House,
        description:
          "Water supply and drainage for houses and apartments, laid out neatly and pressure-tested before the walls are closed.",
        scope: [
          "Concealed CPVC & UPVC water lines",
          "Kitchen & bathroom plumbing",
          "Sanitaryware & fittings installation",
          "Hot & cold water lines",
          "Water heater & purifier connections",
          "Leak & pressure testing",
        ],
        image: {
          src: "/images/plumb-residential.jpg",
          alt: "A modern bathroom with a walk-in glass shower, a vanity with a large mirror and a wall-hung toilet",
        },
      },
      {
        slug: "villa-bungalow-plumbing",
        title: "Villa & Bungalow Plumbing",
        shortTitle: "Villas",
        icon: HousePlus,
        description:
          "More bathrooms, longer runs and outdoor water points, planned for steady pressure on every floor of a larger home.",
        scope: [
          "Multi-bathroom & multi-floor layouts",
          "Pressure pumps & booster systems",
          "Sump, overhead tank & motor plumbing",
          "Garden & landscape water points",
          "Rainwater harvesting",
          "Premium fittings installation",
        ],
        image: {
          src: "/images/plumb-villas.jpg",
          alt: "A dark, luxurious bathroom with a freestanding bathtub, a rainfall shower and a long vanity",
        },
      },
      {
        slug: "commercial-plumbing",
        title: "Commercial Plumbing",
        shortTitle: "Commercial",
        icon: Building,
        description:
          "Plumbing for offices, shops, restaurants and other commercial buildings, built for heavy daily use and easy upkeep.",
        scope: [
          "Washroom blocks & pantries",
          "Main water distribution lines",
          "Pump rooms & booster systems",
          "Fire line & sprinkler connections",
          "Water meters & valves",
          "Maintenance-friendly access points",
        ],
        image: {
          src: "/images/plumb-commercial.jpg",
          alt: "Grey water mains, valves and gauges mounted on a red brick wall in a pump room",
        },
      },
      {
        slug: "water-pipelines",
        title: "Underground & Overhead Water Pipelines",
        shortTitle: "Pipelines",
        icon: Waves,
        description:
          "Main supply lines run below ground or overhead, sized for the flow you need and protected for years of service.",
        scope: [
          "Underground mains & trenching",
          "Overhead tank supply lines",
          "HDPE, GI & UPVC pipework",
          "Valve chambers & controls",
          "Pipe support & clamping",
          "Pressure testing & flushing",
        ],
        image: {
          src: "/images/plumb-pipelines.jpg",
          alt: "Workers in hard hats laying pipes and hoses across a building site seen from above",
        },
      },
      {
        slug: "drainage-sanitary",
        title: "Drainage & Sanitary Systems",
        shortTitle: "Drainage",
        icon: Toilet,
        description:
          "Soil, waste and rainwater lines laid to the right falls, so everything drains away cleanly and never backs up.",
        scope: [
          "Soil, waste & vent lines",
          "Inspection chambers & manholes",
          "Septic tank & sewer connections",
          "Rainwater & storm drains",
          "Floor traps & gully traps",
          "Sanitaryware installation",
        ],
        image: {
          src: "/images/plumb-sanitary.jpg",
          alt: "Close-up of a chrome bath mixer and hand shower over a white bathtub",
        },
      },
    ],
  },
  {
    slug: "cctv-surveillance",
    title: "CCTV Surveillance Systems",
    shortTitle: "CCTV",
    icon: Cctv,
    description: "Security camera installation and surveillance infrastructure.",
    items: [
      "IP Camera Installation",
      "HD CCTV Systems",
      "NVR & DVR Installation",
      "Camera Cabling & Networking",
      "Remote Monitoring Setup",
    ],
    image: {
      src: "/images/svc-cctv.jpg",
      alt: "Dome and bullet CCTV cameras mounted on the corner of a modern building at dusk",
    },
    page: {
      title: ["CCTV", "surveillance systems."],
      accent: ["systems."],
      intro:
        "Security camera installation and surveillance infrastructure for homes, offices, shops and industrial sites, set up so you can watch every corner from your phone.",
    },
    segments: [
      {
        slug: "ip-camera-installation",
        title: "IP Camera Installation",
        shortTitle: "IP Cameras",
        icon: Camera,
        description:
          "Network cameras with sharp, high-resolution video, placed to cover entrances, perimeters and every blind spot.",
        scope: [
          "Site survey & camera placement",
          "Indoor & outdoor IP cameras",
          "PoE camera connections",
          "Night vision & motion detection",
          "Weatherproof mounting",
          "Viewing angle & focus setup",
        ],
        image: {
          src: "/images/cctv-ip.jpg",
          alt: "Two white bullet security cameras mounted on a pole against a clear blue sky",
        },
      },
      {
        slug: "hd-cctv-systems",
        title: "HD CCTV Systems",
        shortTitle: "HD CCTV",
        icon: Cctv,
        description:
          "Reliable HD camera systems for homes, shops and offices: clear footage, simple to use and good value.",
        scope: [
          "HD analog camera systems",
          "Dome & bullet cameras",
          "Coaxial cabling",
          "Power supply units",
          "Multi-camera layouts",
          "Upgrades from older systems",
        ],
        image: {
          src: "/images/cctv-hd.jpg",
          alt: "Rows of identical black security cameras mounted on a grey brick wall",
        },
      },
      {
        slug: "nvr-dvr-installation",
        title: "NVR & DVR Installation",
        shortTitle: "Recording",
        icon: HardDrive,
        description:
          "Recorders and storage sized for your cameras and how many days of footage you need to keep.",
        scope: [
          "NVR & DVR setup",
          "Surveillance hard drive sizing",
          "Recording schedules",
          "Motion-based recording",
          "Monitor & display setup",
          "Footage backup & export",
        ],
        image: {
          src: "/images/cctv-nvr.jpg",
          alt: "The open platter and read arm of a hard drive, lit against a black background",
        },
      },
      {
        slug: "camera-cabling-networking",
        title: "Camera Cabling & Networking",
        shortTitle: "Cabling",
        icon: Cable,
        description:
          "Neat, protected cable runs from every camera back to the recorder, so the system stays reliable for years.",
        scope: [
          "Cat6 & coaxial cable runs",
          "Conduit & casing work",
          "PoE switch installation",
          "Junction boxes & connectors",
          "Cable labelling",
          "Signal testing",
        ],
        image: {
          src: "/images/cctv-cabling.jpg",
          alt: "A technician's hands working on a circuit board with a screwdriver",
        },
      },
      {
        slug: "remote-monitoring-setup",
        title: "Remote Monitoring Setup",
        shortTitle: "Remote",
        icon: MonitorSmartphone,
        description:
          "Watch live and recorded footage from your phone or laptop, from anywhere, with alerts when something moves.",
        scope: [
          "Mobile app setup",
          "Live & playback viewing",
          "Motion alerts & notifications",
          "Multi-user access",
          "Router & port configuration",
          "Hand-over & training",
        ],
        image: {
          src: "/images/cctv-remote.jpg",
          alt: "A hand holding a smartphone with a security app open beside a smart lock on a door",
        },
      },
    ],
  },
  {
    slug: "networking-it-infrastructure",
    title: "Networking & IT Infrastructure",
    shortTitle: "Networking",
    icon: Network,
    description: "Structured cabling and network infrastructure installation.",
    items: [
      "LAN & Data Cabling",
      "Network Rack Installation",
      "Patch Panel & Switch Installation",
      "Wi-Fi Network Installation",
      "Fiber Optic Cabling",
      "Server Room Infrastructure",
    ],
    image: {
      src: "/images/svc-networking.jpg",
      alt: "A network rack with patch panels, switches and neatly bundled cables in a dark server room",
    },
    page: {
      title: ["Networking &", "IT infrastructure."],
      accent: ["infrastructure."],
      intro:
        "Structured cabling and network infrastructure for offices, homes and industrial sites, from the first cable run to a tidy, labelled server room.",
    },
    segments: [
      {
        slug: "lan-data-cabling",
        title: "LAN & Data Cabling",
        shortTitle: "LAN",
        icon: EthernetPort,
        description:
          "Structured Cat6 cabling to every desk, camera and access point, planned for today and room to grow.",
        scope: [
          "Cat6 & Cat6A cabling",
          "Data points & faceplates",
          "Conduit, trunking & cable trays",
          "Cable labelling",
          "Fluke testing & certification",
          "Network drawings",
        ],
        image: {
          src: "/images/net-lan.jpg",
          alt: "Blue and grey network cables plugged into numbered ports on a patch panel",
        },
      },
      {
        slug: "network-rack-installation",
        title: "Network Rack Installation",
        shortTitle: "Racks",
        icon: Server,
        description:
          "Wall-mount and floor-standing racks installed, powered and organised so every device has its place.",
        scope: [
          "Wall-mount & floor racks",
          "Rack PDUs & power",
          "Cooling fans & ventilation",
          "Cable management",
          "Shelves & accessories",
          "Rack earthing",
        ],
        image: {
          src: "/images/net-rack.jpg",
          alt: "Rows of red network cables neatly dressed into a patch panel inside a rack",
        },
      },
      {
        slug: "patch-panel-switch-installation",
        title: "Patch Panel & Switch Installation",
        shortTitle: "Switching",
        icon: Network,
        description:
          "Patch panels and switches terminated, mounted and configured, with tidy patching that is easy to trace.",
        scope: [
          "Patch panel termination",
          "Managed & unmanaged switches",
          "PoE switches",
          "Patch cords & dressing",
          "VLAN & basic configuration",
          "Port mapping & labelling",
        ],
        image: {
          src: "/images/net-switch.jpg",
          alt: "Green network cables plugged into a row of switch ports in a rack",
        },
      },
      {
        slug: "wifi-network-installation",
        title: "Wi-Fi Network Installation",
        shortTitle: "Wi-Fi",
        icon: Wifi,
        description:
          "Fast, reliable wireless coverage across every room and floor, with no dead spots and a separate guest network.",
        scope: [
          "Wi-Fi site survey",
          "Access point installation",
          "Mesh & roaming setup",
          "Guest network & security",
          "Router & firewall setup",
          "Coverage & speed testing",
        ],
        image: {
          src: "/images/net-wifi.jpg",
          alt: "A person working on a laptop while scrolling a phone at a cafe table",
        },
      },
      {
        slug: "fiber-optic-cabling",
        title: "Fiber Optic Cabling",
        shortTitle: "Fiber",
        icon: Spline,
        description:
          "High-speed fiber backbones between floors and buildings, spliced, terminated and tested to carry heavy traffic.",
        scope: [
          "Single-mode & multi-mode fiber",
          "Fiber splicing & termination",
          "Fiber patch panels (LIU)",
          "Building-to-building links",
          "OTDR & power testing",
          "Armoured & outdoor fiber",
        ],
        image: {
          src: "/images/net-fiber.jpg",
          alt: "Orange and aqua fiber optic patch cords connected to a network switch in a rack",
        },
      },
      {
        slug: "server-room-infrastructure",
        title: "Server Room Infrastructure",
        shortTitle: "Server Room",
        icon: ServerCog,
        description:
          "A clean, cool and well-powered home for your servers and network equipment, built to keep running.",
        scope: [
          "Server racks & cabinets",
          "UPS & power distribution",
          "Precision cooling planning",
          "Cable trays & raised floor work",
          "Access control & CCTV",
          "Earthing & surge protection",
        ],
        image: {
          src: "/images/net-server.jpg",
          alt: "Dark server racks with bundles of orange and blue cables and rows of status lights",
        },
      },
    ],
  },
];
