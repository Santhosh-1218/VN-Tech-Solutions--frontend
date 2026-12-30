import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CalendarCheck, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS } from "@/data/business";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/book-service", label: "Book Service" },
  { to: "/reviews", label: "Reviews" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#081A34]/95 text-white backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#FFC738] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#081A34]"
      >
        Skip to main content
      </a>

      {/* Top quick contact bar */}
      <div className="hidden border-b border-white/10 bg-[#061327] text-xs text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <p className="truncate">
            Penamaluru Bus Stand, Vijayawada – 521139 &bull; Proprietor: {BUSINESS.proprietor}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`tel:+91${BUSINESS.primaryPhone}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#FFC738] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.primaryPhone}
            </a>
            <a
              href={`tel:+91${BUSINESS.secondaryPhone}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FFC738]"
            >
              {BUSINESS.secondaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 rounded-lg py-1 sm:gap-2.5"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0875C9] text-[#FFC738] shadow-inner sm:h-10 sm:w-10">
            <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-base font-bold tracking-tight text-white sm:text-lg">
              {BUSINESS.name}
            </span>
            <span className="truncate text-[10px] font-medium text-[#FFC738] sm:text-[11px]">
              {BUSINESS.tagline}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#0875C9] text-white underline decoration-[#FFC738] decoration-2 underline-offset-4"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <span aria-current={isActive ? "page" : undefined}>{item.label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/book-service"
            className="hidden min-h-11 items-center gap-2 rounded-lg bg-[#FFC738] px-4 py-2 text-sm font-bold text-[#081A34] shadow-sm transition-colors hover:bg-[#E0A81E] sm:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Service
          </Link>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#081A34] px-4 pb-5 pt-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center rounded-lg px-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#0875C9] text-white"
                        : "text-slate-200 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
            <Link
              to="/book-service"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0875C9] px-4 text-sm font-bold text-white"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Service
            </Link>
            <a
              href={`tel:+91${BUSINESS.primaryPhone}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFC738] px-4 text-sm font-bold text-[#081A34]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
