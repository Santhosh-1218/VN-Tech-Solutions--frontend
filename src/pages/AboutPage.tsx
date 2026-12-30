import { Link } from "react-router-dom";
import { Award, CalendarCheck, CheckCircle2, MapPin, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BUSINESS } from "@/data/business";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl bg-[#081A34] px-6 py-10 text-white sm:px-10">
        <Badge tone="gold">About VN Tech Solutions</Badge>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          Smart Technology... <span className="text-[#FFC738]">Smarter Support...</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          Led by proprietor <strong>{BUSINESS.proprietor}</strong>, VN Tech Solutions serves homes,
          retail shops, clinics, schools, and offices across Penamaluru and Vijayawada with
          dependable hardware sales and technical service.
        </p>
      </div>

      <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <img
              src="/images/cat-service.jpg"
              alt="Hardware diagnostics and technical repair bench at VN Tech Solutions"
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-4 lg:col-span-6">
          <h2 className="text-2xl font-extrabold text-[#081A34]">
            Local Expertise You Can Rely On
          </h2>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Located right near Masjid at Penamaluru Bus Stand, Vijayawada, {BUSINESS.name} was
            established with one clear promise: give local customers honest hardware advice,
            genuine components, neat CCTV installations, and prompt after-sales support without
            long service-center delays.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Whether you are securing your home or shop with HD/IP surveillance cameras, upgrading an
            older laptop with an SSD, building a reliable billing desktop, or servicing an office
            printer, every job receives personal attention from {BUSINESS.proprietor}.
          </p>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {[
              "Transparent inspection estimates",
              "Genuine spares & surveillance HDDs",
              "Workshop & onsite service support",
              "Direct phone & WhatsApp follow-up",
            ].map((point) => (
              <div key={point} className="flex items-center gap-2 text-sm font-semibold text-[#081A34]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0875C9]" aria-hidden="true" />
                {point}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Proprietor & Office Highlight Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <UserCheck className="h-7 w-7 text-[#0875C9]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-[#081A34]">Proprietor</h3>
            <p className="mt-1 text-base font-semibold text-[#0875C9]">{BUSINESS.proprietor}</p>
            <p className="mt-2 text-sm text-slate-600">
              Hands-on supervision of CCTV site surveys, computer repairs, and customer support.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <MapPin className="h-7 w-7 text-[#0875C9]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-[#081A34]">Service Center Address</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{BUSINESS.address}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <Award className="h-7 w-7 text-[#E0A81E]" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-[#081A34]">Coverage Areas</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Penamaluru, Poranki, Kanuru, Tadigadapa, Yanamalakuduru, Auto Nagar, Benz Circle, and
              surrounding Vijayawada localities.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#081A34] p-6 text-white sm:p-8">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-[#FFC738]" aria-hidden="true" />
          <div>
            <p className="text-lg font-bold">Ready to schedule a visit or inspection?</p>
            <p className="text-sm text-slate-300">Book an appointment slot online or call us.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/book-service"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FFC738] px-5 py-2.5 text-sm font-bold text-[#081A34] hover:bg-[#E0A81E]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Service
          </Link>
          <a
            href={`tel:+91${BUSINESS.primaryPhone}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {BUSINESS.primaryPhone}
          </a>
        </div>
      </div>
    </div>
  );
}
