import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { api, type ReviewSummary, type ServiceCategory } from "@/lib/api";

const BUSINESS_CATEGORIES = [
  {
    title: "CCTV & Security Systems",
    subtitle: "Sales, installation enquiries and maintenance.",
    image: "/images/cat-cctv.jpg",
    alt: "HD and IP CCTV dome and bullet cameras with DVR monitor",
    to: "/products?category=CCTV+%26+Security",
  },
  {
    title: "Laptops & Computers",
    subtitle: "Product sales and technical support.",
    image: "/images/cat-laptops.jpg",
    alt: "Modern laptops, desktop computers, SSDs, and RAM upgrades",
    to: "/products?category=Laptops+%26+Computers",
  },
  {
    title: "Printers",
    subtitle: "Printer sales and servicing.",
    image: "/images/cat-printers.jpg",
    alt: "Laser and ink-tank multifunction office printers",
    to: "/products?category=Printers+%26+Scanners",
  },
  {
    title: "Technical Services",
    subtitle: "Hardware and software service enquiries.",
    image: "/images/cat-service.jpg",
    alt: "Technician repairing a laptop motherboard at a service bench",
    to: "/services",
  },
];

export function HomePage() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [reviewSummary, setReviewSummary] = useState<ReviewSummary | null>(null);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .getServices()
      .then((data) => {
        if (active) setCategories(data);
      })
      .catch(() => {
        // Non-blocking on Home; Services page handles retry UI
      })
      .finally(() => {
        if (active) setLoadingServices(false);
      });

    api
      .getReviews()
      .then((data) => {
        if (active) setReviewSummary(data);
      })
      .catch(() => {
        // Ignore gracefully
      });

    return () => {
      active = false;
    };
  }, []);

  const featuredServices = categories.flatMap((c) => c.services).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#081A34] via-[#0B2347] to-[#083B6E] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <Badge tone="gold" className="mb-4 text-xs uppercase tracking-wider">
              Penamaluru, Vijayawada &bull; Trusted Local Tech Partner
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.12]">
              Smart Security, Computers &amp;{" "}
              <span className="text-[#FFC738]">Reliable Tech Support</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {BUSINESS.name} delivers complete CCTV surveillance installations, laptop &amp;
              desktop sales, printer servicing, and chip-level hardware diagnostics — backed by{" "}
              <strong className="text-white">{BUSINESS.proprietor}</strong> near Penamaluru Bus
              Stand.
            </p>
            <p className="mt-2 text-sm font-semibold italic text-[#FFC738]">
              &ldquo;{BUSINESS.tagline}&rdquo;
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3.5">
              <Link
                to="/book-service"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#FFC738] px-6 py-3 text-base font-bold text-[#081A34] shadow-md transition-colors hover:bg-[#E0A81E]"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Book Service Slot
              </Link>
              <Link
                to="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`tel:+91${BUSINESS.primaryPhone}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#0875C9] bg-[#0875C9]/30 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0875C9]"
              >
                <Phone className="h-4 w-4 text-[#FFC738]" aria-hidden="true" />
                Call {BUSINESS.primaryPhone}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFC738]" aria-hidden="true" />
                Workshop &amp; Onsite Support
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFC738]" aria-hidden="true" />
                Instant Booking Reference
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#FFC738]" aria-hidden="true" />
                No Login Required
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#061327] shadow-2xl">
              <img
                src="/images/hero-cctv.jpg"
                alt="Modern IP bullet and dome CCTV surveillance cameras installed on a building facade"
                className="aspect-video w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <div className="mt-4 rounded-xl bg-[#FFC738] p-4 text-[#081A34] shadow-xl sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0 sm:max-w-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#081A34]/80">
                Direct Local Support
              </p>
              <p className="mt-0.5 text-lg font-extrabold">Penamaluru &amp; Vijayawada</p>
              <p className="text-xs font-medium text-[#081A34]/90">
                CCTV, Laptops, Desktops &amp; Printers under one roof.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Business Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#081A34] sm:text-4xl">
            Our Core <span className="text-[#0875C9]">Technology</span>{" "}
            <span className="text-[#E0A81E]">Solutions</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Reliable hardware sales, professional installation, and timely repair support for
            homes, shops, clinics, schools, and offices.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              to={cat.to}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#0875C9]/50 hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#081A34] group-hover:text-[#0875C9]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{cat.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0875C9]">
                  View details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Services */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="blue">Live Service Directory</Badge>
              <h2 className="mt-2 text-2xl font-extrabold text-[#081A34] sm:text-3xl">
                Popular Services &amp; Repairs
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0875C9] hover:underline"
            >
              See all services <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {loadingServices ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-48 animate-pulse rounded-2xl bg-slate-100" />
              ))}
            </div>
          ) : featuredServices.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredServices.map((srv) => (
                <Card key={srv.id} className="flex flex-col justify-between">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="neutral">{srv.service_mode}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {srv.estimated_duration}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#081A34]">{srv.name}</h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                      {srv.short_description}
                    </p>
                  </CardContent>
                  <div className="border-t border-slate-100 p-4">
                    <Link
                      to={`/book-service?serviceId=${srv.id}`}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-[#081A34] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0875C9]"
                    >
                      Book Appointment
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-8 p-6 text-center text-sm text-slate-600">
              Service schedules are ready at{" "}
              <Link to="/book-service" className="font-semibold text-[#0875C9] underline">
                Book Service
              </Link>
              .
            </Card>
          )}
        </div>
      </section>

      {/* Why Choose Us & Approved Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Badge tone="navy">Why VN Tech Solutions</Badge>
            <h2 className="mt-3 text-2xl font-extrabold text-[#081A34] sm:text-3xl">
              Honest Diagnosis, Genuine Spares &amp; On-Time Support
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you need a multi-camera CCTV setup for your property or urgent laptop/printer
              servicing, we combine transparent pricing with dedicated local after-sales support.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "Zero Double-Booking",
                  desc: "Atomic real-time slot reservation ensures your technician time is reserved exclusively.",
                },
                {
                  icon: Wrench,
                  title: "Skilled Diagnostics",
                  desc: "Clean hardware testing, SSD/RAM upgrades, and DVR/NVR maintenance.",
                },
                {
                  icon: MapPin,
                  title: "Penamaluru Landmark",
                  desc: "Conveniently located near Masjid, Penamaluru Bus Stand, Vijayawada.",
                },
                {
                  icon: Phone,
                  title: "Direct Owner Reach",
                  desc: "Speak directly with proprietor V. Naresh for clear quotes and follow-ups.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <item.icon className="h-5 w-5 text-[#0875C9]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-bold text-[#081A34]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card className="h-full border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#081A34]">Customer Feedback</h2>
                  <p className="text-xs text-slate-500">
                    Moderated, genuine customer reviews only
                  </p>
                </div>
                {reviewSummary && reviewSummary.total_approved > 0 && (
                  <div className="flex items-center gap-1.5 rounded-full bg-[#FFC738]/20 px-3 py-1 text-sm font-bold text-[#081A34]">
                    <Star className="h-4 w-4 fill-[#FFC738] text-[#E0A81E]" aria-hidden="true" />
                    {reviewSummary.average_rating} ({reviewSummary.total_approved})
                  </div>
                )}
              </div>

              {reviewSummary && reviewSummary.reviews.length > 0 ? (
                <div className="mt-6 space-y-4">
                  {reviewSummary.reviews.slice(0, 3).map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-xl border border-slate-100 bg-[#F6F9FC] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#081A34]">{rev.customer_name}</p>
                        <div className="flex items-center gap-0.5 text-[#E0A81E]">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star key={idx} className="h-3.5 w-3.5 fill-[#FFC738]" aria-hidden="true" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-[#0875C9]">
                        {rev.service_type}
                      </p>
                      <p className="mt-2 text-sm text-slate-700">{rev.comment}</p>
                    </div>
                  ))}
                  <Link
                    to="/reviews"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0875C9] hover:underline"
                  >
                    Read all reviews or share yours{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-[#F6F9FC] p-6 text-center">
                  <Star className="mx-auto h-8 w-8 text-[#E0A81E]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-[#081A34]">
                    Verified Customer Reviews
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    We only publish authentic reviews submitted by real customers after moderation.
                    Used our CCTV, laptop, or printer service?
                  </p>
                  <Link
                    to="/reviews"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0875C9] px-5 py-2 text-sm font-semibold text-white hover:bg-[#065FA3]"
                  >
                    Be the First to Review
                  </Link>
                </div>
              )}
            </Card>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#081A34] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Need Fast Service or a Custom CCTV Quote?
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Visit us at {BUSINESS.shortLocation} or reserve an appointment online in under a
              minute.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/book-service"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#FFC738] px-6 py-3 text-sm font-bold text-[#081A34] hover:bg-[#E0A81E]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Service Now
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
