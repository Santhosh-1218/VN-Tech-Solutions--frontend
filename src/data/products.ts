export interface ProductItem {
  id: string;
  name: string;
  category: "CCTV & Security" | "Laptops & Computers" | "Printers & Scanners" | "Accessories & Storage";
  image: string;
  badge: string;
  summary: string;
  highlights: string[];
  priceHint: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "cctv-4ch-hd-kit",
    name: "4-Channel Full HD CCTV Combo Kit",
    category: "CCTV & Security",
    image: "/images/cat-cctv.jpg",
    badge: "Best Seller",
    summary:
      "Complete 4-camera home and shop surveillance bundle with 1080p night-vision cameras, DVR, surveillance HDD, power supply, and mobile live viewing.",
    highlights: ["2MP / 5MP Night Vision", "4CH DVR + Mobile App View", "1TB Surveillance Storage"],
    priceHint: "Enquire for Details",
  },
  {
    id: "cctv-ip-poe-dome-bullet",
    name: "IP PoE Dome & Outdoor Bullet Cameras",
    category: "CCTV & Security",
    image: "/images/hero-cctv.jpg",
    badge: "IP Surveillance",
    summary:
      "Weatherproof IP67 outdoor bullet and indoor dome cameras with crisp color night vision, motion alerts, and NVR support for offices, apartments, and showrooms.",
    highlights: ["IP67 Weatherproof Metal Body", "Color Night Vision & Audio", "NVR & Remote Cloud Playback"],
    priceHint: "Enquire for Installation",
  },
  {
    id: "business-laptops-series",
    name: "Business & Student Laptops (New & Refurbished)",
    category: "Laptops & Computers",
    image: "/images/cat-laptops.jpg",
    badge: "Warranty Backed",
    summary:
      "Carefully inspected business laptops and brand-new notebooks configured with NVMe SSDs and genuine OS for students, billing counters, and professionals.",
    highlights: ["Intel Core i5 / i7 & Ryzen", "8GB/16GB RAM + NVMe SSD", "Pre-tested & Ready to Use"],
    priceHint: "Enquire for Current Stock",
  },
  {
    id: "custom-desktop-workstation",
    name: "Custom Office & Billing Desktop PCs",
    category: "Laptops & Computers",
    image: "/images/cat-laptops.jpg",
    badge: "Custom Build",
    summary:
      "Reliable desktop towers built for tally billing, schools, clinics, and office productivity with Full HD IPS monitors, UPS backup, and genuine peripherals.",
    highlights: ["Fast Boot SSD Storage", "19.5\" / 24\" Full HD Monitor", "Keyboard, Mouse & UPS Bundle"],
    priceHint: "Enquire for Configuration",
  },
  {
    id: "inktank-multifunction-printer",
    name: "Wi-Fi Ink-Tank Multifunction Printer",
    category: "Printers & Scanners",
    image: "/images/cat-printers.jpg",
    badge: "Low Print Cost",
    summary:
      "Print, scan, and copy economically for home offices and small businesses with spill-free refillable ink tanks and wireless smartphone printing.",
    highlights: ["Print / Scan / Copy", "Ultra-low Cost Per Page", "Wi-Fi & USB Connectivity"],
    priceHint: "Enquire for Availability",
  },
  {
    id: "laser-office-printer",
    name: "High-Speed Monochrome Laser Printer",
    category: "Printers & Scanners",
    image: "/images/cat-printers.jpg",
    badge: "Office Ready",
    summary:
      "Crisp text printing for high-volume billing desks, clinics, and offices with durable toner cartridges and quick first-page output.",
    highlights: ["Fast PPM Laser Output", "Heavy-Duty Paper Tray", "Easy Toner Refill Support"],
    priceHint: "Enquire for Availability",
  },
  {
    id: "ssd-ram-upgrade-kit",
    name: "NVMe / SATA SSDs, DDR4/DDR5 RAM & Batteries",
    category: "Accessories & Storage",
    image: "/images/cat-service.jpg",
    badge: "Genuine Spares",
    summary:
      "Upgrade sluggish laptops and desktops up to 5x faster with branded SSDs, RAM modules, original laptop adapters, keyboards, and surveillance hard drives.",
    highlights: ["256GB / 512GB / 1TB SSDs", "Laptop Chargers & Batteries", "Free Compatibility Check"],
    priceHint: "Enquire with Model Number",
  },
  {
    id: "networking-routers-ups",
    name: "Dual-Band Wi-Fi Routers, Switches & UPS",
    category: "Accessories & Storage",
    image: "/images/cat-cctv.jpg",
    badge: "Networking",
    summary:
      "Stable gigabit switches, PoE switches for CCTV systems, dual-band Wi-Fi routers, and power backup UPS units for uninterrupted office work.",
    highlights: ["PoE & Gigabit Switches", "Dual-Band Wi-Fi Coverage", "600VA / 1KVA UPS Backup"],
    priceHint: "Enquire for Stock & Setup",
  },
];
