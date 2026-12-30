import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#081A34] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0875C9] text-[#FFC738]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-lg font-bold text-white">{BUSINESS.name}</p>
              <p className="text-xs font-medium text-[#FFC738]">{BUSINESS.tagline}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Trusted local sales and technical service center in Penamaluru, Vijayawada for CCTV
            surveillance systems, laptops, desktop computers, and printers.
          </p>
          <p className="mt-3 text-sm font-medium text-white">
            Proprietor: <span className="text-[#FFC738]">{BUSINESS.proprietor}</span>
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-[#FFC738]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-[#FFC738]">
                Products Catalog
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#FFC738]">
                Services &amp; Repairs
              </Link>
            </li>
            <li>
              <Link to="/book-service" className="hover:text-[#FFC738]">
                Book Service Appointment
              </Link>
            </li>
            <li>
              <Link to="/reviews" className="hover:text-[#FFC738]">
                Customer Reviews
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#FFC738]">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#FFC738]">
                Contact &amp; Directions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Our Solutions</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>CCTV Sales &amp; Installation</li>
            <li>DVR / NVR &amp; Mobile View Setup</li>
            <li>Laptop &amp; Desktop Hardware Repair</li>
            <li>SSD, RAM &amp; OS Upgrades</li>
            <li>Ink-Tank &amp; Laser Printer Servicing</li>
            <li>Wi-Fi &amp; Office Networking</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Visit &amp; Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC738]" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#FFC738]" aria-hidden="true" />
              <div className="flex flex-wrap gap-2">
                <a href={`tel:+91${BUSINESS.primaryPhone}`} className="hover:text-[#FFC738]">
                  {BUSINESS.primaryPhone}
                </a>
                <span>/</span>
                <a href={`tel:+91${BUSINESS.secondaryPhone}`} className="hover:text-[#FFC738]">
                  {BUSINESS.secondaryPhone}
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#FFC738]" aria-hidden="true" />
              <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-[#FFC738]">
                {BUSINESS.email}
              </a>
            </li>
            <li className="pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#061327] px-4 pb-20 pt-4 text-center text-xs text-slate-400 sm:pb-4">
        &copy; {new Date().getFullYear()} {BUSINESS.name} &mdash; Penamaluru, Vijayawada. All rights reserved.
      </div>
    </footer>
  );
}
